import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "a11y-smoke.spec.ts",
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: 1,
  timeout: 300_000,
  expect: { timeout: 300_000 },
  reporter: [["list"], ["html", { outputFolder: "playwright-report/a11y", open: "never" }]],
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    reducedMotion: "reduce",
    colorScheme: "light",
    trace: "off",
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: "node ./node_modules/serve/build/main.js out -l 3000 --no-clipboard",
        url: `${baseURL}/en/`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
        stdout: "ignore",
      },
});
