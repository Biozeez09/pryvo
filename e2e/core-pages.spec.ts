import { expect, test, type Page } from "@playwright/test";

test.setTimeout(120_000);

const locales = ["en", "ha", "ar"] as const;
const corePages = ["operators", "travel", "send-goods", "businesses"] as const;
const stage3bPages = [
  "how-it-works",
  "safety",
  "about",
  "faq",
  "contact",
  "privacy",
  "terms",
] as const;

async function openPage(page: Page, locale: string, corePage: string) {
  await page.goto(`/${locale}/${corePage}/`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
}

test("each core page has one h1, a unique title and a unique description", async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const locale of locales) {
    for (const corePage of corePages) {
      await openPage(page, locale, corePage);

      await expect(page.locator("h1")).toHaveCount(1);
      const title = (await page.title()).trim();
      const description = await page
        .locator('meta[name="description"]')
        .first()
        .getAttribute("content");

      expect(title.length, `${locale}/${corePage} needs a title`).toBeGreaterThan(0);
      expect(description?.length ?? 0, `${locale}/${corePage} needs a description`).toBeGreaterThan(
        0,
      );
      titles.add(`${locale}:${title}`);
      descriptions.add(`${locale}:${description}`);
    }
  }

  expect(titles.size).toBe(locales.length * corePages.length);
  expect(descriptions.size).toBe(locales.length * corePages.length);
});

test("breadcrumb links return to the home page in every locale", async ({ page }) => {
  for (const locale of locales) {
    await openPage(page, locale, "operators");

    const breadcrumb = page
      .locator("nav")
      .filter({ has: page.locator("ol") })
      .first();
    await expect(breadcrumb).toBeVisible();
    const home = breadcrumb.getByRole("link").first();
    await expect(home).toHaveAttribute("href", `/${locale}/`);
    await Promise.all([page.waitForURL(new RegExp(`/${locale}/$`)), home.click()]);
  }
});

test("in page anchors and internal links resolve without 404s", async ({ page, request }) => {
  test.setTimeout(240_000);
  const checked = new Set<string>();

  for (const locale of locales) {
    for (const corePage of corePages) {
      await openPage(page, locale, corePage);

      const anchors = await page
        .locator('a[href^="#"]')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
      for (const anchor of anchors) {
        if (anchor.length < 2) continue;
        const id = anchor.slice(1);
        await expect(
          page.locator(`[id="${id}"]`),
          `${locale}/${corePage} anchor ${anchor} must exist`,
        ).toHaveCount(1);
      }

      const links = await page
        .locator('a[href^="/"]')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
      for (const link of links) {
        const clean = link.split("#")[0] || "/";
        if (checked.has(clean)) continue;
        checked.add(clean);
        const response = await request.get(clean);
        expect(response.status(), `${clean} must not 404`).toBe(200);
      }
    }
  }
});

test("operator FAQ opens with mouse and keyboard", async ({ page }) => {
  await openPage(page, "en", "operators");

  const button = page.getByRole("button", { name: "Is it free to join?" });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "false");

  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Space");
  await expect(button).toHaveAttribute("aria-expanded", "false");
});

test("prelaunch build emits noindex and blocks indexing in robots and sitemap", async ({
  page,
  request,
}) => {
  for (const locale of locales) {
    for (const corePage of corePages) {
      await openPage(page, locale, corePage);
      const robots = await page.locator('meta[name="robots"]').first().getAttribute("content");
      expect(robots, `${locale}/${corePage} must be noindex`).toContain("noindex");
    }
  }

  const robotsTxt = await (await request.get("/robots.txt")).text();
  expect(robotsTxt).toContain("Disallow: /");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.trim()).not.toContain("<url>");
});

test("Travel hero animates and honors reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openPage(page, "en", "travel");

  const slides = page.locator(".travel-hero-slide");
  await expect(slides, "Travel hero has three slides").toHaveCount(3);
  await expect(page.locator("#confidence img"), "Confidence photo renders").toHaveCount(1);
  await expect(page.locator("#empty-seats img"), "Cheaper seats photo renders").toHaveCount(1);

  const animationNames = await slides.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).animationName),
  );
  expect(animationNames).toEqual(["travel-slide-one", "travel-slide-two", "travel-slide-three"]);

  const overlay = await page
    .locator(".travel-hero-overlay")
    .evaluate((node) => getComputedStyle(node).backgroundImage);
  expect(overlay).toContain("rgba(11, 31, 58, 0.88)");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload({ waitUntil: "load" });

  const reduced = await slides.evaluateAll((nodes) =>
    nodes.map((node) => ({
      animationName: getComputedStyle(node).animationName,
      opacity: getComputedStyle(node).opacity,
    })),
  );
  expect(reduced.map((item) => item.animationName)).toEqual(["none", "none", "none"]);
  expect(reduced[0]?.opacity).toBe("1");
  expect(reduced[1]?.opacity).toBe("0");
  expect(reduced[2]?.opacity).toBe("0");
});

