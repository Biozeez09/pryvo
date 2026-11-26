import { expect, test, type Locator, type Page } from "@playwright/test";

const colors = {
  white: "rgb(255, 255, 255)",
  navy: "rgb(11, 31, 58)",
  blue: "rgb(37, 99, 235)",
  blueHover: "rgb(29, 78, 216)",
  accent: "rgb(16, 185, 129)",
  accentHover: "rgb(52, 211, 153)",
  lightBlue: "rgb(96, 165, 250)",
};

async function openHome(page: Page, theme: "light" | "dark") {
  await page.addInitScript((nextTheme) => {
    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch {
      // Storage can be blocked. The theme toggle still works.
    }
  }, theme);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/", { waitUntil: "load" });
  await page.waitForFunction(
    (expected) => document.documentElement.classList.contains(expected),
    theme,
  );
  await page.evaluate(() => document.fonts.ready);
}

async function scrollPastHero(page: Page) {
  await page.locator("#about").scrollIntoViewIfNeeded();
  await expect(page.locator(".site-header")).toHaveAttribute("data-scrolled", "true");
  await expect(page.locator(".site-header")).toHaveAttribute("data-over-hero", "false");
}

function travelLink(page: Page) {
  return page.locator('header nav a[href*="/travel"]').first();
}

function normalizeColor(value: string) {
  const srgb = value.match(/^color\(srgb ([^)]+)\)$/);

  if (srgb) {
    const [channels = "0 0 0", alpha = "1"] = srgb[1]?.split("/") ?? [];
    const [r = 0, g = 0, b = 0] = channels
      .trim()
      .split(/\s+/)
      .map((channel) => Math.round(Number(channel) * 255));
    return `rgba(${r}, ${g}, ${b}, ${Number(alpha.trim())})`;
  }

  const rgb = value.match(/^rgba?\(([^)]+)\)$/);

  if (rgb) {
    const [r = "0", g = "0", b = "0", alpha = "1"] = (rgb[1] ?? "")
      .split(",")
      .map((part) => part.trim());
    return `rgba(${r}, ${g}, ${b}, ${Number(alpha)})`;
  }

  return value;
}

async function expectColor(locator: Locator, expected: string) {
  await expect
    .poll(() => locator.evaluate((element) => getComputedStyle(element).color).then(normalizeColor))
    .toBe(normalizeColor(expected));
}

async function expectCss(locator: Locator, property: string, expected: string) {
  await expect
    .poll(() =>
      locator
        .evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)
        .then(normalizeColor),
    )
    .toBe(normalizeColor(expected));
}

async function expectHoverColor(locator: Locator, expected: string) {
  const defaults = await locator.evaluate((element) => getComputedStyle(element).color);
  expect(defaults).not.toBe(expected);
  await locator.hover();
  await expectColor(locator, expected);
}

test.describe("header hover states", () => {
  test.skip(({ isMobile }) => Boolean(isMobile), "Pointer hover runs on the desktop project.");

  test("over hero: white link turns emerald with a solid underline", async ({ page }) => {
    await openHome(page, "light");
    await expect(page.locator(".site-header")).toHaveAttribute("data-over-hero", "true");

    const link = travelLink(page);
    await expect(link).toBeVisible();
    await expectColor(link, colors.white);
    await expect
      .poll(() => link.evaluate((element) => getComputedStyle(element, "::after").opacity))
      .toBe("0");

    await link.hover();
    await expectColor(link, colors.accent);
    await expect
      .poll(() => link.evaluate((element) => getComputedStyle(element, "::after").opacity))
      .toBe("1");
    await expect
      .poll(() => link.evaluate((element) => getComputedStyle(element, "::after").transform))
      .toBe("matrix(1, 0, 0, 1, 0, 0)");
    await expect
      .poll(() => link.evaluate((element) => getComputedStyle(element, "::after").borderTopWidth))
      .toBe("0px");
  });

  test("scrolled light: navy link turns blue", async ({ page }) => {
    await openHome(page, "light");
    await scrollPastHero(page);

    const link = travelLink(page);
    await expectColor(link, colors.navy);
    await expectHoverColor(link, colors.blue);
  });

  test("scrolled dark: white link turns light blue", async ({ page }) => {
    await openHome(page, "dark");
    await scrollPastHero(page);

    const link = travelLink(page);
    await expectColor(link, colors.white);
    await expectHoverColor(link, colors.lightBlue);
  });

  test("dark over hero keeps the emerald hover state", async ({ page }) => {
    await openHome(page, "dark");
    await expect(page.locator(".site-header")).toHaveAttribute("data-over-hero", "true");

    const link = travelLink(page);
    await expectColor(link, colors.white);
    await expectHoverColor(link, colors.accent);
  });

  test("current page keeps the hover color and solid underline", async ({ page }) => {
    await openHome(page, "light");
    await page.goto("/en/travel/", { waitUntil: "load" });

    const link = page.locator('header nav a[href*="/travel"]').first();
    await expect(link).toHaveAttribute("aria-current", "page");
    await expectColor(link, colors.blue);
    await expect
      .poll(() => link.evaluate((element) => getComputedStyle(element, "::after").opacity))
      .toBe("1");
    await expect
      .poll(() => link.evaluate((element) => getComputedStyle(element, "::after").borderTopWidth))
      .toBe("0px");
  });
});

