import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import zlib from "node:zlib";
import { spawn, spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

import { createZip } from "./lib/create-zip.mjs";

const root = process.cwd();
const outDir = path.join(root, "out");
const reviewDir = path.join(root, "review");
const keyFilesDir = path.join(reviewDir, "key-files");
const checksDir = path.join(reviewDir, "checks");
const screenshotsDir = path.join(reviewDir, "screenshots");

const maxZipBytes = 15 * 1024 * 1024;
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const npmCliPath =
  process.env.npm_execpath ??
  path.join(path.dirname(process.execPath), "node_modules", "npm", "bin", "npm-cli.js");

const treeExcludedNames = new Set([
  "node_modules",
  ".next",
  "out",
  ".git",
  "media-source",
  "review",
  "coverage",
  "playwright-report",
  "test-results",
  "blob-report",
]);

const mozillaMimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webm": "video/webm",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

const textExtensions = new Set([
  ".css",
  ".example",
  ".gitignore",
  ".htaccess",
  ".html",
  ".js",
  ".json",
  ".md",
  ".mjs",
  ".prettierignore",
  ".prettierrc",
  ".ts",
  ".tsx",
  ".txt",
  ".webmanifest",
  ".yaml",
  ".yml",
]);

const secretPatterns = [
  { name: "private key block", pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: "AWS access key", pattern: /AKIA[0-9A-Z]{16}/ },
  { name: "GitHub token", pattern: /gh[pousr]_[A-Za-z0-9]{36,}/ },
  { name: "GitHub fine grained token", pattern: /github_pat_[A-Za-z0-9_]{20,}/ },
  { name: "Stripe live key", pattern: /sk_live_[0-9A-Za-z]{20,}/ },
  { name: "Stripe test key", pattern: /sk_test_[0-9A-Za-z]{20,}/ },
  { name: "OpenAI style key", pattern: /sk-[A-Za-z0-9]{20,}/ },
  { name: "Slack token", pattern: /xox[baprs]-[0-9A-Za-z-]{10,}/ },
  { name: "Google API key", pattern: /AIza[0-9A-Za-z_-]{35}/ },
  {
    name: "JSON web token",
    pattern: /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/,
  },
  {
    name: "database URL with password",
    pattern: /(?:postgres|postgresql|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s]+:[^@\s]+@/,
  },
  {
    name: "assigned secret value",
    pattern:
      /\b(?:password|passwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret)\b\s*[:=]\s*["']?([A-Za-z0-9!@#$%^&*()_+\-]{12,})/i,
  },
];

function log(message) {
  console.log(message);
}

function warn(message) {
  console.warn(message);
}

function fail(message) {
  console.error(`review:pack ${message}`);
  process.exit(1);
}

function relative(file) {
  return path.relative(root, file).replace(/\\/g, "/");
}

function formatBytes(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getStageNumber() {
  const args = process.argv.slice(2);
  const equalsArgument = args.find((argument) => argument.startsWith("--stage="));
  const flagIndex = args.findIndex((argument) => argument === "--stage" || argument === "-s");
  const plainNumber = args.find((argument) => /^\d+[a-z]?(?:-[a-z]+)?$/i.test(argument));
  const raw =
    equalsArgument?.split("=")[1] ?? (flagIndex >= 0 ? args[flagIndex + 1] : plainNumber) ?? "1";
  const stage = raw.toLowerCase();

  if (!/^\d+[a-z]?(?:-[a-z]+)?$/.test(stage)) {
    fail("stage must look like 1, 2a, 2a-fix or 3, for example npm run review:pack -- 2a-fix");
  }

  return stage;
}

function reportLabel(stage) {
  return stage.toUpperCase().replace(/-/g, "_");
}

function walkFiles(directory) {
  const result = [];
  if (!fs.existsSync(directory)) {
    return result;
  }

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      result.push(...walkFiles(absolute));
    } else if (entry.isFile()) {
      result.push(absolute);
    }
  }

  return result;
}

function shouldSkipTreeEntry(absolute) {
  const rel = relative(absolute);
  const name = path.basename(absolute);

  if (treeExcludedNames.has(name)) {
    return true;
  }

  if (rel === "public/videos") {
    return true;
  }

  if (name.startsWith(".env") && name !== ".env.example") {
    return true;
  }

  if (name.endsWith(".tsbuildinfo")) {
    return true;
  }

  return false;
}

function buildTree() {
  const lines = ["pryvo/"];

  function visit(directory, prefix, depth) {
    const entries = fs
      .readdirSync(directory, { withFileTypes: true })
      .filter((entry) => !shouldSkipTreeEntry(path.join(directory, entry.name)))
      .sort((left, right) => {
        if (left.isDirectory() !== right.isDirectory()) {
          return left.isDirectory() ? -1 : 1;
        }
        return left.name.localeCompare(right.name);
      });

    entries.forEach((entry, index) => {
      const absolute = path.join(directory, entry.name);
      const last = index === entries.length - 1;
      const connector = last ? "`-- " : "|-- ";
      const suffix = entry.isDirectory() ? "/" : "";
      lines.push(`${prefix}${connector}${entry.name}${suffix}`);

      if (entry.isDirectory() && depth < 4) {
        visit(absolute, `${prefix}${last ? "    " : "|   "}`, depth + 1);
      }
    });
  }

  visit(root, "", 1);
  return `${lines.join("\n")}\n`;
}

function copyPath(relativePath) {
  const source = path.join(root, relativePath);
  if (!fs.existsSync(source)) {
    warn(`review:pack missing key file ${relativePath}`);
    return;
  }

  const destination = path.join(keyFilesDir, relativePath);

  if (fs.statSync(source).isDirectory()) {
    for (const file of walkFiles(source)) {
      const fileRelative = path.relative(source, file);
      const target = path.join(destination, fileRelative);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(file, target);
    }
    return;
  }

  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

function writeChangedFiles() {
  const files = new Set();
  const commands = [
    ["diff", "--name-only", "HEAD"],
    ["ls-files", "--others", "--exclude-standard"],
  ];

  for (const args of commands) {
    const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
    if (result.status !== 0) {
      continue;
    }
    for (const file of result.stdout.split(/\r?\n/)) {
      const trimmed = file.trim();
      if (!trimmed) {
        continue;
      }
      if (
        trimmed === "review" ||
        trimmed.startsWith("review/") ||
        trimmed === "media-source" ||
        trimmed.startsWith("media-source/") ||
        (path.basename(trimmed).startsWith(".env") && path.basename(trimmed) !== ".env.example")
      ) {
        continue;
      }
      files.add(trimmed);
    }
  }

  const body = [
    "Changed files relative to HEAD at the time this package was built.",
    "Excluded: review/, media-source/ and local environment files.",
    "",
    ...[...files].sort(),
    "",
  ].join("\n");

  fs.writeFileSync(path.join(reviewDir, "changed-files.txt"), body, "utf8");
}

function copyKeyFiles() {
  const items = [
    "package.json",
    "AGENTS.md",
    "next.config.ts",
    "postcss.config.mjs",
    "tsconfig.json",
    "eslint.config.mjs",
    "playwright.config.ts",
    "playwright.a11y.config.ts",
    "playwright.hero.config.ts",
    "playwright.interaction.config.ts",
    "playwright.core.config.ts",
    "lighthouserc.json",
    "e2e",
    "vitest.config.mts",
    ".prettierrc.json",
    ".prettierignore",
    ".gitignore",
    ".env.example",
    "src/app/globals.css",
    "src/app/layout.tsx",
    "src/app/page.tsx",
    "src/app/[locale]/layout.tsx",
    "src/app/[locale]/page.tsx",
    "src/app/[locale]/[page]/page.tsx",
    "src/app/[locale]/404/page.tsx",
    "src/app/sitemap.ts",
    "src/app/robots.ts",
    "src/config",
    "src/components/home",
    "src/components/layout",
    "src/components/media",
    "src/components/pages",
    "src/components/ui",
    "src/i18n",
    "src/lib",
    "messages",
    "public/.htaccess",
    "public/site.webmanifest",
    "public/favicon.ico",
    "public/images/hero-poster.webp",
    "public/images/hero-poster-portrait.webp",
    "public/images/advert-poster.webp",
    "public/images/brand",
    "scripts",
    ".github/workflows",
    "README.md",
    "SECURITY.md",
    "DEPLOYMENT.md",
    "CONTRIBUTING.md",
    "PRODUCT_VISION.md",
    "ROADMAP.md",
    ".gitattributes",
    ".github/CODEOWNERS",
    ".github/dependabot.yml",
    ".github/pull_request_template.md",
    ".github/ISSUE_TEMPLATE",
    "docs/LICENSES.md",
    "docs/LOCKED_RULES.md",
    "docs/MEDIA_GUIDE.md",
    "docs/MEDIA_TODO.md",
    "docs/TRANSLATION_REVIEW.md",
    "docs/CLAIMS_REGISTER.md",
    "docs/TOOLING_COSTS.md",
    "docs/OWNER_DECISIONS.md",
    "docs/MODERN_JS_REPORT.md",
    "docs/LIGHTHOUSE_REPORT.md",
    "docs/reviews",
    "docs/decisions",
    "docs/hero-contrast.json",
    "docs/logo-previews.html",
    "docs/typography-check.html",
  ];

  for (const item of items) {
    copyPath(item);
  }
}

function writeCheckLog(name, args, status, stdout, stderr) {
  const body = [
    `Command: npm ${args.join(" ")}`,
    `Exit code: ${status}`,
    `Result: ${status === 0 ? "PASS" : "FAIL"}`,
    "",
    "STDOUT",
    stdout.trim() || "(empty)",
    "",
    "STDERR",
    stderr.trim() || "(empty)",
    "",
  ].join("\n");

  fs.writeFileSync(path.join(checksDir, `${name}.txt`), body, "utf8");

  return { name, status, stdout, stderr };
}

function runCheck(name, args, extraEnv = {}) {
  log(`Running ${name}`);
  const useNodeCli = fs.existsSync(npmCliPath);
  const result = spawnSync(
    useNodeCli ? process.execPath : npmCommand,
    useNodeCli ? [npmCliPath, ...args] : args,
    {
      cwd: root,
      encoding: "utf8",
      timeout: 20 * 60 * 1000,
      shell: !useNodeCli && process.platform === "win32",
      env: {
        ...process.env,
        CI: "1",
        NEXT_TELEMETRY_DISABLED: "1",
        ...extraEnv,
      },
    },
  );

  const stdout = result.stdout ?? "";
  const stderr = result.error
    ? `${result.error.message}\n${result.stderr ?? ""}`
    : (result.stderr ?? "");
  const status = result.error ? 1 : (result.status ?? 1);

  return writeCheckLog(name, args, status, stdout, stderr);
}

function runCheckAsync(name, args, extraEnv = {}) {
  log(`Running ${name}`);
  const useNodeCli = fs.existsSync(npmCliPath);

  return new Promise((resolve) => {
    let stdout = "";
    let stderr = "";
    let settled = false;

    const finish = (status) => {
      if (settled) {
        return;
      }
      settled = true;
      resolve(writeCheckLog(name, args, status, stdout, stderr));
    };

    const child = spawn(
      useNodeCli ? process.execPath : npmCommand,
      useNodeCli ? [npmCliPath, ...args] : args,
      {
        cwd: root,
        shell: !useNodeCli && process.platform === "win32",
        env: {
          ...process.env,
          CI: "1",
          NEXT_TELEMETRY_DISABLED: "1",
          ...extraEnv,
        },
      },
    );

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    child.on("error", (error) => {
      stderr += `${error.message}\n`;
      finish(1);
    });
    child.on("close", (code) => finish(code ?? 1));
  });
}

function gzipSize(file) {
  return zlib.gzipSync(fs.readFileSync(file)).length;
}

function writeBundleSummary(buildPassed) {
  const lines = ["Pryvo static bundle size summary", ""];

  if (!buildPassed || !fs.existsSync(outDir)) {
    lines.push("The production build did not complete, so no bundle summary is available.");
    fs.writeFileSync(path.join(checksDir, "bundle-size.txt"), `${lines.join("\n")}\n`, "utf8");
    return;
  }

  const files = walkFiles(outDir);
  const jsFiles = files.filter((file) => file.endsWith(".js"));
  const cssFiles = files.filter((file) => file.endsWith(".css"));
  const htmlFiles = files.filter((file) => file.endsWith(".html"));

  const total = (list) => list.reduce((sum, file) => sum + fs.statSync(file).size, 0);
  const totalGzip = (list) => list.reduce((sum, file) => sum + gzipSize(file), 0);

  lines.push(`JavaScript files: ${jsFiles.length}`);
  lines.push(`JavaScript raw: ${formatBytes(total(jsFiles))}`);
  lines.push(`JavaScript gzip estimate: ${formatBytes(totalGzip(jsFiles))}`);
  lines.push("");

  lines.push(`CSS files: ${cssFiles.length}`);
  lines.push(`CSS raw: ${formatBytes(total(cssFiles))}`);
  lines.push(`CSS gzip estimate: ${formatBytes(totalGzip(cssFiles))}`);
  lines.push("");

  lines.push(`HTML files: ${htmlFiles.length}`);
  lines.push(`HTML raw: ${formatBytes(total(htmlFiles))}`);
  lines.push(`HTML gzip estimate: ${formatBytes(totalGzip(htmlFiles))}`);
  lines.push("");

  lines.push("Home page HTML");
  for (const locale of ["en", "ha", "ar"]) {
    const file = path.join(outDir, locale, "index.html");
    if (fs.existsSync(file)) {
      lines.push(
        `/${locale}/ raw ${formatBytes(fs.statSync(file).size)}, gzip ${formatBytes(gzipSize(file))}`,
      );
    }
  }
  lines.push("");

  lines.push("Home first-load JavaScript referenced by the HTML");
  for (const locale of ["en", "ha", "ar"]) {
    const file = path.join(outDir, locale, "index.html");
    if (!fs.existsSync(file)) {
      continue;
    }

    const html = fs.readFileSync(file, "utf8");
    const sources = [
      ...new Set(
        [...html.matchAll(/<script[^>]+src="([^"]+\.js[^"]*)"/g)].map(
          (match) => match[1].split("?")[0],
        ),
      ),
    ];
    const filesForLocale = sources
      .map((source) => path.join(outDir, source.replace(/^\//, "")))
      .filter((absolute) => fs.existsSync(absolute));

    lines.push(
      `/${locale}/ ${filesForLocale.length} scripts, raw ${formatBytes(total(filesForLocale))}, gzip ${formatBytes(totalGzip(filesForLocale))}`,
    );
  }
  lines.push("");

  lines.push("Largest JavaScript files");
  const largest = jsFiles
    .map((file) => ({ file, size: fs.statSync(file).size }))
    .sort((left, right) => right.size - left.size)
    .slice(0, 12);

  for (const entry of largest) {
    lines.push(`${formatBytes(entry.size).padStart(9)}  ${relative(entry.file)}`);
  }
  lines.push("");

  lines.push("Hero media");
  for (const mediaFile of [
    "public/videos/hero-desktop.mp4",
    "public/videos/hero-desktop.webm",
    "public/videos/hero-tablet.mp4",
    "public/videos/hero-tablet.webm",
    "public/videos/hero-portrait.mp4",
    "public/videos/hero-portrait.webm",
    "public/images/hero-poster.webp",
    "public/images/hero-poster-portrait.webp",
  ]) {
    const absolute = path.join(root, mediaFile);
    if (fs.existsSync(absolute)) {
      lines.push(`${formatBytes(fs.statSync(absolute).size).padStart(9)}  ${mediaFile}`);
    }
  }
  lines.push("");

  lines.push("Advert media");
  for (const mediaFile of [
    "public/videos/advert-1080.mp4",
    "public/videos/advert-1080.webm",
    "public/videos/advert-720.mp4",
    "public/videos/advert-720.webm",
    "public/videos/advert-540.mp4",
    "public/videos/advert-540.webm",
    "public/images/advert-poster.webp",
  ]) {
    const absolute = path.join(root, mediaFile);
    if (fs.existsSync(absolute)) {
      lines.push(`${formatBytes(fs.statSync(absolute).size).padStart(9)}  ${mediaFile}`);
    }
  }
  lines.push("");

  lines.push("Logo variants");
  for (const variant of [
    "public/images/brand/header-logo-white.webp",
    "public/images/brand/header-logo-navy.webp",
    "public/images/brand/footer-logo-white.webp",
    "public/images/brand/footer-logo-navy.webp",
  ]) {
    const absolute = path.join(root, variant);
    if (fs.existsSync(absolute)) {
      lines.push(`${formatBytes(fs.statSync(absolute).size).padStart(9)}  ${variant}`);
    }
  }
  lines.push("");

  lines.push("Brand assets: original versus served derivative");
  const brandRows = [
    ["Header logo", "public/images/pryvo-logo-header.png", "public/images/brand/header-logo.webp"],
    ["Footer logo", "public/images/pryvo-logo-footer.png", "public/images/brand/footer-logo.webp"],
    ["Favicon", "public/images/pryvo-logistics-favicon.png", "public/images/brand/favicon.ico"],
  ];
  for (const [label, originalFile, derivativeFile] of brandRows) {
    const original = path.join(root, originalFile);
    const derivative = path.join(root, derivativeFile);
    if (fs.existsSync(original) && fs.existsSync(derivative)) {
      const before = fs.statSync(original).size;
      const after = fs.statSync(derivative).size;
      const saving = Math.round((1 - after / before) * 100);
      lines.push(`${label}: ${formatBytes(before)} to ${formatBytes(after)} (${saving}% smaller)`);
    }
  }
  for (const iconFile of [
    "public/images/brand/apple-touch-icon.png",
    "public/images/brand/icon-192.png",
    "public/images/brand/icon-512.png",
  ]) {
    const absolute = path.join(root, iconFile);
    if (fs.existsSync(absolute)) {
      lines.push(`${formatBytes(fs.statSync(absolute).size).padStart(9)}  ${iconFile}`);
    }
  }

  fs.writeFileSync(path.join(checksDir, "bundle-size.txt"), `${lines.join("\n")}\n`, "utf8");
}

function createStaticServer(directory) {
  const server = http.createServer((request, response) => {
    const requestUrl = new URL(request.url ?? "/", "http://127.0.0.1");
    let pathname = decodeURIComponent(requestUrl.pathname);

    if (pathname.endsWith("/")) {
      pathname += "index.html";
    } else if (!path.extname(pathname)) {
      pathname += "/index.html";
    }

    const absolute = path.resolve(directory, `.${pathname}`);
    const boundary = `${path.resolve(directory)}${path.sep}`;

    if (!absolute.startsWith(boundary) && absolute !== path.resolve(directory)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    const extension = path.extname(absolute).toLowerCase();
    const fileSize = fs.statSync(absolute).size;
    const headers = {
      "Content-Type": mozillaMimeTypes[extension] ?? "application/octet-stream",
      "Cache-Control": "no-store",
      "Accept-Ranges": "bytes",
    };
    const rangeHeader = request.headers.range;

    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);

      if (match) {
        let start = match[1] ? Number(match[1]) : 0;
        let end = match[2] ? Number(match[2]) : fileSize - 1;

        if (!match[1] && match[2]) {
          const suffix = Number(match[2]);
          start = Math.max(0, fileSize - suffix);
          end = fileSize - 1;
        }

        if (Number.isFinite(start) && Number.isFinite(end) && start <= end && start < fileSize) {
          end = Math.min(end, fileSize - 1);
          response.writeHead(206, {
            ...headers,
            "Content-Range": `bytes ${start}-${end}/${fileSize}`,
            "Content-Length": end - start + 1,
          });
          fs.createReadStream(absolute, { start, end }).pipe(response);
          return;
        }

        response.writeHead(416, { ...headers, "Content-Range": `bytes */${fileSize}` });
        response.end();
        return;
      }
    }

    response.writeHead(200, { ...headers, "Content-Length": fileSize });
    fs.createReadStream(absolute).pipe(response);
  });

  return server;
}

async function captureScreenshots(server, stage) {
  const stageNumber = Number.parseInt(stage, 10);
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 0;
  const baseUrl = `http://127.0.0.1:${port}`;

  let browser;

  try {
    browser = await chromium.launch({ headless: true });
  } catch (error) {
    fail(
      "could not launch Chromium. Run npx playwright install chromium and try again. " +
        `Original message: ${error.message}`,
    );
  }

  const presets = [
    { label: "mobile", width: 390, height: 844 },
    { label: "desktop", width: 1440, height: 900 },
  ];
  const locales = ["en", "ha", "ar"];
  const themes = ["light", "dark"];

  async function capture({
    locale,
    theme,
    width,
    height,
    name,
    beforeShot,
    fullPage = false,
    skipFinal = false,
    routePath = "/",
  }) {
    const context = await browser.newContext({
      viewport: { width, height },
      colorScheme: theme,
      reducedMotion: "reduce",
      deviceScaleFactor: 1,
      locale: locale === "ar" ? "ar-NG" : locale === "ha" ? "ha-NG" : "en-NG",
    });

    await context.addInitScript(
      ({ nextTheme, nextLocale }) => {
        try {
          window.localStorage.setItem("theme", nextTheme);
          window.localStorage.setItem("pryvo-locale", nextLocale);
        } catch {
          // Storage can be blocked. The screenshot still shows the chosen route.
        }
      },
      { nextTheme: theme, nextLocale: locale },
    );

    const page = await context.newPage();
    await page.goto(`${baseUrl}/${locale}${routePath}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);

    if (beforeShot) {
      await beforeShot(page);
      await page.waitForTimeout(350);
    }

    if (skipFinal) {
      await context.close();
      return;
    }

    await page.screenshot({
      path: path.join(screenshotsDir, `${name}.jpg`),
      type: "jpeg",
      quality: 45,
      fullPage,
    });

    await context.close();
  }

  for (const locale of locales) {
    for (const theme of themes) {
      for (const preset of presets) {
        log(`Screenshot ${locale} ${theme} ${preset.label} full page`);
        await capture({
          locale,
          theme,
          width: preset.width,
          height: preset.height,
          name: `${locale}-${theme}-${preset.label}-full`,
          fullPage: true,
        });
      }
    }
  }

  if (stageNumber >= 3) {
    const corePageSlugs = ["operators", "travel", "send-goods", "businesses"];
    for (const locale of ["en", "ar"]) {
      for (const theme of themes) {
        for (const preset of presets) {
          for (const corePage of corePageSlugs) {
            log(`Screenshot ${corePage} ${locale} ${theme} ${preset.label} full page`);
            await capture({
              locale,
              theme,
              width: preset.width,
              height: preset.height,
              routePath: `/${corePage}/`,
              name: `${corePage}-${locale}-${theme}-${preset.label}-full`,
              fullPage: true,
            });
          }
        }
      }
    }

    for (const corePage of corePageSlugs) {
      log(`Screenshot ${corePage} ha light desktop full page`);
      await capture({
        locale: "ha",
        theme: "light",
        width: 1440,
        height: 900,
        routePath: `/${corePage}/`,
        name: `${corePage}-ha-light-desktop-full`,
        fullPage: true,
      });
    }
  }

  if (stageNumber >= 3 && stage.toLowerCase().startsWith("3b")) {
    const contentPageSlugs = [
      "how-it-works",
      "safety",
      "about",
      "faq",
      "contact",
      "privacy",
      "terms",
    ];
    for (const locale of ["en", "ar"]) {
      for (const contentPage of contentPageSlugs) {
        log(`Screenshot ${contentPage} ${locale} light desktop full page`);
        await capture({
          locale,
          theme: "light",
          width: 1440,
          height: 900,
          routePath: `/${contentPage}/`,
          name: `${contentPage}-${locale}-light-desktop-full`,
          fullPage: true,
        });
      }
    }
    for (const contentPage of contentPageSlugs) {
      log(`Screenshot ${contentPage} ha light desktop full page`);
      await capture({
        locale: "ha",
        theme: "light",
        width: 1440,
        height: 900,
        routePath: `/${contentPage}/`,
        name: `${contentPage}-ha-light-desktop-full`,
        fullPage: true,
      });
    }
  }

  for (const theme of themes) {
    log(`Screenshot header top ${theme}`);
    await capture({
      locale: "en",
      theme,
      width: 1440,
      height: 900,
      name: `en-${theme}-header-top`,
    });

    log(`Screenshot header scrolled ${theme}`);
    await capture({
      locale: "en",
      theme,
      width: 1440,
      height: 900,
      name: `en-${theme}-header-scrolled`,
      beforeShot: async (page) => {
        await page.evaluate(() => window.scrollTo(0, 240));
        await page.waitForTimeout(400);
      },
    });
  }

  log("Screenshot header hover over hero");
  await capture({
    locale: "en",
    theme: "light",
    width: 1440,
    height: 900,
    name: "en-light-header-hover-over-hero",
    beforeShot: async (page) => {
      await page.locator('header nav a[href*="/travel"]').first().hover();
      await page.waitForTimeout(300);
    },
  });

  log("Screenshot header hover scrolled light");
  await capture({
    locale: "en",
    theme: "light",
    width: 1440,
    height: 900,
    name: "en-light-header-hover-scrolled",
    beforeShot: async (page) => {
      await page.evaluate(() => window.scrollTo(0, 900));
      await page.waitForTimeout(400);
      await page.locator('header nav a[href*="/travel"]').first().hover();
      await page.waitForTimeout(300);
    },
  });

  log("Screenshot header hover scrolled dark");
  await capture({
    locale: "en",
    theme: "dark",
    width: 1440,
    height: 900,
    name: "en-dark-header-hover-scrolled",
    beforeShot: async (page) => {
      await page.evaluate(() => window.scrollTo(0, 900));
      await page.waitForTimeout(400);
      await page.locator('header nav a[href*="/travel"]').first().hover();
      await page.waitForTimeout(300);
    },
  });

  for (const theme of themes) {
    log(`Screenshot advert film section ${theme}`);
    await capture({
      locale: "en",
      theme,
      width: 1440,
      height: 900,
      name: `en-${theme}-film`,
      skipFinal: true,
      beforeShot: async (page) => {
        const film = page.locator("#film");
        await film.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        await film.screenshot({
          path: path.join(screenshotsDir, `en-${theme}-film.jpg`),
          type: "jpeg",
          quality: 45,
        });
      },
    });

    log(`Screenshot footer ${theme}`);
    await capture({
      locale: "en",
      theme,
      width: 1440,
      height: 900,
      name: `en-${theme}-footer`,
      skipFinal: true,
      beforeShot: async (page) => {
        const footer = page.locator("footer");
        await footer.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        await footer.screenshot({
          path: path.join(screenshotsDir, `en-${theme}-footer.jpg`),
          type: "jpeg",
          quality: 45,
        });
      },
    });
  }

  log("Screenshot button variants, default and hover");
  await capture({
    locale: "en",
    theme: "light",
    width: 1440,
    height: 900,
    name: "button-variants",
    skipFinal: true,
    beforeShot: async (page) => {
      await page.evaluate(() => {
        const host = document.createElement("div");
        host.id = "button-fixture";
        host.style.cssText =
          "position:fixed;inset-inline:0;top:0;z-index:10000;display:flex;flex-wrap:wrap;gap:12px;padding:16px;background:var(--pryvo-bg)";
        host.innerHTML = `
          <button type="button" class="btn btn-primary" data-variant="primary">Primary</button>
          <button type="button" class="btn btn-accent" data-variant="accent">Accent</button>
          <button type="button" class="btn btn-outline" data-variant="outline">Outline</button>
          <button type="button" class="btn btn-text" data-variant="text">Text</button>
          <button type="button" class="btn btn-inverse" data-variant="inverse">Inverse</button>
          <button type="button" class="btn btn-inverse-outline" data-variant="inverse-outline">Inverse outline</button>
        `;
        host.querySelectorAll("button").forEach((button) => {
          button.style.padding = "10px 16px";
        });
        document.body.append(host);
      });

      for (const variant of [
        "primary",
        "accent",
        "outline",
        "text",
        "inverse",
        "inverse-outline",
      ]) {
        const button = page.locator(`#button-fixture [data-variant="${variant}"]`);
        await button.screenshot({
          path: path.join(screenshotsDir, `button-${variant}-default.jpg`),
          type: "jpeg",
          quality: 45,
        });
        await button.hover();
        await page.waitForTimeout(250);
        await button.screenshot({
          path: path.join(screenshotsDir, `button-${variant}-hover.jpg`),
          type: "jpeg",
          quality: 45,
        });
        await page.mouse.move(0, 0);
        await page.waitForTimeout(220);
      }
    },
  });

  log("Screenshot favicon at 64px");
  await capture({
    locale: "en",
    theme: "light",
    width: 390,
    height: 390,
    name: "favicon-64",
    skipFinal: true,
    beforeShot: async (page) => {
      await page.evaluate(() => {
        document.body.innerHTML = "";
        document.body.style.cssText =
          "margin:0;display:flex;align-items:center;justify-content:center;background:#ffffff";
        const image = document.createElement("img");
        image.id = "favicon-preview";
        image.src = "/favicon.ico";
        image.width = 64;
        image.height = 64;
        image.alt = "Pryvo favicon at 64px";
        document.body.append(image);
      });
      await page.waitForTimeout(300);
      await page.locator("#favicon-preview").screenshot({
        path: path.join(screenshotsDir, "favicon-64.jpg"),
        type: "jpeg",
        quality: 45,
      });
    },
  });

  log("Screenshot logo preview sheet");
  {
    const page = await browser.newPage({
      viewport: { width: 1200, height: 900 },
      colorScheme: "light",
    });
    await page.goto(pathToFileURL(path.join(root, "docs", "logo-previews.html")).href, {
      waitUntil: "load",
    });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(screenshotsDir, "logo-previews.jpg"),
      type: "jpeg",
      quality: 45,
      fullPage: true,
    });
    await page.close();
  }

  log("Screenshot mobile menu open");
  await capture({
    locale: "en",
    theme: "light",
    width: 390,
    height: 844,
    name: "en-light-mobile-menu-open",
    beforeShot: async (page) => {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page.getByRole("dialog", { name: "Menu" }).waitFor({ state: "visible" });
    },
  });

  log("Screenshot language switcher open");
  await capture({
    locale: "en",
    theme: "light",
    width: 1440,
    height: 900,
    name: "en-light-language-switcher-open",
    beforeShot: async (page) => {
      await page.getByRole("button", { name: /^Select language/ }).first().click();
      await page
        .getByRole("navigation", { name: "Language" })
        .getByRole("link", { name: "Hausa" })
        .waitFor({ state: "visible" });
    },
  });

  await browser.close();

  const screenshotFiles = walkFiles(screenshotsDir);
  if (screenshotFiles.length === 0) {
    fail("no screenshots were created.");
  }

  log(`Saved ${screenshotFiles.length} screenshots for stage ${stage}.`);
}

