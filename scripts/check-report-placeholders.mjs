import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const reviewsDir = path.join(root, "docs", "reviews");
const placeholder = /PLACEHOLDER/;

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return walk(fullPath);
    }
    return entry.isFile() && entry.name.endsWith(".md") ? [fullPath] : [];
  });
}

const files = walk(reviewsDir);
const hits = [];

for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, index) => {
    if (placeholder.test(line)) {
      hits.push(`${path.relative(root, file)}:${index + 1}`);
    }
  });
}

if (hits.length > 0) {
  console.error(`check:report-placeholders failed. Found ${hits.length} placeholder line(s):`);
  for (const hit of hits) {
    console.error(`  ${hit}`);
  }
  process.exit(1);
}

console.log(`check:report-placeholders passed. Checked ${files.length} review document(s).`);
