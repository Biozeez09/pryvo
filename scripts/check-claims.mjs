import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const messagesPath = path.join(root, "messages", "en.json");
const registerPath = path.join(root, "docs", "CLAIMS_REGISTER.md");

function fail(message) {
  console.error(`check:claims failed: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(messagesPath)) fail("messages/en.json is missing.");
if (!fs.existsSync(registerPath)) {
  fail("docs/CLAIMS_REGISTER.md is missing. Run npm run docs:claims-register.");
}

const messages = JSON.parse(fs.readFileSync(messagesPath, "utf8"));
const register = fs.readFileSync(registerPath, "utf8");

function flatten(value, prefix = "", output = []) {
  for (const [key, item] of Object.entries(value)) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (typeof item === "string") {
      output.push(next);
    } else if (item && typeof item === "object" && !Array.isArray(item)) {
      flatten(item, next, output);
    }
  }
  return output;
}

const corePages = ["operators", "travel", "sendGoods", "businesses"];
const stage3bPages = ["howItWorks", "safety", "about", "faq", "contact", "privacy", "terms"];
const stage3bAlerts = [
  "howItWorksBg1",
  "howItWorksBg2",
  "howItWorksBg3",
  "safetyAndTrustBg1",
  "safetyAndTrustBg2",
  "safetyAndTrustBg3",
];
const stage3bMeta = Object.fromEntries(
  stage3bPages.map((key) => [key, messages.meta.pages[key]]),
);

const checkedKeys = [
  ...flatten(messages.home, "home"),
  ...corePages.flatMap((page) => flatten(messages.pages[page], `pages.${page}`)),
  ...stage3bPages.flatMap((page) => flatten(messages.pages[page], `pages.${page}`)),
  ...flatten(stage3bMeta, "meta.pages"),
  ...flatten(
    {
      pauseSlides: messages.common.pauseSlides,
      playSlides: messages.common.playSlides,
    },
    "common",
  ),
  ...flatten(
    Object.fromEntries(stage3bAlerts.map((key) => [key, messages.media[key]])),
    "media",
  ),
  ...flatten(messages.notFound, "notFound"),
];
const missing = checkedKeys.filter((key) => !register.includes(`\`${key}\``));

if (missing.length > 0) {
  fail(
    `missing claims in docs/CLAIMS_REGISTER.md:\n${missing
      .map((key) => `  ${key}`)
      .join("\n")}\nRun npm run docs:claims-register.`,
  );
}

const ownerDecisionKeys = [
  "home.faq.items.where.answer",
  "home.faq.items.cost.answer",
  "home.faq.items.payments.answer",
  "home.faq.items.verification.answer",
  "home.faq.items.business.answer",
  "home.faq.items.join.answer",
  "home.app.status",
  "home.about.clearPrices.body",
  "home.process.steps.verify.body",
  "home.faq.items.fee.answer",
  "pages.operators.partners.firstHundred",
  "pages.operators.earn.plannedNote",
  "pages.operators.join.finalNote",
  "pages.operators.join.statuses.note",
  "pages.travel.pay.walletBody",
  "pages.sendGoods.bulk.body",
  "pages.businesses.account.note",
  "pages.businesses.records.note",
  "pages.howItWorks.process.operators.note",
  "pages.safety.review.lead",
  "pages.safety.statuses.note",
  "pages.faq.answers.where.answer",
  "pages.faq.answers.cost.answer",
  "pages.faq.answers.payments.answer",
  "pages.faq.answers.verification.answer",
  "pages.faq.answers.business.answer",
  "pages.faq.answers.join.answer",
  "pages.faq.answers.fee.answer",
  "pages.privacy.document.draftNotice",
  "pages.terms.document.draftNotice",
  "media.howItWorksBg1",
  "media.safetyAndTrustBg1",
];

for (const key of ownerDecisionKeys) {
  const line = register.split("\n").find((item) => item.includes(`\`${key}\``));
  if (!line) fail(`${key} is missing from the register.`);
  if (!line.includes("Needs owner decision") && !line.includes("Planned")) {
    fail(`${key} must be marked Planned or Needs owner decision.`);
  }
}

const requiredStatuses = [
  ["home.faq.items.where.answer", "Needs owner decision"],
  ["home.faq.items.cost.answer", "Needs owner decision"],
  ["home.faq.items.verification.answer", "Needs owner decision"],
  ["home.faq.items.business.answer", "Needs owner decision"],
  ["home.business.planned", "Planned"],
  ["home.app.status", "Planned"],
  ["home.faq.items.fee.answer", "Needs owner decision"],
  ["pages.operators.partners.firstHundred", "Needs owner decision"],
  ["pages.operators.earn.plannedNote", "Needs owner decision"],
  ["pages.operators.join.statuses.note", "Needs owner decision"],
  ["pages.travel.pay.walletBody", "Needs owner decision"],
  ["pages.sendGoods.bulk.body", "Needs owner decision"],
  ["pages.businesses.account.note", "Needs owner decision"],
  ["pages.businesses.records.note", "Needs owner decision"],
  ["pages.howItWorks.process.operators.note", "Needs owner decision"],
  ["pages.safety.review.lead", "Needs owner decision"],
  ["pages.faq.answers.where.answer", "Needs owner decision"],
  ["pages.privacy.document.draftNotice", "Needs owner decision"],
  ["pages.terms.document.draftNotice", "Needs owner decision"],
  ["media.howItWorksBg1", "Needs owner decision"],
];

for (const [key, expected] of requiredStatuses) {
  const line = register.split("\n").find((item) => item.includes(`\`${key}\``));
  if (!line || !line.includes(expected)) {
    fail(`${key} must be marked ${expected}.`);
  }
}

console.log(
  `check:claims passed: ${checkedKeys.length} claims are registered across home, four core pages and seven Stage 3B pages.`,
);
