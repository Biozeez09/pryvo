import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const sourceDir = path.join(root, "public", "images");
const outputDir = path.join(sourceDir, "brand");
const manifestPath = path.join(root, "src", "config", "brand.generated.json");
const webmanifestPath = path.join(root, "public", "site.webmanifest");

const sources = {
  header: path.join(sourceDir, "pryvo-logo-header.png"),
  footer: path.join(sourceDir, "pryvo-logo-footer.png"),
  favicon: path.join(sourceDir, "pryvo-logistics-favicon.png"),
};

const targets = {
  headerDisplayHeight: 32,
  footerDisplayWidth: 116,
  faviconSizes: [16, 32, 48],
  appleTouchSize: 180,
  manifestSizes: [192, 512],
};

function log(message) {
  console.log(message);
}

function fail(message) {
  console.error(`brand:optimize ${message}`);
  process.exit(1);
}

function warn(message) {
  console.warn(`brand:optimize ${message}`);
}

function hasFfmpeg() {
  const result = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  return !result.error && result.status === 0;
}

function hasFfprobe() {
  const result = spawnSync("ffprobe", ["-version"], { stdio: "ignore" });
  return !result.error && result.status === 0;
}

function printInstallHelp() {
  console.error("");
  console.error("ffmpeg is required but was not found on this machine.");
  console.error("");
  console.error("Windows: winget install Gyan.FFmpeg");
  console.error("macOS: brew install ffmpeg");
  console.error("Ubuntu or Debian: sudo apt install ffmpeg");
  console.error("");
  console.error("The supplied source images are never modified.");
}

function formatBytes(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  return `${(bytes / 1024).toFixed(1)} KB`;
}

function ensureFile(file) {
  if (!fs.existsSync(file)) {
    fail(
      `missing supplied brand file at ${path.relative(root, file)}. ` +
        "Restore the original without editing it, then run the command again.",
    );
  }
}

function runFfmpeg(args, description) {
  const result = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], {
    stdio: "inherit",
  });

  if (result.error) {
    fail(`could not start ffmpeg for ${description}: ${result.error.message}`);
  }

  if (result.status !== 0) {
    fail(`ffmpeg failed while writing ${description}.`);
  }
}

function probeImage(file) {
  const result = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height,pix_fmt",
      "-of",
      "json",
      file,
    ],
    { encoding: "utf8" },
  );

  if (result.error || result.status !== 0) {
    fail(`could not read ${path.relative(root, file)} with ffprobe.`);
  }

  const stream = JSON.parse(result.stdout).streams?.[0];
  return {
    width: Number(stream?.width),
    height: Number(stream?.height),
    pixFmt: String(stream?.pix_fmt ?? ""),
  };
}

function resizeWebp(input, output, filter) {
  runFfmpeg(
    [
      "-i",
      input,
      "-frames:v",
      "1",
      "-vf",
      filter,
      "-c:v",
      "libwebp",
      "-lossless",
      "0",
      "-quality",
      "90",
      "-compression_level",
      "6",
      "-pix_fmt",
      "yuva420p",
      output,
    ],
    path.basename(output),
  );
}

function writeMonochrome(input, output, { scale, color, alphaSource }, description) {
  /* The supplied artwork already carries clean transparency, so its alpha channel
     is the mask. A flattened dark on white file falls back to inverted luminance.
     RGB is replaced with one flat colour, which removes any colour fringe or halo. */
  const coverage = alphaSource
    ? "255*pow(alpha(X,Y)/255,0.85)"
    : "255*pow(1-(0.2126*R(X,Y)+0.7152*G(X,Y)+0.0722*B(X,Y))/255,0.85)";

  runFfmpeg(
    [
      "-i",
      input,
      "-frames:v",
      "1",
      "-vf",
      `format=rgba,geq=r='${color[0]}':g='${color[1]}':b='${color[2]}':a='${coverage}',` +
        `${scale}:flags=lanczos`,
      "-c:v",
      "libwebp",
      "-lossless",
      "0",
      "-quality",
      "90",
      "-compression_level",
      "6",
      "-pix_fmt",
      "yuva420p",
      output,
    ],
    description,
  );
}

