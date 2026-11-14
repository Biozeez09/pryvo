import { describe, expect, it } from "vitest";

import { cn } from "@/lib/cn";

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("base", false, undefined, "active")).toBe("base active");
  });

  it("returns an empty string when no class names are provided", () => {
    expect(cn(null, undefined, false)).toBe("");
  });
});
