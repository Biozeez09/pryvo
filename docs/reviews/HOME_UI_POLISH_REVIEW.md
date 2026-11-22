# Home UI polish review

Branch: `fix/home-ui-and-footer-polish`
Base: `main` at `907ffe5`
Commits:

- `93dd553 fix: remove home languages showcase`
- `7038344 feat: polish home app, FAQ, footer and buttons`

Date: 21 November 2026
Status: ready for owner review. No push, merge or change to `main` was made.

## What was delivered

### Home Section 9 removal

- Deleted `src/components/home/languages.tsx` and its render from the home page.
- Removed `languages` from the home section links, so the footer no longer offers that anchor.
- Kept the header and footer language switchers.
- Removed `home.languages` and `footer.sections.languages` from all three catalogues.
- Regenerated `docs/CLAIMS_REGISTER.md`. The register now lists 442 claims: 58 Published, 312 Planned, 72 Needs owner decision.
- The `#languages` id no longer exists. The `#app`, `#faq`, `#cta`, `#seats`, `#operators` and `#business` ids remain.

### Section 10, Route Mobile Experience Showcase

- Replaced the old app section with a Route design language layout.
- Added an interactive customer and operator showcase with numbered steps and an accessible tab control.
- Added an honest pre launch notice and single line calls to action.
- Added no store badges, fake prices, ratings, dates, testimonials or live booking claims.
- Added two architectural media slots with brand gradient fallbacks, a 4:5 shooting guide, 12 px route nodes and dashed route lines.

### Section 11, Route FAQ Hub

- Added a sticky trust card with plain language and two single line links.
- Added category tabs with a 10 px radius and an accessible accordion.
- Kept all twelve existing questions and answers intact in `en`, `ha` and `ar`.
- Kept RTL copy and layout mirrored in Arabic.
- Preserved the existing interaction test contract: question buttons, `aria-expanded`, `aria-controls`, `aria-hidden`, answer text and ArrowDown, Home, End, Enter and Space support.

### Global button and CTA wrapping

- Added `whitespace-nowrap` and `shrink-0` to the shared `Button` base classes and `.btn`.
- Applied the same rule to `.nav-link`, `.footer-link`, `.header-control`, the FAQ trust links, offer CTAs, the process safety link, the film summary and language switcher menu rows.
- Added Playwright assertions for computed `white-space: nowrap` and no horizontal overflow at 390 px and 1440 px in `en`, `ha` and `ar`.

### Footer

- Row one is a horizontal "On this page" route bar with a 12 px emerald route node and a dashed emerald separator.
- Row two is a single row four column desktop grid, with the brand and honest pre launch status in column one and Move, Company and Legal in columns two to four.
- Row three holds the copyright line, the footer language switcher and the theme toggle.
- The footer logo sits directly on the navy background with no white box behind it.
- Short links and controls keep one line. Footer links move to white on hover and focus.

### Rules observed in the new work

- No em dashes or en dashes.
- No badge or label on the hero.
- No gradient text, emoji, glassmorphism or unverified photos.
- No invented claims, prices, ratings, dates, store badges or partner logos.
- No paid dependency was added.
- No original media in `media-source/` or `review/` was added or tracked.

## Files changed

- Section 9 removal: `src/components/home/languages.tsx`, `src/app/[locale]/page.tsx`, `src/config/nav.ts`, `e2e/a11y-smoke.spec.ts`, `messages/en.json`, `messages/ha.json`, `messages/ar.json`, `docs/CLAIMS_REGISTER.md`.
- Section 10: `src/components/home/app.tsx`, `src/components/home/app-showcase.tsx`, `src/components/media/media-slot.tsx`, `src/config/media.ts`, `docs/MEDIA_TODO.md`, all three message catalogues.
- Section 11: `src/components/home/faq.tsx`, `src/components/home/faq-hub.tsx`, all three message catalogues.
- Footer and global wrapping: `src/components/layout/footer.tsx`, `src/components/ui/button.tsx`, `src/app/globals.css`, `src/components/layout/language-switcher.tsx`, `src/components/home/offer.tsx`, `src/components/home/process.tsx`, `src/components/home/film.tsx`, `e2e/a11y-smoke.spec.ts`.
- Full diff from `main`: 22 files changed, 899 insertions and 327 deletions.

Outside Sections 9 to 12 and the footer, only single line button text utilities were touched. Sections 1 to 8 and Stage 3A inner pages were otherwise left unchanged.

## Verification

All commands were run from the repository root on Windows. The accessibility suite was rerun in full after the first capture was interrupted by a server restart. The interaction and core page suites were also rerun after that restart; the first attempts failed only because the local static server was interrupted, and both reruns passed.

