import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const registerPath = path.join(root, "docs", "CLAIMS_REGISTER.md");
const outputPath = path.join(root, "docs", "OWNER_DECISIONS.md");

if (!fs.existsSync(registerPath)) {
  console.error("docs:owner-decisions failed: run npm run docs:claims-register first.");
  process.exit(1);
}

const register = fs.readFileSync(registerPath, "utf8");

const topics = [
  {
    title: "Launch city and corridor",
    patterns: [/\.where\./, /\.launch\./, /launchCity/, /launchCorridor/],
  },
  {
    title: "Fares and commission",
    patterns: [/\.cost\./, /\.fee\./, /fare/, /commission/, /pricing/],
  },
  {
    title: "Payouts",
    patterns: [/\.payments\./, /payout/, /payment/],
  },
  {
    title: "Verification and documents",
    patterns: [/verif/, /document/, /licen[cs]e/, /inspection/, /training/, /statuses\./],
  },
  {
    title: "Founding Partner Programme",
    patterns: [/founding/, /partners?\./, /partners?$/, /firstHundred/],
  },
  {
    title: "Business invoicing and account management",
    patterns: [/invoic/, /business/, /account\.|account$/, /preloaded/],
  },
  {
    title: "Refunds and disputes",
    patterns: [/refund/, /dispute/, /cancel/],
  },
  {
    title: "Media licences",
    patterns: [/media\./, /licen[cs]e/, /caption/, /video/, /heroPoster/],
  },
  {
    title: "Legal",
    patterns: [/legal/, /privacy/, /terms/, /consent/, /agreement/],
  },
];

const escapeCell = (value) => value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");

const rows = [];
for (const line of register.split(/\r?\n/)) {
  const match = /^\|\s*`([^`]+)`\s*\|([^|]*)\|\s*([^|]*)\|\s*([^|]*)\|\s*$/.exec(line);
  if (!match) {
    continue;
  }

  const [, key, copy, status, note] = match;
  if (!status.trim().includes("Needs owner decision")) {
    continue;
  }

  const topic = topics.find((item) => item.patterns.some((pattern) => pattern.test(key)));
  rows.push({
    key: key.trim(),
    copy: copy.trim(),
    note: note.trim(),
    topic: topic?.title ?? "Other unconfirmed claim",
  });
}

rows.sort((left, right) => {
  const indexLeft = topics.findIndex((item) => item.title === left.topic);
  const indexRight = topics.findIndex((item) => item.title === right.topic);
  return indexLeft - indexRight || left.key.localeCompare(right.key);
});

const lines = [
  "# Owner decisions",
  "",
  "This file is generated from `docs/CLAIMS_REGISTER.md` by `npm run docs:owner-decisions`. It lists every public claim marked Needs owner decision, grouped by topic. Fill the decision and date columns before launch.",
  "",
  `Generated from ${rows.length} unconfirmed claims.`,
  "",
];

for (const topic of topics) {
  const items = rows.filter((row) => row.topic === topic.title);
  if (items.length === 0) {
    continue;
  }

  lines.push(`## ${topic.title}`, "");
  lines.push("| Key | Claim | Register note | Owner decision | Date |");
  lines.push("| --- | --- | --- | --- | --- |");
  for (const item of items) {
    lines.push(
      `| \`${item.key}\` | ${escapeCell(item.copy)} | ${escapeCell(item.note)} |  |  |`,
    );
  }
  lines.push("");
}

const ungrouped = rows.filter((row) => row.topic === "Other unconfirmed claim");
if (ungrouped.length > 0) {
  lines.push("## Other unconfirmed claim", "");
  lines.push("| Key | Claim | Register note | Owner decision | Date |");
  lines.push("| --- | --- | --- | --- | --- |");
  for (const item of ungrouped) {
    lines.push(
      `| \`${item.key}\` | ${escapeCell(item.copy)} | ${escapeCell(item.note)} |  |  |`,
    );
  }
  lines.push("");
}

lines.push("## How to use this worksheet", "");
lines.push(
  "1. The product owner writes the final decision in plain language, including the rejected options where useful.",
);
lines.push("2. Add the date the decision was made.");
lines.push("3. Update `messages/en.json`, then run `npm run docs:claims-register` and `npm run docs:owner-decisions`.");
lines.push("4. Ask a native reviewer to update the Hausa and Arabic copy, then run `npm run docs:translation-review`.");
lines.push("5. Ask legal to review any row under Legal before launch.");
lines.push("");

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, lines.join("\n"), "utf8");
console.log(`Wrote ${rows.length} owner decisions to ${path.relative(root, outputPath)}.`);