function scanForSecrets() {
  const problems = [];

  for (const file of walkFiles(reviewDir)) {
    if (file.endsWith(".zip")) {
      continue;
    }

    const extension = path.extname(file).toLowerCase();
    const name = path.basename(file);

    if (!textExtensions.has(extension) && !textExtensions.has(name)) {
      continue;
    }

    const content = fs.readFileSync(file, "utf8");
    const lines = content.split(/\r?\n/);

    lines.forEach((line, index) => {
      if (line.includes("${{") || line.includes("process.env")) {
        return;
      }

      for (const { name: patternName, pattern } of secretPatterns) {
        if (pattern.test(line)) {
          problems.push({
            file: relative(file),
            line: index + 1,
            kind: patternName,
          });
          break;
        }
      }
    });
  }

  if (problems.length > 0) {
    console.error("review:pack found possible secret material. The zip was not created.");
    for (const problem of problems) {
      console.error(`  ${problem.file}:${problem.line} matched ${problem.kind}`);
    }
    fail("remove or replace the values above, then run the pack again.");
  }
}

function buildZip(stage) {
  const zipPath = path.join(reviewDir, `stage-${stage}-review.zip`);
  const files = walkFiles(reviewDir).filter((file) => file !== zipPath);
  const result = createZip(
    zipPath,
    files.map((file) => ({
      name: path.relative(reviewDir, file).replace(/\\/g, "/"),
      absolutePath: file,
      modifiedAt: fs.statSync(file).mtime,
    })),
  );

  if (result.bytes > maxZipBytes) {
    fs.rmSync(zipPath, { force: true });
    fail(
      `the zip is ${formatBytes(result.bytes)}, above the 15 MB limit. ` +
        "Reduce the screenshot count or remove large files, then run the pack again.",
    );
  }

  return { zipPath, bytes: result.bytes, files: result.files };
}

