# Home media and navigation review

Branch: `fix/home-ui-and-footer-polish`
Phase base: `6f341f0`
Date: 22 November 2026
Status: ready for owner visual review. No push, merge or change to `main` was made.

Commits in this phase:

- `20cbd4c feat: wire supplied home photography`
- `1d9b0ab fix: remove home operators showcase`
- `b7f4a87 fix: modernize header nav hover`
- `6a6b0d2 test: verify wired photos and CTA alignment`
- `f96e1c3 test: align assertions with computed CSS`

## What was delivered

### Seat photo

- `public/images/every-empty-seat.jpg` is now served from `media.home.emptySeats`.
- Its path, dimensions and byte size come from `src/config/media.generated.json`, so the component has no hardcoded image path.
- The right hand preview in `#seats` is now a 3:2 image frame with a 16px radius, a 1px border, `overflow-hidden` and `object-cover`.
- The left column copy and both buttons are unchanged.
- The old seat grid, route labels and placeholder legend were removed, and their unused translation keys were deleted in all three locales.

### Journey photo and CTA alignment

- `public/images/the-whole-journey.jpg` is now served from `media.home.appCustomer`.
- Its path, dimensions and byte size come from `src/config/media.generated.json`, so the component has no hardcoded image path.
- Only the middle customer preview placeholder was replaced. The left phone preview and the right `01`, `02`, `03` cards are unchanged.
- The new frame uses a 16px radius, a 1px border, `overflow-hidden`, natural image ratio, `w-full h-auto` and `object-contain`, so no side is cut off.
- The two calls to action under the cards now use logical `justify-start`. In a row this aligns left in LTR and right in RTL. Both labels keep their existing single line rule.
- The operator preview card remains an architectural placeholder, as before.

### Operators section removal

- The Home section with `id="operators"` was removed from `src/app/[locale]/page.tsx` and its component file was deleted.
- The `#operators` anchor was removed from the footer "On this page" bar through `homeSectionLinks`.
- The `home.operators` translation object was removed from `en`, `ha` and `ar`.
- `docs/CLAIMS_REGISTER.md` and `docs/TRANSLATION_REVIEW.md` were regenerated. The claims register now holds 407 claims: 58 Published, 280 Planned and 69 Needs owner decision.
- The claims check and home claims unit test were updated to replace the removed operator keys with the remaining `home.app.status` pre launch claim.

### Header navigation hover

- The dashed route underline and the segmented route node were removed from `.nav-link`.
- The underline is now a continuous 1.5px solid line with a fully rounded cap and no border.
- Text colour moves over 500ms with `ease-in-out`. The underline glides from `scale-x-0` to `scale-x-100` over 480ms with `cubic-bezier(0.22, 1, 0.36, 1)`.
- Hover colours stay emerald over the dark hero, blue when scrolled in light mode and light blue when scrolled in dark mode.
- The underline origin is left in LTR and right in RTL. Active page state, `aria-current` and `focus-visible` behaviour remain intact.
- `prefers-reduced-motion: reduce` now removes the hover transition duration.

## Files changed

- Media config and images: `src/config/media.ts`, `src/config/media.generated.json`, `public/images/every-empty-seat.jpg`, `public/images/the-whole-journey.jpg`.
- Home sections: `src/components/home/seats.tsx`, `src/components/home/app.tsx`, `src/app/[locale]/page.tsx`, deleted `src/components/home/operators.tsx`.
- Navigation: `src/config/nav.ts`, `src/app/globals.css`.
- Translations and claims: `messages/en.json`, `messages/ha.json`, `messages/ar.json`, `docs/CLAIMS_REGISTER.md`, `docs/TRANSLATION_REVIEW.md`, `scripts/check-claims.mjs`, `src/lib/home-claims.test.ts`.
- Media docs: `docs/MEDIA_TODO.md`, `docs/LICENSES.md`.
- Tests: `e2e/a11y-smoke.spec.ts`, `e2e/interaction.spec.ts`.
- Full phase diff from `6f341f0`: 21 files changed, 154 insertions and 578 deletions, plus this report.

