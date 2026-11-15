import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "interaction.spec.ts",
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: [["list"], ["html", { outputFolder: "playwright-report/interaction", open: "never" }]],
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    reducedMotion: "no-preference",
    colorScheme: "light",
    trace: "off",
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "npm run dev",
        url: `${baseURL}/en/`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
