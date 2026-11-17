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

const homeKeys = flatten(messages.home, "home");
const missing = homeKeys.filter((key) => !register.includes(`\`${key}\``));

if (missing.length > 0) {
  fail(
    `missing home claims in docs/CLAIMS_REGISTER.md:\n${missing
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
  "home.operators.planned",
  "home.operators.steps.verify.body",
  "home.about.clearPrices.body",
  "home.process.steps.verify.body",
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
  ["home.operators.planned", "Needs owner decision"],
];

for (const [key, expected] of requiredStatuses) {
  const line = register.split("\n").find((item) => item.includes(`\`${key}\``));
  if (!line || !line.includes(expected)) {
    fail(`${key} must be marked ${expected}.`);
  }
}

console.log(`check:claims passed: ${homeKeys.length} home claims are registered.`);