test.describe("button variant states", () => {
  test.skip(({ isMobile }) => Boolean(isMobile), "Pointer hover runs on the desktop project.");

  test("every variant has a visible default and hover state", async ({ page }) => {
    await openHome(page, "light");

    await page.evaluate(() => {
      const host = document.createElement("div");
      host.id = "button-fixture";
      host.style.cssText =
        "position:fixed;inset-inline:0;top:0;z-index:10000;display:flex;flex-wrap:wrap;gap:12px;padding:16px;background:var(--pryvo-bg)";
      host.innerHTML = `
        <button type="button" class="btn btn-primary" data-variant="primary">Primary</button>
        <button type="button" class="btn btn-accent" data-variant="accent">Accent</button>
        <button type="button" class="btn btn-outline" data-variant="outline">Outline</button>
        <button type="button" class="btn btn-text" data-variant="text">Text</button>
        <button type="button" class="btn btn-inverse" data-variant="inverse">Inverse</button>
        <button type="button" class="btn btn-inverse-outline" data-variant="inverse-outline">Inverse outline</button>
      `;
      host.querySelectorAll("button").forEach((button) => {
        button.style.padding = "10px 16px";
      });
      document.body.append(host);
    });

    const fixture = page.locator("#button-fixture");
    const primary = fixture.locator('[data-variant="primary"]');
    const accent = fixture.locator('[data-variant="accent"]');
    const outline = fixture.locator('[data-variant="outline"]');
    const text = fixture.locator('[data-variant="text"]');
    const inverse = fixture.locator('[data-variant="inverse"]');
    const inverseOutline = fixture.locator('[data-variant="inverse-outline"]');

    await expect
      .poll(() => primary.evaluate((element) => getComputedStyle(element).backgroundColor))
      .toBe(colors.blue);
    await primary.hover();
    await expectCss(primary, "background-color", colors.blueHover);

    await expectCss(accent, "background-color", colors.accent);
    await accent.hover();
    await expectCss(accent, "background-color", colors.accentHover);

    await expectColor(outline, colors.navy);
    await outline.hover();
    await expectColor(outline, colors.blueHover);
    await expectCss(outline, "background-color", "rgba(37, 99, 235, 0.08)");

    await expectColor(text, colors.blue);
    await expect
      .poll(() => text.evaluate((element) => getComputedStyle(element).textDecorationLine))
      .toBe("none");
    await text.hover();
    await expect
      .poll(() => text.evaluate((element) => getComputedStyle(element).textDecorationLine))
      .toBe("underline");

    await expectCss(inverse, "background-color", colors.white);
    await expectColor(inverse, colors.navy);
    const inverseDefault = await inverse
      .evaluate((element) => getComputedStyle(element).backgroundColor)
      .then(normalizeColor);
    await inverse.hover();
    await expect
      .poll(() =>
        inverse
          .evaluate((element) => getComputedStyle(element).backgroundColor)
          .then(normalizeColor),
      )
      .not.toBe(inverseDefault);

    await expectColor(inverseOutline, colors.white);
    await expectCss(inverseOutline, "border-top-color", "rgba(255, 255, 255, 0.68)");
    await inverseOutline.hover();
    await expectCss(inverseOutline, "border-top-color", colors.accent);
    await expectCss(inverseOutline, "background-color", "rgba(255, 255, 255, 0.1)");
  });
});