function resizePng(input, output, size, description) {
  runFfmpeg(
    [
      "-i",
      input,
      "-frames:v",
      "1",
      "-vf",
      `scale=${size}:${size}:flags=lanczos`,
      "-c:v",
      "png",
      "-compression_level",
      "9",
      "-pix_fmt",
      "rgba",
      output,
    ],
    description,
  );
}

function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const directory = Buffer.alloc(16 * entries.length);
  let offset = 6 + directory.length;

  entries.forEach((entry, index) => {
    const base = index * 16;
    const dimension = entry.size >= 256 ? 0 : entry.size;

    directory.writeUInt8(dimension, base);
    directory.writeUInt8(dimension, base + 1);
    directory.writeUInt8(0, base + 2);
    directory.writeUInt8(0, base + 3);
    directory.writeUInt16LE(1, base + 4);
    directory.writeUInt16LE(32, base + 6);
    directory.writeUInt32LE(entry.data.length, base + 8);
    directory.writeUInt32LE(offset, base + 12);
    offset += entry.data.length;
  });

  return Buffer.concat([header, directory, ...entries.map((entry) => entry.data)]);
}

if (!hasFfmpeg()) {
  printInstallHelp();
  fail("ffmpeg is missing.");
}

if (!hasFfprobe()) {
  printInstallHelp();
  fail("ffprobe is missing. It is normally installed together with ffmpeg.");
}

for (const file of Object.values(sources)) {
  ensureFile(file);
}

fs.mkdirSync(outputDir, { recursive: true });
fs.mkdirSync(path.dirname(manifestPath), { recursive: true });

const temporaryDir = fs.mkdtempSync(path.join(os.tmpdir(), "pryvo-brand-"));
const sourceInfo = {
  header: probeImage(sources.header),
  footer: probeImage(sources.footer),
  favicon: probeImage(sources.favicon),
};

if (sourceInfo.favicon.width !== sourceInfo.favicon.height) {
  warn(
    `favicon source is not square (${sourceInfo.favicon.width}x${sourceInfo.favicon.height}). ` +
      "Icons are resized to square and may be cropped.",
  );
}

if (Math.min(sourceInfo.favicon.width, sourceInfo.favicon.height) < 512) {
  warn(
    `favicon source is below 512px (${sourceInfo.favicon.width}x${sourceInfo.favicon.height}). ` +
      "The 512px icon will be upscaled and may look soft.",
  );
}

const headerWebp = path.join(outputDir, "header-logo.webp");
const footerWebp = path.join(outputDir, "footer-logo.webp");
const headerWhite = path.join(outputDir, "header-logo-white.webp");
const headerNavy = path.join(outputDir, "header-logo-navy.webp");
const footerWhite = path.join(outputDir, "footer-logo-white.webp");
const footerNavy = path.join(outputDir, "footer-logo-navy.webp");
const faviconIco = path.join(outputDir, "favicon.ico");
const appleTouch = path.join(outputDir, "apple-touch-icon.png");
const icon192 = path.join(outputDir, "icon-192.png");
const icon512 = path.join(outputDir, "icon-512.png");

resizeWebp(
  sources.header,
  headerWebp,
  `scale=-1:${targets.headerDisplayHeight * 2}:flags=lanczos`,
);
resizeWebp(
  sources.footer,
  footerWebp,
  `scale=${targets.footerDisplayWidth * 2}:-1:flags=lanczos`,
);

const headerAlpha = sourceInfo.header.pixFmt.includes("a");
const footerAlpha = sourceInfo.footer.pixFmt.includes("a");

