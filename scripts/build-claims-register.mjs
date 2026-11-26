import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const messagesPath = path.join(root, "messages", "en.json");
const outputPath = path.join(root, "docs", "CLAIMS_REGISTER.md");

const messages = JSON.parse(fs.readFileSync(messagesPath, "utf8"));

function flatten(value, prefix = "", output = []) {
  for (const [key, item] of Object.entries(value)) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (typeof item === "string") {
      output.push({ key: next, text: item });
    } else if (item && typeof item === "object" && !Array.isArray(item)) {
      flatten(item, next, output);
    }
  }
  return output;
}

const stage3bPages = ["howItWorks", "safety", "about", "faq", "contact", "privacy", "terms"];
const stage3bAlerts = [
  "howItWorksBg1",
  "howItWorksBg2",
  "howItWorksBg3",
  "safetyAndTrustBg1",
  "safetyAndTrustBg2",
  "safetyAndTrustBg3",
];

const copiedKeys = ["hero", "home", "film"];
const newPages = Object.fromEntries(stage3bPages.map((key) => [key, messages.pages[key]]));
const newMeta = Object.fromEntries(
  stage3bPages.map((key) => [key, messages.meta.pages[key]]),
);
const newCommon = {
  pauseSlides: messages.common.pauseSlides,
  playSlides: messages.common.playSlides,
};
const newMedia = Object.fromEntries(stage3bAlerts.map((key) => [key, messages.media[key]]));

const rows = [
  ...copiedKeys.flatMap((key) => flatten(messages[key], key)),
  ...flatten(messages.pages, "pages"),
  ...flatten(newPages, "pages"),
  ...flatten(newMeta, "meta.pages"),
  ...flatten(newCommon, "common"),
  ...flatten(newMedia, "media"),
  ...flatten(messages.notFound, "notFound"),
];

const seen = new Set();
const uniqueRows = rows.filter((row) => {
  if (seen.has(row.key)) return false;
  seen.add(row.key);
  return true;
});

const ownerKeys = [
  /^home\.about\.clearPrices\./,
  /^home\.process\.steps\.verify\./,
  /^home\.process\.pillars\.trustworthy\./,
  /^home\.operators\.planned$/,
  /^home\.operators\.steps\.verify\./,
  /^home\.faq\.items\.(where|cost|payments|verification|business|join|fee)\./,
  /^pages\.operators\.partners\./,
  /^pages\.operators\.earn\.plannedNote$/,
  /^pages\.operators\.who\.note$/,
  /^pages\.operators\.join\.(finalNote|statuses\.note)$/,
  /^pages\.operators\.join\.steps\.(driver|documents|payment|agreement|review)\./,
  /^pages\.operators\.faq\.items\.(free|paid|duration)\.answer$/,
  /^pages\.travel\.pay\./,
  /^pages\.sendGoods\.(bulk|what\.note|process\.steps\.delivered\.body)/,
  /^pages\.businesses\.(account|records\.note)/,
  /^pages\.howItWorks\.process\.operators\.note$/,
  /^pages\.safety\.(review\.lead|statuses\.(lead|note))$/,
  /^pages\.faq\.answers\.(where|cost|payments|verification|business|join|fee)\.answer$/,
  /^pages\.(privacy|terms)\.(document|final)\./,
  /^media\.(howItWorksBg|safetyAndTrustBg)/,
];

const stage3bPattern =
  /^(meta\.pages\.|pages\.(howItWorks|safety|about|faq|contact|privacy|terms)\.|common\.(pauseSlides|playSlides)$|notFound\.)/;

const draftKeys = [/^home\.languages\.(samples|reviewNote)\./];

const corePagePattern = /^pages\.(operators|travel|sendGoods|businesses)\./;

function statusFor(key) {
  if (ownerKeys.some((pattern) => pattern.test(key))) return "Needs owner decision";
  if (draftKeys.some((pattern) => pattern.test(key))) return "Draft translation";
  if (stage3bPattern.test(key)) return "Planned";
  if (/^home\.(about|process|offer|seats|operators|business|app)\./.test(key)) return "Planned";
  if (/^home\.faq\.items\.tracking\./.test(key)) return "Planned";
  if (/^hero\./.test(key)) return "Planned";
  if (corePagePattern.test(key)) return "Planned";
  return "Published";
}

