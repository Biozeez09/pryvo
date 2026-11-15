import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const targets = [
  "src",
  "messages",
  "docs",
  "scripts",
  ".github",
  "README.md",
  "SECURITY.md",
  "DEPLOYMENT.md",
  "AGENTS.md",
];

const extensions = new Set([
  ".css",
  ".html",
  ".js",
  ".jsx",
  ".json",
  ".md",
  ".mjs",
  ".ts",
  ".tsx",
  ".txt",
  ".yaml",
  ".yml",
]);

const forbidden = new Map([
  ["\u2013", "en dash"],
  ["\u2014", "em dash"],
]);

const problems = [];
let generatedBlocksSkipped = 0;

function stripManagedNextBlock(content) {
  const startMarker = "<!-- BEGIN:nextjs-agent-rules -->";
  const endMarker = "<!-- END:nextjs-agent-rules -->";
  const start = content.indexOf(startMarker);
  const end = content.indexOf(endMarker, start);

  if (start === -1 || end === -1) {
    return content;
  }

  generatedBlocksSkipped += 1;
  return `${content.slice(0, start)}${content.slice(end + endMarker.length)}`;
}

function scanFile(file) {
  const extension = path.extname(file).toLowerCase();
  if (!extensions.has(extension)) {
    return;
  }

  let content = fs.readFileSync(file, "utf8");

  if (path.basename(file) === "AGENTS.md") {
    content = stripManagedNextBlock(content);
  }

  const lines = content.split(/\r?\n/);

  lines.forEach((line, index) => {
    for (const [character, name] of forbidden) {
      const column = line.indexOf(character);
      if (column !== -1) {
        problems.push({
          file: path.relative(root, file),
          line: index + 1,
          column: column + 1,
          name,
        });
      }
    }
  });
}

function walk(target) {
  const absolute = path.join(root, target);
  if (!fs.existsSync(absolute)) {
    return;
  }

  const stats = fs.statSync(absolute);
  if (stats.isFile()) {
    scanFile(absolute);
    return;
  }

  for (const entry of fs.readdirSync(absolute)) {
    if (entry === "node_modules" || entry === ".next" || entry === "out") {
      continue;
    }
    walk(path.join(target, entry));
  }
}

for (const target of targets) {
  walk(target);
}

if (problems.length > 0) {
  for (const problem of problems) {
    console.error(
      `check:dashes ${problem.file}:${problem.line}:${problem.column} contains ${problem.name}`,
    );
  }
  console.error(`check:dashes failed with ${problems.length} problem(s).`);
  process.exit(1);
}

console.log("check:dashes passed. No en dashes or em dashes found.");
if (generatedBlocksSkipped > 0) {
  console.log(
    "check:dashes skipped the Next.js managed block in AGENTS.md. next dev rewrites that block byte for byte, so project copy cannot change it.",
  );
}