Only the four requested updates were touched. Stage 1, 2A, 2B, 3A inner pages, the other Home sections and the previous UI polish work were left unchanged. Two pre existing untracked hero image files and one deleted tracked hero file in the working tree were left untouched and were not staged.

## Verification

All commands were run from the repository root on Windows. The first verification run found two test assertions that were too strict about computed CSS keyword values. The assertions were corrected to check rendered behaviour, then every command below was rerun and passed.

| Check | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | Passed, 4 files and 12 tests |
| `npm run check:i18n` | Passed, 499 keys in each of 3 locales |
| `npm run check:dashes` | Passed, Next.js managed block skipped as designed |
| `npm run check:rules` | Passed, 19 security rules and 7 design and process rules |
| `npm run check:claims` | Passed, 370 claims registered across home and four core pages |
| `npm run check:contrast` | Passed, 79 token pairs plus hero accent evidence |
| `npm audit --audit-level=high --offline` | Passed, 0 vulnerabilities |
| `npm run build` | Passed, static export with 50 prerendered pages |
| `npm run test:a11y-smoke` | Passed, 46 tests |
| `npm run test:hero` | Passed, 3 tests |
| `npm run test:interaction` | Passed, 9 tests |
| `npm run test:core-pages` | Passed, 5 tests |
| `git diff --check 6f341f0..HEAD` | Passed |

Command note: the request used the name `test:ally-smoke`. The defined script is `npm run test:a11y-smoke`, and that is the command that was run.

The accessibility suite now also checks that the seat and journey images render, that the app calls to action align to the logical start, that all CTA labels stay on one line and that no locale overflows at 390px or 1440px.

## How to run and test

```bash
npm install
npm run lint
npm run typecheck
npm test
npm run check:i18n
npm run check:dashes
npm run check:rules
npm run check:claims
npm run check:contrast
npm audit --audit-level=high --offline
npm run build
npm run test:a11y-smoke
npm run test:hero
npm run test:interaction
npm run test:core-pages
```

Static preview: `npm run preview`.
Regenerate derived docs: `npm run docs:claims-register`, `npm run docs:translation-review` and `npm run docs:owner-decisions`.
The Playwright suites serve `out`, so run `npm run build` first.

## Rules that could not be fully applied at this stage

- Rule 11 remains deferred under ADR `0007` until the owner accepts the exception and provides the paid API key. No pull request was opened, so no pull request security check was run.
- Rule 19 asks for both npm and composer audits. There is no `composer.json` or `composer.lock` in this Next.js repository, so `composer audit` is not applicable. The captured npm audit used the offline registry cache and passed with 0 vulnerabilities.
- Rule 13 is not fully closed for the two supplied photos. Their files are wired, but source URL, licence, contributor and model release are still unrecorded. Both rows in `docs/LICENSES.md` stay blocked until confirmed.
- The two alt strings are conservative descriptions based on the supplied file names and section context. This environment cannot display JPEGs, and no written photo description was supplied. Owner visual confirmation of both strings is needed before launch.
- Native Hausa and Arabic human review of the new alt strings is still outstanding. Automated parity and RTL accessibility checks passed.
- Backend security rules such as RLS, CORS, token storage, rate limiting and webhook verification are outside this frontend stage and were not touched.

## Raw check output

The blocks below are the captured terminal output from the final passing runs.

### Lint, typecheck and unit tests

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run lint && npm run typecheck && npm test

> pryvo-web@0.1.0 lint
> eslint .


> pryvo-web@0.1.0 typecheck
> tsc --noEmit


> pryvo-web@0.1.0 test
> vitest run


 RUN  v5.1.0 C:/wamp64/www/pryvo

Not implemented: navigation to another Document

 Test Files  4 passed (4)
      Tests  12 passed (12)
   Start at  00:03:46
   Duration  47.39s (environment 70%, setup 16%, tests 7%, import 4%, transform 2%, worker 1%)