function noteFor(key, status) {
  if (status === "Needs owner decision") {
    if (/^home\.faq\.items\.where\./.test(key)) {
      return "First city and corridor are not confirmed.";
    }
    if (/^home\.faq\.items\.cost\./.test(key)) {
      return "Fares, fees and commission are not final.";
    }
    if (/^home\.faq\.items\.payments\./.test(key)) {
      return "Payment methods, receipts and refunds are not final.";
    }
    if (/^home\.faq\.items\.verification\./.test(key) || /verify\./.test(key)) {
      return "Verification evidence and steps need owner approval.";
    }
    if (/^home\.faq\.items\.business\./.test(key)) {
      return "Invoicing and account management scope need owner approval.";
    }
    if (/^home\.faq\.items\.join\./.test(key) || /^home\.operators\.planned$/.test(key)) {
      return "Commission, payout timing and founding partner benefits need owner approval.";
    }
    if (/^home\.faq\.items\.fee\./.test(key) || /commission|fare|fee/.test(key)) {
      return "Fee and commission model need owner approval.";
    }
    if (/partners|firstHundred/.test(key)) {
      return "Founding Partner benefits and first 100 places need owner approval.";
    }
    if (/^pages\.operators\.faq\.items\.(free|paid|duration)\./.test(key)) {
      return "Pricing, payout timing and verification duration need owner approval.";
    }
    if (/^pages\.travel\.pay\./.test(key)) {
      return "Wallet, rewards and payment options need owner approval.";
    }
    if (/^pages\.sendGoods\.bulk\./.test(key) || /delivered\.body/.test(key)) {
      return "Bulk pricing, payment and timing rules need owner approval.";
    }
    if (/^pages\.businesses\.(account|records)/.test(key)) {
      return "Invoicing, budgets, account management and record retention need owner and legal approval.";
    }
    if (/^media\.(howItWorksBg|safetyAndTrustBg)/.test(key)) {
      return "Owner must confirm the photo description, source, licence and release status.";
    }
    if (/^pages\.howItWorks\.process\.operators\.note$/.test(key)) {
      return "Commission, payout timing and approval rules need owner approval.";
    }
    if (/^pages\.safety\.(review\.|statuses\.)/.test(key)) {
      return "Final verification evidence, labels and rules need owner approval.";
    }
    if (/^pages\.faq\.answers\./.test(key)) {
      return "The answer depends on a decision the owner has not made.";
    }
    if (/^pages\.(privacy|terms)\./.test(key)) {
      return "Draft legal text needs Nigerian lawyer review before launch.";
    }
    return "Owner must confirm before launch.";
  }
  if (status === "Planned") return "Describes a product feature that is not live yet.";
  if (status === "Draft translation") return "Native review is required before launch.";
  return "Visible on the pre-launch site today.";
}

function escapeCell(value) {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

const counts = new Map();
for (const row of uniqueRows) {
  const status = statusFor(row.key);
  counts.set(status, (counts.get(status) ?? 0) + 1);
}

const generatedAt = new Date().toISOString().slice(0, 10);
const lines = [
  "# Claims register",
  "",
  "This register lists every public claim in the hero, home sections, film, the four Stage 3A core pages and the seven Stage 3B content pages. It is generated from `messages/en.json` by `npm run docs:claims-register`.",
  "",
  "`npm run check:claims` and `src/lib/home-claims.test.ts` fail when a registered claim is missing. When copy changes, update the message catalogue, regenerate this file, then run `npm run docs:owner-decisions` and `npm run docs:translation-review`.",
  "",
  "## Status meanings",
  "",
  "- Published: visible on the pre-launch site today, including interface labels and pre-launch facts.",
  "- Planned: a product commitment that is not live yet.",
  "- Needs owner decision: a fee, commission, payout, verification step, launch location, invoice feature or founding partner benefit that the owner has not confirmed.",
  "- Draft translation: the English source is registered, but the Hausa or Arabic copy still needs native review.",
  "",
  "## Owner decision topics",
  "",
  "- Launch city, corridor and sequence.",
  "- Fare, fee, commission and payout model.",
  "- Verification evidence and approval steps.",
  "- Refund, cancellation and dispute rules.",
  "- Founding Partner Programme benefits and duration.",
  "- Business invoicing and account management scope.",
  "- Hero and advert media licence, source URL, contributor and model release.",
  "- Legal review of privacy, terms and marketplace obligations.",
  "- Confirmation of Stage 3B safety evidence, verification labels and FAQ decisions.",
  "- Source, licence, release status and alt text for Stage 3B hero photographs.",
  "",
  "The grouped worksheet with empty decision and date columns is `docs/OWNER_DECISIONS.md`.",
  "",
  "## Summary",
  "",
  ...["Published", "Planned", "Needs owner decision", "Draft translation"].map(
    (status) => `- ${status}: ${counts.get(status) ?? 0}`,
  ),
  "",
  `Generated on ${generatedAt}.`,
  "",
  "| Key | English copy | Status | Note |",
  "| --- | --- | --- | --- |",
  ...uniqueRows.map((row) => {
    const status = statusFor(row.key);
    return `| \`${row.key}\` | ${escapeCell(row.text)} | ${status} | ${noteFor(row.key, status)} |`;
  }),
  "",
];

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, lines.join("\n"), "utf8");

console.log(`Wrote ${uniqueRows.length} claims to ${path.relative(root, outputPath)}.`);
for (const [status, count] of counts) {
  console.log(`  ${status}: ${count}`);
}