test.describe("FAQ disclosure", () => {
  test("mouse opens and closes each answer", async ({ page }) => {
    await openHome(page, "light");

    const faq = page.locator("#faq");
    await faq.scrollIntoViewIfNeeded();

    const first = faq.getByRole("button", { name: "What is Pryvo?" });
    const second = faq.getByRole("button", { name: "Is Pryvo live yet?" });
    const firstPanelId = await first.getAttribute("aria-controls");

    expect(firstPanelId).toBeTruthy();
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(`#${firstPanelId}`)).toHaveAttribute("aria-hidden", "true");

    await first.click();
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(`#${firstPanelId}`)).toHaveAttribute("aria-hidden", "false");
    await expect(page.locator(`#${firstPanelId}`)).toContainText("trusted digital bridge");

    await first.click();
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(`#${firstPanelId}`)).toHaveAttribute("aria-hidden", "true");

    await second.click();
    await expect(second).toHaveAttribute("aria-expanded", "true");
    await expect(first).toHaveAttribute("aria-expanded", "false");
  });

  test("keyboard focus, Enter, Space and arrow keys work", async ({ page }) => {
    await openHome(page, "light");

    const faq = page.locator("#faq");
    await faq.scrollIntoViewIfNeeded();

    const questions = faq.getByRole("button");
    const first = questions.first();
    const second = questions.nth(1);
    const last = questions.last();

    await first.focus();
    await expect(first).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("ArrowDown");
    await expect(second).toBeFocused();
    await page.keyboard.press("Space");
    await expect(second).toHaveAttribute("aria-expanded", "true");

    await page.keyboard.press("End");
    await expect(last).toBeFocused();
    await page.keyboard.press("Home");
    await expect(first).toBeFocused();
  });

  test("hover and focus make the question surface visible", async ({ page }) => {
    await openHome(page, "light");

    const first = page.locator("#faq").getByRole("button").first();
    await first.scrollIntoViewIfNeeded();

    const defaultBackground = await first.evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    );

    await first.hover();
    await expect
      .poll(() => first.evaluate((element) => getComputedStyle(element).backgroundColor))
      .not.toBe(defaultBackground);

    await page.mouse.move(0, 0);
    await first.focus();
    await expect
      .poll(() => first.evaluate((element) => getComputedStyle(element).backgroundColor))
      .not.toBe(defaultBackground);
  });
});

test.describe("Stage 3B accessible tabs", () => {
  async function openTabs(page: Page, path: string) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
  }

  test("how it works switches with mouse and arrow keys", async ({ page }) => {
    await openTabs(page, "/en/how-it-works/");

    const tablist = page.getByRole("tablist");
    await expect(tablist).toBeVisible();
    const tabs = page.getByRole("tab");
    await expect(tabs).toHaveCount(2);
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");

    const panels = page.locator('[role="tabpanel"]');
    await expect(panels).toHaveCount(2);
    expect(
      await panels.evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).hidden)),
    ).toEqual([false, true]);

    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    expect(
      await panels.evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).hidden)),
    ).toEqual([true, false]);

    await tabs.nth(1).focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    await expect(tabs.first()).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(1)).toBeFocused();
    await page.keyboard.press("Home");
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("End");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  });

  test("safety keeps three stages and all panels in the HTML", async ({ page }) => {
    await openTabs(page, "/en/safety/");

    const tabs = page.getByRole("tab");
    const panels = page.locator('[role="tabpanel"]');
    await expect(tabs).toHaveCount(3);
    await expect(panels).toHaveCount(3);

    for (const index of [0, 1, 2]) {
      await tabs.nth(index).click();
      const hidden = await panels.evaluateAll((nodes) =>
        nodes.map((node) => (node as HTMLElement).hidden),
      );
      expect(hidden[index]).toBe(false);
      expect(hidden.filter((item) => !item)).toHaveLength(1);
    }

    await tabs.nth(2).focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  });
});

test.describe("Stage 3B FAQ disclosures", () => {
  test("answers stay in HTML and open with keyboard", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en/faq/", { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);

    const first = page.locator("#faq-general button").first();
    const panelId = await first.getAttribute("aria-controls");
    expect(panelId).toBeTruthy();

    await expect(first).toHaveAttribute("aria-expanded", "false");
    const panel = page.locator(`#${panelId}`);
    await expect(panel).toBeAttached();
    expect(await panel.evaluate((node) => (node as HTMLElement).hidden)).toBe(true);

    await first.click();
    await expect(first).toHaveAttribute("aria-expanded", "true");
    expect(await panel.evaluate((node) => (node as HTMLElement).hidden)).toBe(false);
    await expect(panel).toContainText("trusted digital bridge");

    await first.focus();
    await page.keyboard.press("Enter");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("Space");
    await expect(first).toHaveAttribute("aria-expanded", "true");
  });
});