Environment  jsdom was created 4 times · 30.16s total, 70% of tracked time
             create it once per worker with pool: 'vmThreads' (keeps per-file isolation) or isolate: false (shares it across files)
             learn more: https://vitest.dev/guide/improving-performance#test-environments

EXIT: 0
```

### i18n, dashes and rules

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run check:i18n && npm run check:dashes && npm run check:rules

> pryvo-web@0.1.0 check:i18n
> node scripts/check-i18n.mjs

check:i18n passed, 499 keys in each of 3 locales.

> pryvo-web@0.1.0 check:dashes
> node scripts/check-dashes.mjs

check:dashes passed. No en dashes or em dashes found.
check:dashes skipped the Next.js managed block in AGENTS.md. next dev rewrites that block byte for byte, so project copy cannot change it.

> pryvo-web@0.1.0 check:rules
> node scripts/check-rules.mjs

check:rules passed. AGENTS.md contains 19 security rules and 7 design and process rules.
EXIT: 0
```

### Claims and contrast

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run check:claims && npm run check:contrast

> pryvo-web@0.1.0 check:claims
> node scripts/check-claims.mjs

check:claims passed: 370 claims are registered across home and four core pages.

> pryvo-web@0.1.0 check:contrast
> node scripts/check-contrast.mjs