| Check | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | Passed, 4 files and 12 tests |
| `npm run check:i18n` | Passed, 534 keys in each of 3 locales |
| `npm run check:dashes` | Passed, Next.js managed block skipped as designed |
| `npm run check:rules` | Passed, 19 security rules and 7 design and process rules |
| `npm run check:claims` | Passed, 405 claims registered across home and four core pages |
| `npm run check:contrast` | Passed, 79 token pairs plus hero accent evidence |
| `npm audit --audit-level=high --offline` | Passed, 0 vulnerabilities |
| `npm run build` | Passed, static export with 50 prerendered pages |
| `npm run test:a11y-smoke` | Passed, 46 tests |
| `npm run test:hero` | Passed, 3 tests |
| `npm run test:interaction` | Passed, 9 tests on rerun |
| `npm run test:core-pages` | Passed, 5 tests on rerun |
| `git diff --check 907ffe5..HEAD` | Passed |

Command note: the request used the name `test:ally-smoke`. The defined script is `npm run test:a11y-smoke`, and that is the command that was run.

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
Regenerate the claims register: `npm run docs:claims-register`.
The Playwright suites serve `out`, so run `npm run build` first.

## Rules that could not be fully applied at this stage

- Rule 11 remains manually deferred under ADR `0007` until the owner accepts the exception and provides the paid API key. No pull request was opened, so no pull request check was run.
- Rule 19 asks for both npm and composer audits. There is no `composer.json` or `composer.lock` in this Next.js repository, so `composer audit` is not applicable. `npm audit --audit-level=high --offline` passed with 0 vulnerabilities. A later online audit attempt could not reach `registry.npmjs.org`; the offline result is the captured evidence.
- Rule 13 is only partly closed for the new app slots. They are architectural placeholders with licensed brand fallback artwork, not verified customer or operator photography. Source, licence, contributor and model release still need owner supplied assets before launch.
- Native Hausa and Arabic human review of the new FAQ and app copy is still outstanding, as is owner review of the RTL layout. Automated parity and RTL accessibility checks passed.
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
   Start at  03:17:39
   Duration  28.05s (environment 66%, setup 22%, import 5%, tests 5%, transform 1%, worker 1%)

Environment  jsdom was created 4 times · 16.84s total, 66% of tracked time
             create it once per worker with pool: 'vmThreads' (keeps per-file isolation) or isolate: false (shares it across files)
             learn more: https://vitest.dev/guide/improving-performance#test-environments

EXIT: 0
```

### i18n, dashes and rules

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run check:i18n && npm run check:dashes && npm run check:rules

> pryvo-web@0.1.0 check:i18n
> node scripts/check-i18n.mjs

check:i18n passed, 534 keys in each of 3 locales.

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

check:claims passed: 405 claims are registered across home and four core pages.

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
COMMAND: npm audit --audit-level=high --offline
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

check:i18n passed, 534 keys in each of 3 locales.

> pryvo-web@0.1.0 check:dashes
> node scripts/check-dashes.mjs

check:dashes passed. No en dashes or em dashes found.
check:dashes skipped the Next.js managed block in AGENTS.md. next dev rewrites that block byte for byte, so project copy cannot change it.

> pryvo-web@0.1.0 check:rules
> node scripts/check-rules.mjs

check:rules passed. AGENTS.md contains 19 security rules and 7 design and process rules.

> pryvo-web@0.1.0 check:claims
> node scripts/check-claims.mjs

check:claims passed: 405 claims are registered across home and four core pages.

> pryvo-web@0.1.0 build
> next build

▲ Next.js 16.4.6 (Turbopack)
✓ Running next.config.ts took 958ms
- Experiments (use with caution):
  · optimizePackageImports

  Creating an optimized production build ...
✓ Compiled successfully in 5.8s
  Running TypeScript ...
  Finished TypeScript in 9.0s ...
  Collecting page data using 1 worker ...
  Generating static pages using 1 worker (0/50) ...
  Generating static pages using 1 worker (12/50) 
  Generating static pages using 1 worker (24/50) 
  Generating static pages using 1 worker (37/50) 
✓ Generating static pages using 1 worker (50/50) in 5.2s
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

  ✓   1 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, light, mobile (29.0s)
  ✓   2 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, light, desktop (9.8s)
  ✓   3 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, dark, mobile (7.5s)
  ✓   4 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, dark, desktop (8.3s)
  ✓   5 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, light, mobile (12.7s)
  ✓   6 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, light, desktop (7.7s)
  ✓   7 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, dark, mobile (6.3s)
  ✓   8 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, dark, desktop (7.0s)
  ✓   9 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, light, mobile (10.2s)
  ✓  10 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, light, desktop (8.4s)
  ✓  11 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, dark, mobile (8.1s)
  ✓  12 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, dark, desktop (6.8s)
  ✓  13 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: en, mobile (4.6s)
  ✓  14 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: en, desktop (3.7s)
  ✓  15 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ha, mobile (2.3s)
  ✓  16 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ha, desktop (3.4s)
  ✓  17 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ar, mobile (2.5s)
  ✓  18 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ar, desktop (4.0s)
  ✓  19 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: en, light, mobile (7.5s)
  ✓  20 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: en, light, desktop (7.1s)
  ✓  21 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: en, dark, mobile (7.8s)
  ✓  22 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: en, dark, desktop (12.3s)
  ✓  23 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: ha, light, mobile (7.3s)
  ✓  24 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: ha, light, desktop (9.0s)
  ✓  25 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: ha, dark, mobile (7.4s)
  ✓  26 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: ha, dark, desktop (10.3s)
  ✓  27 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: ar, light, mobile (13.5s)
  ✓  28 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: ar, light, desktop (7.5s)
  ✓  29 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: ar, dark, mobile (7.1s)
  ✓  30 e2e\a11y-smoke.spec.ts:126:7 › stage 2b sections pass axe WCAG AA: ar, dark, desktop (7.0s)
  ✓  31 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: en, light, mobile (23.9s)
  ✓  32 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: en, light, desktop (14.1s)
  ✓  33 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: en, dark, mobile (13.6s)
  ✓  34 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: en, dark, desktop (16.9s)
  ✓  35 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: ha, light, mobile (18.8s)
  ✓  36 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: ha, light, desktop (23.7s)
  ✓  37 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: ha, dark, mobile (19.2s)
  ✓  38 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: ha, dark, desktop (18.4s)
  ✓  39 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: ar, light, mobile (19.4s)
  ✓  40 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: ar, light, desktop (14.8s)
  ✓  41 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: ar, dark, mobile (13.8s)
  ✓  42 e2e\a11y-smoke.spec.ts:163:7 › stage 3a core pages pass axe WCAG AA: ar, dark, desktop (18.6s)
  ✓  43 e2e\a11y-smoke.spec.ts:188:5 › film and footer pass axe WCAG AA: en, light, mobile (11.4s)
  ✓  44 e2e\a11y-smoke.spec.ts:188:5 › film and footer pass axe WCAG AA: en, light, desktop (8.7s)
  ✓  45 e2e\a11y-smoke.spec.ts:188:5 › film and footer pass axe WCAG AA: en, dark, mobile (7.6s)
  ✓  46 e2e\a11y-smoke.spec.ts:188:5 › film and footer pass axe WCAG AA: en, dark, desktop (7.5s)

  Slow test file: e2e\a11y-smoke.spec.ts (8.3m)
  Consider running tests from slow files in parallel. See: https://playwright.dev/docs/test-parallel
  46 passed (8.8m)
EXIT: 0
```

