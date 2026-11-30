import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

test.setTimeout(120_000);

const locales = ["en", "ha", "ar"] as const;
const themes = ["light", "dark"] as const;
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

type AxeViolation = Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"][number];

function describeViolations(violations: AxeViolation[]) {
  return violations
    .map((violation) => {
      const targets = violation.nodes
        .map((node) => `    ${node.target.join(" ")}`)
        .join("\n");
      return [
        `[${violation.impact ?? "unknown"}] ${violation.id}: ${violation.help}`,
        `  ${violation.helpUrl}`,
        targets,
      ].join("\n");
    })
    .join("\n\n");
}

async function preparePage(
  page: Page,
  locale: string,
  theme: string,
  width: number,
  height: number,
  path = "/",
) {
  await page.addInitScript(
    ({ nextTheme, nextLocale }) => {
      try {
        window.localStorage.setItem("theme", nextTheme);
        window.localStorage.setItem("pryvo-locale", nextLocale);
      } catch {
        // Storage can be blocked. The route still sets the language.
      }
    },
    { nextTheme: theme, nextLocale: locale },
  );

  await page.setViewportSize({ width, height });
  await page.emulateMedia({ colorScheme: theme as "light" | "dark", reducedMotion: "reduce" });
  await page.goto(`/${locale}${path}`, { waitUntil: "load" });
  await page.waitForFunction(
    (expected) => document.documentElement.classList.contains(expected),
    theme,
  );
  await page.evaluate(() => document.fonts.ready);
}

for (const locale of locales) {
  for (const theme of themes) {
    for (const viewport of viewports) {
      test(`home page passes axe WCAG AA: ${locale}, ${theme}, ${viewport.name}`, async ({
        page,
      }) => {
        await preparePage(page, locale, theme, viewport.width, viewport.height);

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();

        const message =
          results.violations.length > 0
            ? `Accessibility violations for ${locale} ${theme} ${viewport.name}:\n\n${describeViolations(results.violations)}`
            : "";

        expect(results.violations, message).toEqual([]);
      });
    }
  }
}

for (const locale of locales) {
  for (const viewport of viewports) {
    test(`CTA labels stay on one line and pages do not overflow: ${locale}, ${viewport.name}`, async ({
      page,
    }) => {
      await preparePage(page, locale, "light", viewport.width, viewport.height);

      const result = await page.evaluate(() => {
        const selectors = [".btn", ".footer-link", ".nav-link", '[role="tab"]'];
        const unwrapped = Array.from(document.querySelectorAll(selectors.join(",")))
          .filter((element) => {
            const style = window.getComputedStyle(element);
            return style.display !== "none" && style.whiteSpace !== "nowrap";
          })
          .map(
            (element) =>
              `${element.tagName.toLowerCase()}[${element.getAttribute("class") ?? ""}]`,
          );

        return {
          unwrapped,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });

      expect(result.unwrapped, `Single line labels for ${locale} ${viewport.name}`).toEqual([]);
      expect(result.overflow, `No horizontal overflow for ${locale} ${viewport.name}`).toBeLessThanOrEqual(1);

      await expect(page.locator("#seats img"), `Seat photo for ${locale}`).toHaveCount(1);
      await expect(page.locator("#app img"), `Journey photo for ${locale}`).toHaveCount(1);

      const appCtaJustify = await page
        .locator("#app .btn")
        .first()
        .evaluate((element) => getComputedStyle(element.parentElement!).justifyContent);
      expect(appCtaJustify, `App CTA alignment for ${locale}`).toMatch(/^(flex-start|flow-start)$/);
    });
  }
}

const stage2bSections = [
  "seats",
  "business",
  "app",
  "faq",
  "cta",
] as const;

for (const locale of locales) {
  for (const theme of themes) {
    for (const viewport of viewports) {
      test(`stage 2b sections pass axe WCAG AA: ${locale}, ${theme}, ${viewport.name}`, async ({
        page,
      }) => {
        await preparePage(page, locale, theme, viewport.width, viewport.height);

        for (const section of stage2bSections) {
          await expect(page.locator(`#${section}`), `#${section} must exist`).toHaveCount(1);
        }

        const builder = new AxeBuilder({ page }).withTags([
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
        ]);

        for (const section of stage2bSections) {
          builder.include(`#${section}`);
        }

        const results = await builder.analyze();
        const message =
          results.violations.length > 0
            ? `Stage 2B section violations for ${locale} ${theme} ${viewport.name}:\n\n${describeViolations(results.violations)}`
            : "";

        expect(results.violations, message).toEqual([]);
      });
    }
  }
}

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

for (const locale of locales) {
  for (const theme of themes) {
    for (const viewport of viewports) {
      test(`stage 3a core pages pass axe WCAG AA: ${locale}, ${theme}, ${viewport.name}`, async ({
        page,
      }) => {
        for (const corePage of corePages) {
          await preparePage(page, locale, theme, viewport.width, viewport.height, `/${corePage}/`);
          await expect(page.locator("h1")).toHaveCount(1);

          const results = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();

          const message =
            results.violations.length > 0
              ? `Accessibility violations for ${corePage} ${locale} ${theme} ${viewport.name}:\n\n${describeViolations(results.violations)}`
              : "";

          expect(results.violations, message).toEqual([]);
        }
      });
    }
  }
}

for (const locale of locales) {
  for (const theme of themes) {
    for (const viewport of viewports) {
      test(`Stage 3B pages pass axe WCAG AA: ${locale}, ${theme}, ${viewport.name}`, async ({
        page,
      }) => {
        for (const contentPage of stage3bPages) {
          await preparePage(page, locale, theme, viewport.width, viewport.height, `/${contentPage}/`);
          await expect(page.locator("h1")).toHaveCount(1);

          const results = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();

          const message =
            results.violations.length > 0
              ? `Accessibility violations for ${contentPage} ${locale} ${theme} ${viewport.name}:\n\n${describeViolations(results.violations)}`
              : "";

          expect(results.violations, message).toEqual([]);
        }
      });
    }
  }
}

for (const theme of themes) {
  for (const viewport of viewports) {
    test(`film and footer pass axe WCAG AA: en, ${theme}, ${viewport.name}`, async ({ page }) => {
      await preparePage(page, "en", theme, viewport.width, viewport.height);

      const results = await new AxeBuilder({ page })
        .include("#film")
        .include("footer")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      const message =
        results.violations.length > 0
          ? `Film and footer violations for ${theme} ${viewport.name}:\n\n${describeViolations(results.violations)}`
          : "";

      expect(results.violations, message).toEqual([]);
    });
  }
}