for (const [input, output, scale, color, alphaSource, label] of [
  [
    sources.header,
    headerWhite,
    `scale=-1:${targets.headerDisplayHeight * 2}`,
    [255, 255, 255],
    headerAlpha,
    "header white logo",
  ],
  [
    sources.header,
    headerNavy,
    `scale=-1:${targets.headerDisplayHeight * 2}`,
    [11, 31, 58],
    headerAlpha,
    "header navy logo",
  ],
  [
    sources.footer,
    footerWhite,
    `scale=${targets.footerDisplayWidth * 2}:-1`,
    [255, 255, 255],
    footerAlpha,
    "footer white logo",
  ],
  [
    sources.footer,
    footerNavy,
    `scale=${targets.footerDisplayWidth * 2}:-1`,
    [11, 31, 58],
    footerAlpha,
    "footer navy logo",
  ],
]) {
  writeMonochrome(input, output, { scale, color, alphaSource }, label);
}

const icoEntries = targets.faviconSizes.map((size) => {
  const pngPath = path.join(temporaryDir, `favicon-${size}.png`);
  resizePng(sources.favicon, pngPath, size, `favicon ${size}px`);
  return { size, data: fs.readFileSync(pngPath) };
});

fs.writeFileSync(faviconIco, buildIco(icoEntries));
fs.copyFileSync(faviconIco, path.join(root, "public", "favicon.ico"));

resizePng(
  sources.favicon,
  appleTouch,
  targets.appleTouchSize,
  `apple touch icon ${targets.appleTouchSize}px`,
);

const iconVersion = createHash("sha256").update(fs.readFileSync(faviconIco)).digest("hex").slice(0, 12);

const manifestIcons = targets.manifestSizes.map((size) => {
  const output = size === 192 ? icon192 : icon512;
  resizePng(sources.favicon, output, size, `manifest icon ${size}px`);
  return {
    src: `/images/brand/${path.basename(output)}`,
    width: size,
    height: size,
    bytes: fs.statSync(output).size,
    version: iconVersion,
  };
});

const headerSize = probeImage(headerWebp);
const footerSize = probeImage(footerWebp);
const headerWhiteSize = probeImage(headerWhite);
const headerNavySize = probeImage(headerNavy);
const footerWhiteSize = probeImage(footerWhite);
const footerNavySize = probeImage(footerNavy);
const headerBytes = fs.statSync(headerWebp).size;
const footerBytes = fs.statSync(footerWebp).size;
const icoBytes = fs.statSync(faviconIco).size;
const appleBytes = fs.statSync(appleTouch).size;
const manifestIconBytes = manifestIcons.reduce((total, icon) => total + icon.bytes, 0);

const legacyVariants = [
  path.join(outputDir, "header-logo-white.png"),
  path.join(outputDir, "header-logo-navy.png"),
  path.join(outputDir, "footer-logo-white.png"),
  path.join(outputDir, "footer-logo-navy.png"),
];
for (const legacy of legacyVariants) {
  if (fs.existsSync(legacy)) {
    fs.rmSync(legacy, { force: true });
  }
}

function logoRecord(file, info, extra) {
  return {
    src: `/images/brand/${path.basename(file)}`,
    width: info.width,
    height: info.height,
    bytes: fs.statSync(file).size,
    ...extra,
  };
}

const manifest = {
  generatedAt: new Date().toISOString(),
  generator: "scripts/optimize-brand-images.mjs",
  source: {
    header: {
      file: "pryvo-logo-header.png",
      ...sourceInfo.header,
      bytes: fs.statSync(sources.header).size,
    },
    footer: {
      file: "pryvo-logo-footer.png",
      ...sourceInfo.footer,
      bytes: fs.statSync(sources.footer).size,
    },
    favicon: {
      file: "pryvo-logistics-favicon.png",
      ...sourceInfo.favicon,
      bytes: fs.statSync(sources.favicon).size,
    },
  },
  logos: {
    header: {
      src: "/images/brand/header-logo.webp",
      width: headerSize.width,
      height: headerSize.height,
      bytes: headerBytes,
      displayHeight: targets.headerDisplayHeight,
    },
    footer: {
      src: "/images/brand/footer-logo.webp",
      width: footerSize.width,
      height: footerSize.height,
      bytes: footerBytes,
      displayWidth: targets.footerDisplayWidth,
    },
    headerWhite: logoRecord(headerWhite, headerWhiteSize, {
      displayHeight: targets.headerDisplayHeight,
      tone: "white",
      alphaSource: headerAlpha,
    }),
    headerNavy: logoRecord(headerNavy, headerNavySize, {
      displayHeight: targets.headerDisplayHeight,
      tone: "navy",
      alphaSource: headerAlpha,
    }),
    footerWhite: logoRecord(footerWhite, footerWhiteSize, {
      displayWidth: targets.footerDisplayWidth,
      tone: "white",
      alphaSource: footerAlpha,
    }),
    footerNavy: logoRecord(footerNavy, footerNavySize, {
      displayWidth: targets.footerDisplayWidth,
      tone: "navy",
      alphaSource: footerAlpha,
    }),
  },
  icons: {
    favicon: {
      src: "/images/brand/favicon.ico",
      sizes: targets.faviconSizes,
      bytes: icoBytes,
      version: iconVersion,
    },
    appleTouch: {
      src: "/images/brand/apple-touch-icon.png",
      width: targets.appleTouchSize,
      height: targets.appleTouchSize,
      bytes: appleBytes,
      version: iconVersion,
    },
    manifest: manifestIcons,
  },
};

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