### Hero suite

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run test:hero

> pryvo-web@0.1.0 test:hero
> playwright test --config playwright.hero.config.ts


Running 3 tests using 1 worker

  ✓  1 e2e\hero.spec.ts:5:1 › hero video exists, is not paused and time advances (10.0s)
  ✓  2 e2e\hero.spec.ts:43:1 › 3g keeps the hero video and uses the tablet tier (4.6s)
  ✓  3 e2e\hero.spec.ts:70:1 › reduced motion keeps the poster and shows a play button (5.5s)

  3 passed (28.0s)
EXIT: 0
```

### Interaction suite

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run test:interaction

> pryvo-web@0.1.0 test:interaction
> playwright test --config playwright.interaction.config.ts


Running 9 tests using 1 worker

  ✓  1 e2e\interaction.spec.ts:91:3 › header hover states › over hero: white link turns emerald with a route underline (13.2s)
  ✓  2 e2e\interaction.spec.ts:112:3 › header hover states › scrolled light: navy link turns blue (6.4s)
  ✓  3 e2e\interaction.spec.ts:121:3 › header hover states › scrolled dark: white link turns light blue (3.3s)
  ✓  4 e2e\interaction.spec.ts:130:3 › header hover states › dark over hero keeps the emerald hover state (3.8s)
  ✓  5 e2e\interaction.spec.ts:139:3 › header hover states › current page keeps the hover color and route node (4.9s)
  ✓  6 e2e\interaction.spec.ts:158:3 › button variant states › every variant has a visible default and hover state (7.7s)
  ✓  7 e2e\interaction.spec.ts:235:3 › FAQ disclosure › mouse opens and closes each answer (7.0s)
  ✓  8 e2e\interaction.spec.ts:263:3 › FAQ disclosure › keyboard focus, Enter, Space and arrow keys work (6.6s)
  ✓  9 e2e\interaction.spec.ts:290:3 › FAQ disclosure › hover and focus make the question surface visible (4.5s)

  9 passed (1.5m)
EXIT: 0
```

### Core pages suite

```text
COMMAND: bash -lc cd /c/wamp64/www/pryvo && npm run test:core-pages

> pryvo-web@0.1.0 test:core-pages
> playwright test --config playwright.core.config.ts


Running 5 tests using 1 worker

  ✓  1 e2e\core-pages.spec.ts:13:1 › each core page has one h1, a unique title and a unique description (12.8s)
  ✓  2 e2e\core-pages.spec.ts:41:1 › breadcrumb links return to the home page in every locale (11.4s)
  ✓  3 e2e\core-pages.spec.ts:54:1 › in page anchors and internal links resolve without 404s (13.4s)
  ✓  4 e2e\core-pages.spec.ts:87:1 › operator FAQ opens with mouse and keyboard (1.9s)
  ✓  5 e2e\core-pages.spec.ts:104:1 › prelaunch build emits noindex and blocks indexing in robots and sitemap (9.4s)

  5 passed (1.6m)
EXIT: 0
```