async function main() {
  const stage = getStageNumber();

  log(`Building stage ${stage} review package`);

  fs.rmSync(reviewDir, { recursive: true, force: true });
  fs.mkdirSync(checksDir, { recursive: true });
  fs.mkdirSync(keyFilesDir, { recursive: true });
  fs.mkdirSync(screenshotsDir, { recursive: true });

  const stageLabel = reportLabel(stage);
  const reportSource = path.join(root, "docs", "reviews", `STAGE_${stageLabel}_REVIEW.md`);
  if (!fs.existsSync(reportSource)) {
    fail(`missing stage report at docs/reviews/STAGE_${stageLabel}_REVIEW.md`);
  }
  fs.copyFileSync(reportSource, path.join(reviewDir, `STAGE_${stageLabel}_REVIEW.md`));

  log("Copying key files");
  copyKeyFiles();

  log("Writing file tree");
  fs.writeFileSync(path.join(reviewDir, "file-tree.txt"), buildTree(), "utf8");
  log("Writing changed files");
  writeChangedFiles();

  const results = [];
  results.push(runCheck("lint", ["run", "lint"]));
  results.push(runCheck("typecheck", ["run", "typecheck"]));
  results.push(runCheck("test", ["run", "test"]));
  results.push(runCheck("check-i18n", ["run", "check:i18n"]));
  results.push(runCheck("check-dashes", ["run", "check:dashes"]));
  results.push(runCheck("check-rules", ["run", "check:rules"]));
  results.push(runCheck("check-report-placeholders", ["run", "check:report-placeholders"]));
  results.push(runCheck("check-contrast", ["run", "check:contrast"]));
  results.push(runCheck("check-claims", ["run", "check:claims"]));
  results.push(runCheck("scan-secrets", ["run", "scan:secrets"]));
  const buildResult = runCheck("build", ["run", "build"]);
  results.push(buildResult);
  results.push(runCheck("npm-audit", ["run", "check:audit"]));

  const buildPassed = buildResult.status === 0 && fs.existsSync(outDir);
  writeBundleSummary(buildPassed);

  function writeCheckSummary() {
    const summaryLines = ["Pryvo stage review checks", ""];
    for (const result of results) {
      summaryLines.push(`${result.status === 0 ? "PASS" : "FAIL"}  ${result.name}`);
    }
    summaryLines.push("");
    summaryLines.push("Full logs are in this folder. The bundle summary is in bundle-size.txt.");
    fs.writeFileSync(path.join(checksDir, "summary.txt"), `${summaryLines.join("\n")}\n`, "utf8");
  }

  if (!buildPassed) {
    writeCheckSummary();
    for (const result of results.filter((item) => item.status !== 0)) {
      warn(`review:pack check failed: ${result.name}. See checks/${result.name}.txt.`);
    }
    fail("the production build failed, so screenshots and the zip were not created.");
  }

  const server = createStaticServer(outDir);
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  try {
    const address = server.address();
    const port = typeof address === "object" && address ? address.port : 0;
    results.push(
      await runCheckAsync(
        "a11y-smoke",
        ["run", "test:a11y-smoke", "--", "--timeout=300000"],
        {
          PLAYWRIGHT_BASE_URL: `http://127.0.0.1:${port}`,
        },
      ),
    );
    results.push(
      await runCheckAsync("hero", ["run", "test:hero"], {
        PLAYWRIGHT_BASE_URL: `http://127.0.0.1:${port}`,
      }),
    );
    results.push(
      await runCheckAsync("interaction", ["run", "test:interaction"], {
        PLAYWRIGHT_BASE_URL: `http://127.0.0.1:${port}`,
      }),
    );
    results.push(
      await runCheckAsync("core-pages", ["run", "test:core-pages"], {
        PLAYWRIGHT_BASE_URL: `http://127.0.0.1:${port}`,
      }),
    );
    writeCheckSummary();
    await captureScreenshots(server, stage);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  log("Scanning the package for secrets");
  scanForSecrets();

  log("Writing the zip");
  const zip = buildZip(stage);

  log("");
  log(`Review folder: ${relative(reviewDir)}`);
  log(`Report: ${relative(path.join(reviewDir, `STAGE_${reportLabel(stage)}_REVIEW.md`))}`);
  log(`Checks: ${results.filter((item) => item.status === 0).length} of ${results.length} passed`);
  log(`Screenshots: ${walkFiles(screenshotsDir).length}`);
  log(`Zip: ${relative(zip.zipPath)} (${formatBytes(zip.bytes)}, ${zip.files} files)`);

  const failed = results.filter((item) => item.status !== 0);
  if (failed.length > 0) {
    warn("");
    warn("Some checks did not pass. Read the matching files in review/checks:");
    for (const result of failed) {
      warn(`  ${result.name}`);
    }
  }

  log("");
  log("Stage review package complete.");
}

main().catch((error) => {
  fail(error instanceof Error ? error.message : String(error));
});
