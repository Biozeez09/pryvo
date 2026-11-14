import { describe, expect, it } from "vitest";

import { canonicalPath, languageAlternates, safeJsonLd } from "@/lib/metadata";

describe("metadata helpers", () => {
  it("builds a trailing slash canonical path", () => {
    expect(canonicalPath("en")).toBe("/en/");
    expect(canonicalPath("ar", "travel")).toBe("/ar/travel/");
    expect(canonicalPath("ha", "/send-goods/")).toBe("/ha/send-goods/");
  });

  it("builds alternate language paths for every locale", () => {
    expect(languageAlternates()).toEqual({
      en: "/en/",
      ha: "/ha/",
      ar: "/ar/",
      "x-default": "/en/",
    });
    expect(languageAlternates("terms")).toEqual({
      en: "/en/terms/",
      ha: "/ha/terms/",
      ar: "/ar/terms/",
      "x-default": "/en/terms/",
    });
  });

  it("escapes angle brackets in JSON-LD output", () => {
    const output = safeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(output).not.toContain("</script>");
    expect(output).toContain("\\u003c");
  });
});
