import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const root = process.cwd();
const messages = JSON.parse(readFileSync(path.join(root, "messages", "en.json"), "utf8")) as {
  home: Record<string, unknown>;
};
const register = readFileSync(path.join(root, "docs", "CLAIMS_REGISTER.md"), "utf8");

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

describe("home claims register", () => {
  it("registers every public home claim", () => {
    const homeKeys = flatten(messages.home, "home");
    const missing = homeKeys.filter((key) => !register.includes(`\`${key}\``));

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
      "home.operators.planned",
      "home.operators.steps.verify.body",
    ];

    for (const key of required) {
      const row = register
        .split("\n")
        .find((line) => line.includes(`\`${key}\``));

      expect(row, `${key} must be in the claims register`).toBeDefined();
      expect(
        row?.includes("Needs owner decision") || row?.includes("Planned"),
        `${key} must be Planned or Needs owner decision`,
      ).toBe(true);
    }
  });
});
