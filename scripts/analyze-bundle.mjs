import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = process.cwd();
const htmlPath = path.join(root, "out", "en", "index.html");
const budgetKb = Number(process.env.BUNDLE_BUDGET_KB ?? "150");

if (!fs.existsSync(htmlPath)) {
  console.error("analyze:bundle needs a static export. Run npm run build first.");
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, "utf8");
const urls = new Set();
const attributes = /\b(?:src|href)="([^"]+\.js)"/g;

for (const match of html.matchAll(attributes)) {
  if (match[1].startsWith("/_next/static/")) {
    urls.add(match[1]);
  }
}

const chunks = [...urls]
  .map((url) => {
    const file = path.join(root, "out", url.replace(/^\//, ""));
    if (!fs.existsSync(file)) {
      return { url, bytes: 0, gzip: 0, missing: true };
    }
    const content = fs.readFileSync(file);
    return {
      url,
      bytes: content.byteLength,
      gzip: zlib.gzipSync(content, { level: 9 }).byteLength,
      missing: false,
    };
  })
  .sort((a, b) => b.gzip - a.gzip);

const missing = chunks.filter((chunk) => chunk.missing);
if (missing.length > 0) {
  console.error(
    `analyze:bundle could not read ${missing.length} referenced chunk(s):\n${missing
      .map((chunk) => `  ${chunk.url}`)
      .join("\n")}`,
  );
  process.exit(1);
}

const total = chunks.reduce(
  (summary, chunk) => ({
    bytes: summary.bytes + chunk.bytes,
    gzip: summary.gzip + chunk.gzip,
  }),
  { bytes: 0, gzip: 0 },
);

if (process.argv.includes("--json")) {
  console.log(
    JSON.stringify(
      {
        page: "/en/",
        chunks: chunks.map(({ url, bytes, gzip }) => ({ url, bytes, gzip })),
        total,
        budgetBytes: budgetKb * 1024,
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

function kb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

console.log("Home page JavaScript (/en/)");
console.log(`Chunks: ${chunks.length}`);
console.log(`Raw:    ${kb(total.bytes)}`);
console.log(`Gzip:   ${kb(total.gzip)}`);
console.log(`Budget: ${budgetKb.toFixed(1)} KB gzip`);
console.log(`Status: ${total.gzip <= budgetKb * 1024 ? "within budget" : "over budget"}`);
console.log("");
console.log("Top contributors");

for (const chunk of chunks.slice(0, 5)) {
  const share = total.gzip === 0 ? 0 : (chunk.gzip / total.gzip) * 100;
  console.log(
    `${chunk.url.replace("/_next/static/chunks/", "").padEnd(36)} ${kb(chunk.gzip).padStart(9)}  ${share.toFixed(1).padStart(5)}%  ${kb(chunk.bytes)} raw`,
  );
}

console.log("");
console.log("Full chunk list");
for (const chunk of chunks) {
  console.log(`${chunk.url} ${chunk.gzip} ${chunk.bytes}`);
}