PASS 16.52:1 (min 4.5) light page: Body text on background
PASS 5.43:1 (min 4.5) light page: Muted text on background
PASS 15.53:1 (min 4.5) light page: Body text on alt background
PASS 5.10:1 (min 4.5) light page: Muted text on alt background
PASS 15.53:1 (min 4.5) light page: Body text on surface
PASS 5.10:1 (min 4.5) light page: Muted text on surface
PASS 14.69:1 (min 4.5) light page: Body text on raised
PASS 4.83:1 (min 4.5) light page: Muted text on raised
PASS 5.17:1 (min 4.5) light page: Link on background
PASS 4.86:1 (min 4.5) light page: Link on alt background
PASS 5.48:1 (min 4.5) light page: Success text on background
PASS 4.83:1 (min 4.5) light page: Error text on background
PASS 5.17:1 (min 3) light page: Focus ring on background
PASS 4.86:1 (min 3) light page: Focus ring on alt background
PASS 4.86:1 (min 3) light page: Focus ring on surface
PASS 15.53:1 (min 3) light page: Outline border on alt background
PASS 15.53:1 (min 3) light page: Outline border on surface
PASS 16.52:1 (min 3) light cta: CTA heading
PASS 16.52:1 (min 4.5) light cta: CTA body
PASS 8.64:1 (min 4.5) light cta: CTA note
PASS 5.17:1 (min 4.5) buttons: Primary label
PASS 6.70:1 (min 4.5) buttons: Primary hover label
PASS 6.51:1 (min 4.5) buttons: Accent label
PASS 8.59:1 (min 4.5) buttons: Accent hover label
PASS 16.52:1 (min 4.5) buttons: Outline label
PASS 6.02:1 (min 4.5) buttons: Outline hover label
PASS 6.02:1 (min 3) buttons: Outline hover border
PASS 5.17:1 (min 4.5) buttons: Text button label
PASS 6.70:1 (min 4.5) buttons: Text button hover label
PASS 16.52:1 (min 4.5) header: Light nav default
PASS 5.17:1 (min 4.5) header: Light nav hover
PASS 16.52:1 (min 4.5) header: Over hero nav default
PASS 6.51:1 (min 4.5) header: Over hero nav hover
PASS 6.51:1 (min 3) header: Over hero focus
PASS 15.37:1 (min 4.5) footer: Footer body
PASS 8.04:1 (min 4.5) footer: Footer muted
PASS 6.51:1 (min 4.5) footer: Footer heading
PASS 15.37:1 (min 4.5) footer: Footer link hover
PASS 6.51:1 (min 3) footer: Footer underline
PASS 16.33:1 (min 4.5) film: Film body
PASS 5.36:1 (min 4.5) film: Film muted
PASS 5.11:1 (min 4.5) film: Film link
PASS 5.11:1 (min 3) film: Film focus
PASS 17.17:1 (min 4.5) dark page: Body text on background
PASS 8.98:1 (min 4.5) dark page: Muted text on background
PASS 15.64:1 (min 4.5) dark page: Body text on alt background
PASS 8.18:1 (min 4.5) dark page: Muted text on alt background
PASS 14.20:1 (min 4.5) dark page: Body text on surface
PASS 7.43:1 (min 4.5) dark page: Muted text on surface
PASS 12.20:1 (min 4.5) dark page: Body text on raised
PASS 6.38:1 (min 4.5) dark page: Muted text on raised
PASS 7.26:1 (min 4.5) dark page: Link on background
PASS 6.61:1 (min 4.5) dark page: Link on alt background
PASS 6.00:1 (min 4.5) dark page: Link on surface
PASS 7.27:1 (min 4.5) dark page: Success text on background
PASS 6.67:1 (min 4.5) dark page: Error text on background
PASS 7.26:1 (min 3) dark page: Focus ring on background
PASS 6.00:1 (min 3) dark page: Focus ring on surface
PASS 15.64:1 (min 3) dark page: Outline border on alt background
PASS 14.20:1 (min 3) dark page: Outline border on surface
PASS 16.52:1 (min 3) dark cta: CTA heading
PASS 16.52:1 (min 4.5) dark cta: CTA body
PASS 8.64:1 (min 4.5) dark cta: CTA note
PASS 5.17:1 (min 4.5) dark buttons: Primary label
PASS 6.70:1 (min 4.5) dark buttons: Primary hover label
PASS 6.51:1 (min 4.5) dark buttons: Accent label
PASS 8.59:1 (min 4.5) dark buttons: Accent hover label
PASS 17.17:1 (min 4.5) dark buttons: Outline label
PASS 6.05:1 (min 4.5) dark buttons: Outline hover label
PASS 6.05:1 (min 3) dark buttons: Outline hover border
PASS 7.26:1 (min 4.5) dark buttons: Text button label
PASS 7.26:1 (min 4.5) dark buttons: Text button hover label
PASS 15.37:1 (min 4.5) dark header: Dark nav default
PASS 6.50:1 (min 4.5) dark header: Dark nav hover
PASS 17.86:1 (min 4.5) dark footer: Footer body
PASS 9.34:1 (min 4.5) dark footer: Footer muted
PASS 7.56:1 (min 4.5) dark footer: Footer heading
PASS 17.86:1 (min 4.5) dark footer: Footer link hover
PASS 7.56:1 (min 3) dark footer: Footer underline
PASS 3.35:1 (min 3) hero: accent word, desktop tier
PASS 3.37:1 (min 3) hero: accent word, tablet tier
PASS 3.74:1 (min 3) hero: accent word, portrait tier
Contrast check passed for 79 token pairs plus hero accent evidence.
EXIT: 0
```

### npm audit

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm audit --audit-level=high --offline
found 0 vulnerabilities
EXIT: 0
```

### Production build

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run build

> pryvo-web@0.1.0 prebuild
> node scripts/check-brand-overrides.mjs && npm run check:i18n && npm run check:dashes && npm run check:rules && npm run check:claims

check-brand-overrides no supplied logo override. Using generated WebP variants.

> pryvo-web@0.1.0 check:i18n
> node scripts/check-i18n.mjs

check:i18n passed, 499 keys in each of 3 locales.

> pryvo-web@0.1.0 check:dashes
> node scripts/check-dashes.mjs

check:dashes passed. No en dashes or em dashes found.
check:dashes skipped the Next.js managed block in AGENTS.md. next dev rewrites that block byte for byte, so project copy cannot change it.

> pryvo-web@0.1.0 check:rules
> node scripts/check-rules.mjs

check:rules passed. AGENTS.md contains 19 security rules and 7 design and process rules.

> pryvo-web@0.1.0 check:claims
> node scripts/check-claims.mjs