const webmanifest = {
  name: "Pryvo Logistics",
  short_name: "Pryvo",
  description: "Book a seat, send a parcel or hire a truck. Pryvo is coming soon.",
  id: "/",
  start_url: "/en/",
  scope: "/",
  display: "standalone",
  orientation: "any",
  background_color: "#FFFFFF",
  theme_color: "#0B1F3A",
  lang: "en",
  dir: "ltr",
  icons: manifestIcons.map((icon) => ({
    src: `${icon.src}?v=${icon.version}`,
    sizes: `${icon.width}x${icon.height}`,
    type: "image/png",
    purpose: "any",
  })),
};

fs.writeFileSync(webmanifestPath, `${JSON.stringify(webmanifest, null, 2)}\n`, "utf8");
fs.rmSync(temporaryDir, { recursive: true, force: true });

log("");
log("Brand image optimisation");
log("");
log(`Header source   ${sourceInfo.header.width}x${sourceInfo.header.height}  ${formatBytes(manifest.source.header.bytes)}`);
log(`Footer source   ${sourceInfo.footer.width}x${sourceInfo.footer.height}  ${formatBytes(manifest.source.footer.bytes)}`);
log(`Favicon source  ${sourceInfo.favicon.width}x${sourceInfo.favicon.height}  ${formatBytes(manifest.source.favicon.bytes)}`);
log("");
log(`Header WebP     ${headerSize.width}x${headerSize.height}  ${formatBytes(headerBytes)}  2x of a ${targets.headerDisplayHeight}px display height`);
log(`Footer WebP     ${footerSize.width}x${footerSize.height}  ${formatBytes(footerBytes)}  2x of a ${targets.footerDisplayWidth}px display width`);
log(`Header white    ${headerWhiteSize.width}x${headerWhiteSize.height}  ${formatBytes(fs.statSync(headerWhite).size)}`);
log(`Header navy     ${headerNavySize.width}x${headerNavySize.height}  ${formatBytes(fs.statSync(headerNavy).size)}`);
log(`Footer white    ${footerWhiteSize.width}x${footerWhiteSize.height}  ${formatBytes(fs.statSync(footerWhite).size)}`);
log(`Footer navy     ${footerNavySize.width}x${footerNavySize.height}  ${formatBytes(fs.statSync(footerNavy).size)}`);
log(`favicon.ico     ${targets.faviconSizes.join(", ")}  ${formatBytes(icoBytes)}`);
log(`apple touch     ${targets.appleTouchSize}x${targets.appleTouchSize}  ${formatBytes(appleBytes)}`);
log(`manifest icons  192 and 512  ${formatBytes(manifestIconBytes)}`);
log(`Icon version    ${iconVersion}`);
log("");
log(`Manifest: ${path.relative(root, manifestPath)}`);
log(`Web manifest: ${path.relative(root, webmanifestPath)}`);
log("The supplied source files were read only and are unchanged.");
log("A copy of the ICO is written to public/favicon.ico for direct browser requests.");
log("The source PNGs are not referenced by the site.");
