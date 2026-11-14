import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const messagesDir = path.join(root, "messages");
const expectedLocales = ["en", "ha", "ar"];

function flatten(value, prefix = "", result = new Map()) {
  if (value !== null && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix.length > 0 ? `${prefix}.${key}` : key, result);
    }
    return result;
  }

  result.set(prefix, value);
  return result;
}

function fail(message) {
  console.error(`check:i18n ${message}`);
  process.exitCode = 1;
}

const files = fs
  .readdirSync(messagesDir)
  .filter((file) => file.endsWith(".json"))
  .sort();

const foundLocales = files.map((file) => file.replace(/\.json$/, "")).sort();

if (JSON.stringify(foundLocales) !== JSON.stringify([...expectedLocales].sort())) {
  fail(`expected locale files ${expectedLocales.join(", ")}, found ${foundLocales.join(", ")}`);
}

const catalogues = new Map();

for (const locale of expectedLocales) {
  const file = path.join(messagesDir, `${locale}.json`);

  if (!fs.existsSync(file)) {
    fail(`missing messages/${locale}.json`);
    continue;
  }

  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    fail(`invalid JSON in messages/${locale}.json: ${error.message}`);
    continue;
  }

  catalogues.set(locale, flatten(parsed));

  for (const [key, value] of catalogues.get(locale)) {
    if (typeof value !== "string" || value.trim().length === 0) {
      fail(`empty or non string value for ${locale}:${key}`);
    }
  }
}

const reference = catalogues.get("en");
if (reference) {
  for (const locale of expectedLocales) {
    const catalogue = catalogues.get(locale);
    if (!catalogue || locale === "en") {
      continue;
    }

    const missing = [...reference.keys()].filter((key) => !catalogue.has(key)).sort();
    const extra = [...catalogue.keys()].filter((key) => !reference.has(key)).sort();

    for (const key of missing) {
      fail(`missing in ${locale}: ${key}`);
    }

    for (const key of extra) {
      fail(`extra in ${locale}: ${key}`);
    }
  }
}

if (process.exitCode) {
  process.exit(process.exitCode);
}

const total = reference?.size ?? 0;
console.log(`check:i18n passed, ${total} keys in each of ${expectedLocales.length} locales.`);