check:claims passed: 370 claims are registered across home and four core pages.

> pryvo-web@0.1.0 build
> next build

▲ Next.js 16.4.6 (Turbopack)
✓ Running next.config.ts took 869ms
- Experiments (use with caution):
  · optimizePackageImports

  Creating an optimized production build ...
✓ Compiled successfully in 13.7s
  Running TypeScript ...
  Finished TypeScript in 21.3s ...
  Collecting page data using 1 worker ...
  Generating static pages using 1 worker (0/50) ...
  Generating static pages using 1 worker (12/50) 
  Generating static pages using 1 worker (24/50) 
  Generating static pages using 1 worker (37/50) 
✓ Generating static pages using 1 worker (50/50) in 13.2s
  Finalizing page optimization ...

Route (app)
┌ ○ /
├ ○ /_not-found
├   /[locale]
│ ├ ● /en
│ ├ ● /ha
│ └ ● /ar
├   /[locale]/[page]
│ ├ ● /en/travel
│ ├ ● /en/send-goods
│ ├ ● /en/operators
│ └ ● [+36 more paths]
├   /[locale]/404
│ ├ ● /en/404
│ ├ ● /ha/404
│ └ ● /ar/404
├ ○ /robots.txt
└ ○ /sitemap.xml


○  (Static)  prerendered as static content
●  (SSG)     prerendered as static HTML (uses generateStaticParams)


> pryvo-web@0.1.0 postbuild
> node scripts/clean-brand-originals.mjs

postbuild removed 3 oversized brand original(s) from out/images. Optimised derivatives stay in out/images/brand.
EXIT: 0
```

### Accessibility smoke suite

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run test:a11y-smoke

> pryvo-web@0.1.0 test:a11y-smoke
> playwright test --config playwright.a11y.config.ts


Running 46 tests using 1 worker

  ✓   1 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, light, mobile (10.4s)
  ✓   2 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, light, desktop (4.9s)
  ✓   3 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, dark, mobile (5.5s)
  ✓   4 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, dark, desktop (4.8s)
  ✓   5 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, light, mobile (5.2s)
  ✓   6 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, light, desktop (4.5s)
  ✓   7 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, dark, mobile (4.2s)
  ✓   8 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, dark, desktop (4.8s)
  ✓   9 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, light, mobile (6.2s)
  ✓  10 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, light, desktop (4.9s)
  ✓  11 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, dark, mobile (4.7s)
  ✓  12 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, dark, desktop (5.4s)
  ✓  13 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: en, mobile (2.2s)
  ✓  14 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: en, desktop (1.3s)
  ✓  15 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ha, mobile (1.8s)
  ✓  16 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ha, desktop (2.1s)
  ✓  17 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ar, mobile (1.7s)
  ✓  18 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ar, desktop (1.2s)
  ✓  19 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: en, light, mobile (4.5s)
  ✓  20 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: en, light, desktop (10.9s)
  ✓  21 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: en, dark, mobile (6.4s)
  ✓  22 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: en, dark, desktop (4.1s)
  ✓  23 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ha, light, mobile (4.3s)
  ✓  24 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ha, light, desktop (5.2s)
  ✓  25 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ha, dark, mobile (4.7s)
  ✓  26 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ha, dark, desktop (4.8s)
  ✓  27 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ar, light, mobile (7.7s)
  ✓  28 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ar, light, desktop (5.6s)
  ✓  29 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ar, dark, mobile (4.4s)
  ✓  30 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ar, dark, desktop (4.5s)
  ✓  31 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: en, light, mobile (13.2s)
  ✓  32 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: en, light, desktop (11.2s)
  ✓  33 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: en, dark, mobile (10.7s)
  ✓  34 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: en, dark, desktop (18.9s)
  ✓  35 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ha, light, mobile (14.0s)
  ✓  36 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ha, light, desktop (11.8s)
  ✓  37 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ha, dark, mobile (12.3s)
  ✓  38 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ha, dark, desktop (14.5s)
  ✓  39 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ar, light, mobile (11.4s)
  ✓  40 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ar, light, desktop (11.7s)
  ✓  41 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ar, dark, mobile (14.2s)
  ✓  42 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ar, dark, desktop (21.7s)
  ✓  43 e2e\a11y-smoke.spec.ts:196:5 › film and footer pass axe WCAG AA: en, light, mobile (4.4s)
  ✓  44 e2e\a11y-smoke.spec.ts:196:5 › film and footer pass axe WCAG AA: en, light, desktop (4.4s)
  ✓  45 e2e\a11y-smoke.spec.ts:196:5 › film and footer pass axe WCAG AA: en, dark, mobile (3.6s)
  ✓  46 e2e\a11y-smoke.spec.ts:196:5 › film and footer pass axe WCAG AA: en, dark, desktop (3.4s)

  Slow test file: e2e\a11y-smoke.spec.ts (5.4m)
  Consider running tests from slow files in parallel. See: https://playwright.dev/docs/test-parallel
  46 passed (5.6m)
EXIT: 0
```

