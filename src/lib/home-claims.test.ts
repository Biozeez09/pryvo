import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const root = process.cwd();
const messages = JSON.parse(readFileSync(path.join(root, "messages", "en.json"), "utf8")) as {
  home: Record<string, unknown>;
  pages: Record<string, Record<string, unknown>>;
};
const register = readFileSync(path.join(root, "docs", "CLAIMS_REGISTER.md"), "utf8");

const corePages = ["operators", "travel", "sendGoods", "businesses"];

function flatten(value: Record<string, unknown>, prefix = "", output: string[] = []) {
  for (const [key, item] of Object.entries(value)) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (typeof item === "string") {
      output.push(next);
    } else if (item && typeof item === "object" && !Array.isArray(item)) {
      flatten(item as Record<string, unknown>, next, output);
    }
  }
  return output;
}

function rowFor(key: string): string | undefined {
  return register.split("\n").find((line) => line.includes(`\`${key}\``));
}

describe("public claims register", () => {
  it("registers every public home claim", () => {
    const missing = flatten(messages.home, "home").filter((key) => !register.includes(`\`${key}\``));

    expect(missing).toEqual([]);
  });

  it("registers every claim on the four core pages", () => {
    const missing = corePages
      .flatMap((page) => flatten(messages.pages[page] ?? {}, `pages.${page}`))
      .filter((key) => !register.includes(`\`${key}\``));

    expect(missing).toEqual([]);
  });

  it("keeps unconfirmed money and verification claims out of the confirmed state", () => {
    const required = [
      "home.faq.items.where.answer",
      "home.faq.items.cost.answer",
      "home.faq.items.payments.answer",
      "home.faq.items.verification.answer",
      "home.faq.items.business.answer",
      "home.faq.items.join.answer",
      "home.faq.items.fee.answer",
      "home.operators.planned",
      "home.operators.steps.verify.body",
      "pages.operators.partners.firstHundred",
      "pages.operators.earn.plannedNote",
      "pages.operators.join.finalNote",
      "pages.operators.join.statuses.note",
      "pages.travel.pay.walletBody",
      "pages.sendGoods.bulk.body",
      "pages.businesses.account.note",
      "pages.businesses.records.note",
    ];

    for (const key of required) {
      const row = rowFor(key);

      expect(row, `${key} must be in the claims register`).toBeDefined();
      expect(
        row?.includes("Needs owner decision") || row?.includes("Planned"),
        `${key} must be Planned or Needs owner decision`,
      ).toBe(true);
    }
  });
});
