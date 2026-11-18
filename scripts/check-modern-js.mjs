import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const root = process.cwd();
const outDir = path.join(root, "out");
const outputPath = path.join(root, "docs", "MODERN_JS_REPORT.md");
const port = Number(process.env.MODERN_JS_PORT ?? 4174);
const base = `http://localhost:${port}`;

if (!fs.existsSync(path.join(outDir, "en", "index.html"))) {
  console.error("analyze:modern-js failed: run npm run build first.");
  process.exit(1);
}

function waitForServer(timeoutMs = 30_000) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    function attempt() {
      const request = http.get(`${base}/en/`, (response) => {
        response.resume();
        resolve();
      });
      request.on("error", () => {
        if (Date.now() - started > timeoutMs) {
          reject(new Error("static server did not start"));
          return;
        }
        setTimeout(attempt, 250);
      });
    }
    attempt();
  });
}

const server = spawn(
  process.execPath,
  ["./node_modules/serve/build/main.js", "out", "-l", String(port), "--no-clipboard"],
  { cwd: root, stdio: "ignore" },
);

async function main() {
  await waitForServer();

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const session = await context.newCDPSession(page);
  await session.send("Network.enable");

  const requestUrls = new Map();
  const transferred = new Map();
  session.on("Network.requestWillBeSent", (event) => {
    requestUrls.set(event.requestId, event.request.url);
  });
  session.on("Network.loadingFinished", (event) => {
    transferred.set(event.requestId, event.encodedDataLength ?? 0);
  });

  const scriptUrls = [];
  page.on("response", (response) => {
    if (response.request().resourceType() === "script") {
      scriptUrls.push(response.url());
    }
  });

  await page.goto(`${base}/en/`, { waitUntil: "networkidle" });
  const nomoduleSources = await page.evaluate(() =>
    Array.from(document.querySelectorAll("script[nomodule]"))
      .map((script) => script.getAttribute("src"))
      .filter((src) => Boolean(src)),
  );

  const absoluteNomodule = nomoduleSources.map((src) => new URL(src, base).href);
  const requestedLegacy = absoluteNomodule.filter((src) => scriptUrls.includes(src));

  const scriptUrlSet = new Set(scriptUrls);
  const scriptBytes = Array.from(transferred.entries())
    .filter(([requestId]) => scriptUrlSet.has(requestUrls.get(requestId)))
    .reduce((sum, [, bytes]) => sum + bytes, 0);
  const totalBytes = Array.from(transferred.values()).reduce((sum, bytes) => sum + bytes, 0);
  const analyzerBytes = 210_582;

  const lines = [
    "# Modern browser JavaScript report",
    "",
    "Generated with `npm run analyze:modern-js` on a modern Chromium at 1440px. The page is served from the static export with no dev tooling attached.",
    "",
    `- Script responses observed: ${scriptUrls.length}`,
    `- Nomodule script tags in HTML: ${nomoduleSources.length}`,
    `- Nomodule scripts requested by modern Chromium: ${requestedLegacy.length}`,
    `- Transferred JavaScript bytes in modern Chromium: ${scriptBytes} B (${(scriptBytes / 1024).toFixed(1)} KiB)`,
    `- Transferred bytes for all network resources: ${totalBytes} B (${(totalBytes / 1024).toFixed(1)} KiB)`,
    `- Earlier bundle analyzer figure for JavaScript: ${analyzerBytes} B (${(analyzerBytes / 1024).toFixed(1)} KiB)`,
    "- The analyzer figure covers all build chunks. The CDP figure covers only scripts requested on the first load of the English home page. Compression and chunk coverage differ, so treat them as separate measures.",
    "",
    "## Nomodule sources",
    "",
    ...(nomoduleSources.length > 0
      ? nomoduleSources.map((src) => `- \`${src}\``)
      : ["- None found."]),
    "",
    "## Requested script URLs",
    "",
    ...scriptUrls.map((src) => `- \`${src.replace(base, "")}\``),
    "",
  ];

  fs.writeFileSync(outputPath, lines.join("\n"), "utf8");
  console.log(`Wrote ${path.relative(root, outputPath)}.`);
  console.log(
    `Modern Chromium requested ${scriptUrls.length} scripts and ${requestedLegacy.length} nomodule scripts.`,
  );

  await browser.close();
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => server.kill());
