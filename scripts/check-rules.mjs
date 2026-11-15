import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const agentsPath = path.join(root, "AGENTS.md");
const lockedPath = path.join(root, "docs", "LOCKED_RULES.md");

function fail(message) {
  console.error(`check:rules ${message}`);
  process.exit(1);
}

if (!fs.existsSync(agentsPath)) {
  fail("AGENTS.md is missing.");
}

if (!fs.existsSync(lockedPath)) {
  fail("docs/LOCKED_RULES.md is missing.");
}

const agents = fs.readFileSync(agentsPath, "utf8").replace(/\s+/g, " ").trim();
const locked = fs.readFileSync(lockedPath, "utf8").replace(/\s+/g, " ").trim();

const securityRules = [
  "Enable RLS (Row Level Security) on every Postgres table holding user data, in addition to Laravel policies.",
  "Tighten CORS: allow only the exact Pryvo web origins. No wildcard.",
  "Use parameterized SQL queries only. No string-built queries.",
  "Verify email addresses before an account becomes active.",
  "Keep tokens out of localStorage and sessionStorage. Use httpOnly, Secure, SameSite cookies.",
  "Hide .env files from Git. Commit only .env.example.",
  "Validate all form inputs on the client and on the server. The server is the authority.",
  "Protect admin routes with authentication and a role check, enforced on the server.",
  "Disable debugging in production (APP_DEBUG=false, no stack traces shown to users).",
  "Keep API secrets on the server only. Never in frontend code or public env variables.",
  "Run the claude-code-security-review check on every pull request.",
  "Rate limit requests, with stricter limits on login, OTP and upload endpoints.",
  "Validate file uploads: check type by content, enforce size limits, use private storage and random filenames.",
  "Keep sensitive data (NIN, passwords, tokens, documents) out of logs.",
  "Hash passwords securely (Argon2id or bcrypt through Laravel Hash).",
  "Verify webhook signatures (payments, KYC) before processing any webhook.",
  "Enforce permissions on the server for every action. Hiding a button is never security.",
  "Block cross-site scripting: escape output, sanitize any raw HTML, set a Content Security Policy.",
  "Keep dependencies updated and run npm audit and composer audit.",
];

const designRules = [
  "No em dashes or en dashes anywhere (UI copy, content, comments, commit messages).",
  "No badge or label on the hero section.",
  "Restrained color: a neutral base with one primary accent. Extra colors only where they carry meaning, such as status.",
  "Unique, modern, attractive, clear and easy to navigate for every user, including first-time and low-literacy users: plain language, strong hierarchy, large tap targets, WCAG AA contrast, fast on low-end phones and slow networks.",
  "Use the supplied reference images and links for direction. Do not copy them.",
];

const processRules = [
  "Frontend first, against mock data that follows the API contract. One stage at a time.",
  "Finish by listing files changed, how to run and test them, and any rule that could not be fully applied at this stage.",
];

const missing = [];
const normalizedAgents = agents.replace(/\s+/g, " ");

for (const [group, rules] of [
  ["security", securityRules],
  ["design", designRules],
  ["process", processRules],
]) {
  for (const rule of rules) {
    if (!normalizedAgents.includes(rule.replace(/\s+/g, " "))) {
      missing.push(`${group}: ${rule}`);
    }
  }
}

if (securityRules.length !== 19) {
  fail(`expected 19 security rules, found ${securityRules.length}.`);
}

if (!locked.includes(securityRules[18])) {
  fail("docs/LOCKED_RULES.md does not contain all 19 security rules.");
}

if (!locked.includes(designRules[4])) {
  fail("docs/LOCKED_RULES.md does not contain all design rules.");
}

if (missing.length > 0) {
  for (const rule of missing) {
    console.error(`check:rules AGENTS.md is missing ${rule}`);
  }
  fail(`AGENTS.md is missing ${missing.length} locked rule(s).`);
}

console.log(
  `check:rules passed. AGENTS.md contains ${securityRules.length} security rules and ${designRules.length + processRules.length} design and process rules.`,
);