### Hero suite

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run test:hero

> pryvo-web@0.1.0 test:hero
> playwright test --config playwright.hero.config.ts


Running 3 tests using 1 worker

  ✓  1 e2e\hero.spec.ts:5:1 › hero video exists, is not paused and time advances (4.8s)
  ✓  2 e2e\hero.spec.ts:43:1 › 3g keeps the hero video and uses the tablet tier (2.4s)
  ✓  3 e2e\hero.spec.ts:70:1 › reduced motion keeps the poster and shows a play button (2.4s)

  3 passed (17.0s)
EXIT: 0
```

### Interaction suite

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run test:interaction

> pryvo-web@0.1.0 test:interaction
> playwright test --config playwright.interaction.config.ts


Running 9 tests using 1 worker

  ✓  1 e2e\interaction.spec.ts:91:3 › header hover states › over hero: white link turns emerald with a solid underline (5.1s)
  ✓  2 e2e\interaction.spec.ts:115:3 › header hover states › scrolled light: navy link turns blue (4.9s)
  ✓  3 e2e\interaction.spec.ts:124:3 › header hover states › scrolled dark: white link turns light blue (3.6s)
  ✓  4 e2e\interaction.spec.ts:133:3 › header hover states › dark over hero keeps the emerald hover state (3.9s)
  ✓  5 e2e\interaction.spec.ts:142:3 › header hover states › current page keeps the hover color and solid underline (2.3s)
  ✓  6 e2e\interaction.spec.ts:161:3 › button variant states › every variant has a visible default and hover state (5.0s)
  ✓  7 e2e\interaction.spec.ts:238:3 › FAQ disclosure › mouse opens and closes each answer (3.7s)
  ✓  8 e2e\interaction.spec.ts:266:3 › FAQ disclosure › keyboard focus, Enter, Space and arrow keys work (2.6s)
  ✓  9 e2e\interaction.spec.ts:293:3 › FAQ disclosure › hover and focus make the question surface visible (2.7s)

  9 passed (45.6s)
EXIT: 0
```

### Core pages suite

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run test:core-pages

> pryvo-web@0.1.0 test:core-pages
> playwright test --config playwright.core.config.ts


Running 5 tests using 1 worker

  ✓  1 e2e\core-pages.spec.ts:13:1 › each core page has one h1, a unique title and a unique description (8.7s)
  ✓  2 e2e\core-pages.spec.ts:41:1 › breadcrumb links return to the home page in every locale (4.6s)
  ✓  3 e2e\core-pages.spec.ts:54:1 › in page anchors and internal links resolve without 404s (9.6s)
  ✓  4 e2e\core-pages.spec.ts:87:1 › operator FAQ opens with mouse and keyboard (1.3s)
  ✓  5 e2e\core-pages.spec.ts:104:1 › prelaunch build emits noindex and blocks indexing in robots and sitemap (6.3s)

  5 passed (36.9s)
EXIT: 0
```
