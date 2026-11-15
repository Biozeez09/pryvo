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

  const start = await video.evaluate((element) => (element as HTMLVideoElement).currentTime);
  await expect
    .poll(() => video.evaluate((element) => (element as HTMLVideoElement).currentTime), {
      timeout: 6_000,
    })
    .toBeGreaterThan(start);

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