test("Send Goods hero animates and stays local to the page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openPage(page, "en", "send-goods");

  const slides = page.locator(".send-goods-hero-slide");
  await expect(slides, "Send Goods hero has three slides").toHaveCount(3);
  await expect(page.locator("#spare-space img"), "Route photo renders").toHaveCount(1);
  await expect(page.locator("#delivery-steps .tile-card"), "Four flow stages render").toHaveCount(
    4,
  );

  const animationNames = await slides.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).animationName),
  );
  expect(animationNames).toEqual([
    "send-goods-slide-one",
    "send-goods-slide-two",
    "send-goods-slide-three",
  ]);

  const overlay = await page
    .locator(".send-goods-hero-overlay")
    .evaluate((node) => getComputedStyle(node).backgroundImage);
  expect(overlay).toContain("rgba(11, 31, 58, 0.88)");

  for (const corePage of ["operators", "businesses"] as const) {
    await openPage(page, "en", corePage);
    await expect(
      page.locator(".send-goods-hero-slide"),
      `${corePage} has no Send Goods slides`,
    ).toHaveCount(0);
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page, "en", "send-goods");

  const reduced = await slides.evaluateAll((nodes) =>
    nodes.map((node) => ({
      animationName: getComputedStyle(node).animationName,
      opacity: getComputedStyle(node).opacity,
    })),
  );
  expect(reduced.map((item) => item.animationName)).toEqual(["none", "none", "none"]);
  expect(reduced[0]?.opacity).toBe("1");
  expect(reduced[1]?.opacity).toBe("0");
  expect(reduced[2]?.opacity).toBe("0");
});

test("Operators hero animates with supplied backgrounds", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openPage(page, "en", "operators");

  const slides = page.locator(".operators-hero-slide");
  await expect(slides, "Operators hero has three slides").toHaveCount(3);

  const animationNames = await slides.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).animationName),
  );
  expect(animationNames).toEqual([
    "send-goods-slide-one",
    "send-goods-slide-two",
    "send-goods-slide-three",
  ]);

  const overlay = await page
    .locator(".operators-hero-overlay")
    .evaluate((node) => getComputedStyle(node).backgroundImage);
  expect(overlay).toContain("rgba(11, 31, 58, 0.88)");

  await openPage(page, "en", "businesses");
  await expect(
    page.locator(".operators-hero-slide"),
    "Businesses has no Operators slides",
  ).toHaveCount(0);
});

test("Businesses hero animates with supplied backgrounds", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await openPage(page, "en", "businesses");

  const slides = page.locator(".businesses-hero-slide");
  await expect(slides, "Businesses hero has two slides").toHaveCount(2);

  const animationNames = await slides.evaluateAll((nodes) =>
    nodes.map((node) => getComputedStyle(node).animationName),
  );
  expect(animationNames).toEqual(["businesses-slide-one", "businesses-slide-two"]);

  const overlay = await page
    .locator(".businesses-hero-overlay")
    .evaluate((node) => getComputedStyle(node).backgroundImage);
  expect(overlay).toContain("rgba(11, 31, 58, 0.88)");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await openPage(page, "en", "businesses");

  const reduced = await slides.evaluateAll((nodes) =>
    nodes.map((node) => ({
      animationName: getComputedStyle(node).animationName,
      opacity: getComputedStyle(node).opacity,
    })),
  );
  expect(reduced.map((item) => item.animationName)).toEqual(["none", "none"]);
  expect(reduced[0]?.opacity).toBe("1");
  expect(reduced[1]?.opacity).toBe("0");

  await openPage(page, "en", "travel");
  await expect(
    page.locator(".businesses-hero-slide"),
    "Travel has no Businesses slides",
  ).toHaveCount(0);
});

