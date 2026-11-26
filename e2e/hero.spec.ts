import { expect, test } from "@playwright/test";

const heroState = "[data-hero-state]";

test("hero video exists, is not paused and time advances", async ({ page }) => {
  await page.goto("/en/", { waitUntil: "load" });

  const video = page.locator("video").first();
  await expect(video).toHaveCount(1);

  await expect(page.locator(heroState)).toHaveAttribute("data-hero-state", "playing", {
    timeout: 10_000,
  });

  await expect
    .poll(() => video.evaluate((element) => (element as HTMLVideoElement).paused), {
      timeout: 6_000,
    })
    .toBe(false);

  await video.evaluate((element) => {
    (element as HTMLVideoElement).currentTime = 0;
  });
  await expect
    .poll(() => video.evaluate((element) => (element as HTMLVideoElement).currentTime), {
      timeout: 6_000,
    })
    .toBeGreaterThan(0.5);

  const currentSource = await video.evaluate((element) => (element as HTMLVideoElement).currentSrc);
  expect(currentSource).toContain(".webm");

  for (const file of ["/videos/hero-desktop.webm", "/videos/hero-desktop.mp4"]) {
    const response = await page.request.get(file);
    expect(response.status(), `${file} status`).toBe(200);
    const contentType = response.headers()["content-type"] ?? "";
    expect(contentType, `${file} content type`).toContain(
      file.endsWith(".webm") ? "video/webm" : "video/mp4",
    );
  }
});

test("3g keeps the hero video and uses the tablet tier", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      get: () => ({
        saveData: false,
        effectiveType: "3g",
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
    });
  });

  await page.goto("/en/", { waitUntil: "load" });

  const video = page.locator("video").first();
  await expect(video).toHaveCount(1);
  await expect(page.locator(heroState)).toHaveAttribute("data-hero-tier", "tablet");
  await expect(page.locator(heroState)).toHaveAttribute("data-hero-state", "playing", {
    timeout: 10_000,
  });
  await expect.poll(() => video.evaluate((element) => (element as HTMLVideoElement).paused)).toBe(false);

  const currentSource = await video.evaluate((element) => (element as HTMLVideoElement).currentSrc);
  expect(currentSource).toContain("hero-tablet.webm");
});

test("reduced motion keeps the poster and shows a play button", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/", { waitUntil: "load" });

  await expect(page.locator(heroState)).toHaveAttribute("data-hero-state", "poster-reduced-motion");
  await expect
    .poll(() => page.locator("video").first().evaluate((element) => (element as HTMLVideoElement).paused))
    .toBe(true);

  const playButton = page.getByRole("button", { name: "Play background video" });
  await expect(playButton).toBeVisible();
});

const pageHero = (id: string) => `[data-page-hero="${id}"]`;

test("Stage 3B hero slides load, pause and resume", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en/how-it-works/", { waitUntil: "load" });

  const hero = page.locator(pageHero("how-it-works"));
  const slides = hero.locator("img");
  await expect.poll(() => slides.count()).toBe(3);
  await expect(hero).toHaveAttribute("data-hero-slides", "3");
  await expect(hero).toHaveAttribute("data-hero-static", "false");

  const first = slides.first();
  await expect(first).toHaveAttribute("alt", "");
  await expect(first).toHaveAttribute("aria-hidden", "true");
  await expect(first).toHaveAttribute("loading", "eager");
  await expect(first).toHaveAttribute("fetchpriority", "high");
  await expect(first).toHaveAttribute("width", /\d+/);
  await expect(first).toHaveAttribute("height", /\d+/);
  await expect(first).toHaveAttribute("srcset", /960w/);

  const toggle = page.getByRole("button", { name: "Pause background slides" });
  await expect(toggle).toBeVisible();
  await expect(hero).toHaveAttribute("data-hero-paused", "false");
  await toggle.click();
  await expect(hero).toHaveAttribute("data-hero-paused", "true");
  await expect(
    page.getByRole("button", { name: "Play background slides" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Play background slides" }).click();
  await expect(hero).toHaveAttribute("data-hero-paused", "false");

  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(hero).toHaveAttribute("data-hero-paused", "true");
});

test("reduced motion and 2g keep only the first Stage 3B slide", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/safety/", { waitUntil: "load" });

  const hero = page.locator(pageHero("safety"));
  await expect(hero.locator("img")).toHaveCount(1);
  await expect(hero).toHaveAttribute("data-hero-static", "true");
  await expect(page.locator("[data-page-hero-toggle]")).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "connection", {
      configurable: true,
      get: () => ({
        saveData: false,
        effectiveType: "2g",
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
    });
  });
  await page.reload({ waitUntil: "load" });
  await expect(hero.locator("img")).toHaveCount(1);
  await expect(hero).toHaveAttribute("data-hero-static", "true");
});

test("Stage 3B overlay mirrors in RTL and unused pages have no slides", async ({ page }) => {
  await page.goto("/ar/safety/", { waitUntil: "load" });
  const overlay = await page
    .locator(".page-hero-overlay")
    .evaluate((node) => getComputedStyle(node).backgroundImage);
  expect(overlay).toContain("270deg");
  expect(overlay).toContain("rgba(11, 31, 58, 0.88)");
  expect(overlay).toContain("rgba(11, 31, 58, 0.68)");

  await page.goto("/en/about/", { waitUntil: "load" });
  await expect(page.locator("[data-page-hero]"), "about has one animated hero").toHaveCount(1);
  await expect(page.locator("[data-page-hero]"), "about has two slides").toHaveAttribute(
    "data-hero-slides",
    "2",
  );

  for (const contentPage of ["faq", "contact", "privacy", "terms"]) {
    await page.goto(`/en/${contentPage}/`, { waitUntil: "load" });
    await expect(page.locator("[data-page-hero]"), `${contentPage} has no slides`).toHaveCount(0);
  }
});
