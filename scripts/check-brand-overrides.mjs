#!/usr/bin/env node
/* Prefer user supplied logo artwork when it exists. The supplied files are read
   only. The generated WebP variants stay in place as the fallback. */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const imagesDir = path.join(root, "public", "images");
const manifestPath = path.join(root, "src", "config", "brand.overrides.json");

function findLogo(name) {
  for (const extension of ["svg", "png"]) {
    const file = path.join(imagesDir, `${name}.${extension}`);
    if (fs.existsSync(file)) {
      return file;
    }
  }
  return null;
}

function fail(message) {
  console.error(`check-brand-overrides ${message}`);
  process.exit(1);
}

function parseSvg(file) {
  const text = fs.readFileSync(file, "utf8");
  const tag = text.match(/<svg\b[^>]*>/i)?.[0];

  if (!tag) {
    fail(`${path.relative(root, file)} has no <svg> element.`);
  }

  function attribute(name) {
    return tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']+)["']`, "i"))?.[1] ?? null;
  }

  function length(value) {
    if (!value || value.trim().endsWith("%")) {
      return null;
    }
    const number = Number.parseFloat(value);
    return Number.isFinite(number) && number > 0 ? number : null;
  }

  let width = length(attribute("width"));
  let height = length(attribute("height"));
  const viewBox = attribute("viewBox");

  if ((!width || !height) && viewBox) {
    const parts = viewBox
      .trim()
      .split(/[\s,]+/)
      .map((part) => Number.parseFloat(part));
    if (parts.length === 4) {
      width ||= parts[2];
      height ||= parts[3];
    }
  }

  if (!width || !height) {
    fail(`${path.relative(root, file)} needs numeric width and height attributes or a viewBox.`);
  }

  return { width: Math.round(width), height: Math.round(height) };
}

function parsePng(file) {
  const buffer = fs.readFileSync(file);

  if (buffer.length < 24 || buffer.toString("ascii", 1, 4) !== "PNG") {
    fail(`${path.relative(root, file)} is not a valid PNG file.`);
  }

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function readLogo(file) {
  const extension = path.extname(file).toLowerCase();
  const info = extension === ".svg" ? parseSvg(file) : parsePng(file);

  return {
    src: `/images/${path.basename(file)}`,
    width: info.width,
    height: info.height,
    bytes: fs.statSync(file).size,
    override: true,
  };
}

const whiteFile = findLogo("logo-white");
const navyFile = findLogo("logo-navy");
const logos = {};

if (whiteFile && navyFile) {
  const white = readLogo(whiteFile);
  const navy = readLogo(navyFile);

  logos.headerWhite = { ...white, displayHeight: 32, tone: "white", alphaSource: true };
  logos.headerNavy = { ...navy, displayHeight: 32, tone: "navy", alphaSource: true };
  logos.footerWhite = { ...white, displayWidth: 190, tone: "white", alphaSource: true };
  logos.footerNavy = { ...navy, displayWidth: 190, tone: "navy", alphaSource: true };
} else if (whiteFile || navyFile) {
  console.warn(
    "check-brand-overrides found one supplied logo file but not both. " +
      "Add public/images/logo-white and public/images/logo-navy to use the override. " +
      "The generated WebP variants will be used.",
  );
}

const payload = `${JSON.stringify(
  {
    generator: "scripts/check-brand-overrides.mjs",
    logos,
  },
  null,
  2,
)}\n`;

const current = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath, "utf8") : null;
if (current !== payload) {
  fs.writeFileSync(manifestPath, payload, "utf8");
}

const count = Object.keys(logos).length;
if (count > 0) {
  console.log(
    `check-brand-overrides using ${path.basename(whiteFile)} and ${path.basename(navyFile)} for ${count} logo slots.`,
  );
} else {
  console.log("check-brand-overrides no supplied logo override. Using generated WebP variants.");
}