test("Stage 3B pages have one h1 and unique localized metadata", async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const locale of locales) {
    for (const contentPage of stage3bPages) {
      await openPage(page, locale, contentPage);
      await expect(page.locator("h1"), `${locale}/${contentPage} h1 count`).toHaveCount(1);
      await expect(
        page.locator("main#main-content > section"),
        `${locale}/${contentPage} must have hero plus two sections`,
      ).toHaveCount(3);

      const sectionHeadings = await page
        .locator("main#main-content > section")
        .evaluateAll((nodes) =>
          nodes.map((node) => node.querySelectorAll("h2").length),
        );
      expect(sectionHeadings[0], `${locale}/${contentPage} hero has no h2`).toBe(0);
      expect(sectionHeadings[1], `${locale}/${contentPage} showcase needs one h2`).toBe(1);
      expect(sectionHeadings[2], `${locale}/${contentPage} action needs one h2`).toBe(1);

      const title = (await page.title()).trim();
      const description = await page
        .locator('meta[name="description"]')
        .first()
        .getAttribute("content");
      expect(title.length, `${locale}/${contentPage} needs a title`).toBeGreaterThan(0);
      expect(description?.length ?? 0, `${locale}/${contentPage} needs a description`).toBeGreaterThan(
        0,
      );
      titles.add(`${locale}:${title}`);
      descriptions.add(`${locale}:${description}`);
    }
  }

  expect(titles.size).toBe(locales.length * stage3bPages.length);
  expect(descriptions.size).toBe(locales.length * stage3bPages.length);
});

test("Stage 3B pages have a breadcrumb and resolve every internal link", async ({
  page,
  request,
}) => {
  test.setTimeout(240_000);
  const checked = new Set<string>();

  for (const locale of locales) {
    for (const contentPage of stage3bPages) {
      await openPage(page, locale, contentPage);

      const breadcrumb = page.locator("nav[aria-label]").filter({ has: page.locator("ol") }).first();
      await expect(breadcrumb).toBeVisible();
      await expect(breadcrumb.locator("a").first()).toHaveAttribute("href", `/${locale}/`);

      const anchors = await page
        .locator('a[href^="#"]')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
      for (const anchor of anchors) {
        if (anchor.length < 2) continue;
        await expect(
          page.locator(`[id="${anchor.slice(1)}"]`),
          `${locale}/${contentPage} anchor ${anchor} must exist`,
        ).toHaveCount(1);
      }

      const links = await page
        .locator('a[href^="/"]')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
      for (const link of links) {
        const clean = link.split("#")[0] || "/";
        if (checked.has(clean)) continue;
        checked.add(clean);
        const response = await request.get(clean);
        expect(response.status(), `${clean} must not 404`).toBe(200);
      }
    }
  }
});

test("Stage 3B pages emit noindex while indexing is disabled", async ({ page }) => {
  for (const locale of locales) {
    for (const contentPage of stage3bPages) {
      await openPage(page, locale, contentPage);
      const robots = await page.locator('meta[name="robots"]').first().getAttribute("content");
      expect(robots, `${locale}/${contentPage} must be noindex`).toContain("noindex");
    }
  }
});

test("Stage 3B pages fit 360px in three locales with one line buttons", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });

  for (const locale of locales) {
    for (const contentPage of stage3bPages) {
      await openPage(page, locale, contentPage);
      const result = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        unwrapped: Array.from(document.querySelectorAll(".btn"))
          .filter((element) => {
            const style = window.getComputedStyle(element);
            return style.display !== "none" && style.whiteSpace !== "nowrap";
          })
          .map((element) => element.textContent?.trim() ?? ""),
      }));

      expect(result.overflow, `${locale}/${contentPage} must not overflow horizontally`).toBeLessThanOrEqual(
        1,
      );
      expect(result.unwrapped, `${locale}/${contentPage} buttons stay on one line`).toEqual([]);
    }
  }
});

test("404 page is translated and offers four recovery links", async ({ page }) => {
  for (const locale of locales) {
    await page.goto(`/${locale}/404/`, { waitUntil: "load" });
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("section")).toHaveCount(1);

    const links = page.locator("main nav[aria-label] a");
    await expect(links).toHaveCount(4);
    await expect(links.nth(0)).toHaveAttribute("href", `/${locale}/`);
    await expect(links.nth(1)).toHaveAttribute("href", `/${locale}/travel/`);
    await expect(links.nth(2)).toHaveAttribute("href", `/${locale}/operators/`);
    await expect(links.nth(3)).toHaveAttribute("href", `/${locale}/contact/`);
  }
});
