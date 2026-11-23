# Send Goods Hero and Media Review

## Image sizes

```text
send-goods-bg1.jpg 736x736 55114 bytes PASS (<1MB)
send-goods-bg2.jpg 703x736 49680 bytes PASS (<1MB)
send-goods-bg3.jpg 626x415 39190 bytes PASS (<1MB)
moving-along.jpg 736x736 55831 bytes PASS (<1MB)
```

## Lint and typecheck

```text

> pryvo-web@0.1.0 typecheck
> tsc --noEmit

```

## Build

```text
check:dashes skipped the Next.js managed block in AGENTS.md. next dev rewrites that block byte for byte, so project copy cannot change it.

> pryvo-web@0.1.0 check:rules
> node scripts/check-rules.mjs

check:rules passed. AGENTS.md contains 19 security rules and 7 design and process rules.

> pryvo-web@0.1.0 check:claims
> node scripts/check-claims.mjs

check:claims passed: 384 claims are registered across home and four core pages.

> pryvo-web@0.1.0 build
> next build

▲ Next.js 16.4.6 (Turbopack)
✓ Running next.config.ts took 807ms
- Experiments (use with caution):
  · optimizePackageImports

  Creating an optimized production build ...
✓ Compiled successfully in 17.8s
  Running TypeScript ...
  Finished TypeScript in 21.2s ...
  Collecting page data using 1 worker ...
  Generating static pages using 1 worker (0/50) ...
  Generating static pages using 1 worker (12/50) 
  Generating static pages using 1 worker (24/50) 
  Generating static pages using 1 worker (37/50) 
✓ Generating static pages using 1 worker (50/50) in 8.0s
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
```

## Playwright hero

```text

> pryvo-web@0.1.0 test:hero
> playwright test --config playwright.hero.config.ts


Running 3 tests using 1 worker

  ✓  1 e2e\hero.spec.ts:5:1 › hero video exists, is not paused and time advances (7.8s)
  ✓  2 e2e\hero.spec.ts:43:1 › 3g keeps the hero video and uses the tablet tier (2.8s)
  ✓  3 e2e\hero.spec.ts:70:1 › reduced motion keeps the poster and shows a play button (2.0s)

  3 passed (27.6s)
```

## Playwright interaction

```text

> pryvo-web@0.1.0 test:interaction
> playwright test --config playwright.interaction.config.ts


Running 9 tests using 1 worker

  ✓  1 e2e\interaction.spec.ts:91:3 › header hover states › over hero: white link turns emerald with a solid underline (7.6s)
  ✓  2 e2e\interaction.spec.ts:115:3 › header hover states › scrolled light: navy link turns blue (5.2s)
  ✓  3 e2e\interaction.spec.ts:124:3 › header hover states › scrolled dark: white link turns light blue (3.5s)
  ✓  4 e2e\interaction.spec.ts:133:3 › header hover states › dark over hero keeps the emerald hover state (3.6s)
  ✓  5 e2e\interaction.spec.ts:142:3 › header hover states › current page keeps the hover color and solid underline (3.6s)
  ✓  6 e2e\interaction.spec.ts:161:3 › button variant states › every variant has a visible default and hover state (5.9s)
  ✓  7 e2e\interaction.spec.ts:238:3 › FAQ disclosure › mouse opens and closes each answer (4.3s)
  ✓  8 e2e\interaction.spec.ts:266:3 › FAQ disclosure › keyboard focus, Enter, Space and arrow keys work (3.4s)
  ✓  9 e2e\interaction.spec.ts:293:3 › FAQ disclosure › hover and focus make the question surface visible (4.5s)

  9 passed (50.4s)
```

## Playwright core pages

```text

> pryvo-web@0.1.0 test:core-pages
> playwright test --config playwright.core.config.ts


Running 7 tests using 1 worker

  ✓  1 e2e\core-pages.spec.ts:13:1 › each core page has one h1, a unique title and a unique description (17.9s)
  ✓  2 e2e\core-pages.spec.ts:41:1 › breadcrumb links return to the home page in every locale (5.7s)
  ✓  3 e2e\core-pages.spec.ts:57:1 › in page anchors and internal links resolve without 404s (14.6s)
  ✓  4 e2e\core-pages.spec.ts:90:1 › operator FAQ opens with mouse and keyboard (1.7s)
  ✓  5 e2e\core-pages.spec.ts:107:1 › prelaunch build emits noindex and blocks indexing in robots and sitemap (8.5s)
  ✓  6 e2e\core-pages.spec.ts:125:1 › Travel hero animates and honors reduced motion (2.6s)
  ✓  7 e2e\core-pages.spec.ts:159:1 › Send Goods hero animates and stays local to the page (4.1s)

  7 passed (1.1m)
```

## Playwright a11y smoke

```text

> pryvo-web@0.1.0 test:a11y-smoke
> playwright test --config playwright.a11y.config.ts


Running 46 tests using 1 worker

  ✓   1 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, light, mobile (8.4s)
  ✓   2 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, light, desktop (5.8s)
  ✓   3 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, dark, mobile (5.1s)
  ✓   4 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: en, dark, desktop (4.9s)
  ✓   5 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, light, mobile (4.7s)
  ✓   6 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, light, desktop (4.9s)
  ✓   7 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, dark, mobile (4.9s)
  ✓   8 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ha, dark, desktop (4.8s)
  ✓   9 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, light, mobile (6.1s)
  ✓  10 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, light, desktop (5.5s)
  ✓  11 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, dark, mobile (5.7s)
  ✓  12 e2e\a11y-smoke.spec.ts:63:7 › home page passes axe WCAG AA: ar, dark, desktop (7.3s)
  ✓  13 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: en, mobile (2.1s)
  ✓  14 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: en, desktop (1.8s)
  ✓  15 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ha, mobile (1.5s)
  ✓  16 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ha, desktop (1.5s)
  ✓  17 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ar, mobile (1.5s)
  ✓  18 e2e\a11y-smoke.spec.ts:85:5 › CTA labels stay on one line and pages do not overflow: ar, desktop (1.4s)
  ✓  19 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: en, light, mobile (6.2s)
  ✓  20 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: en, light, desktop (4.2s)
  ✓  21 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: en, dark, mobile (3.4s)
  ✓  22 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: en, dark, desktop (3.6s)
  ✓  23 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ha, light, mobile (3.9s)
  ✓  24 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ha, light, desktop (3.6s)
  ✓  25 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ha, dark, mobile (4.1s)
  ✓  26 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ha, dark, desktop (3.6s)
  ✓  27 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ar, light, mobile (3.5s)
  ✓  28 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ar, light, desktop (3.6s)
  ✓  29 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ar, dark, mobile (3.7s)
  ✓  30 e2e\a11y-smoke.spec.ts:134:7 › stage 2b sections pass axe WCAG AA: ar, dark, desktop (3.7s)
  ✓  31 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: en, light, mobile (10.0s)
  ✓  32 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: en, light, desktop (9.2s)
  ✓  33 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: en, dark, mobile (9.1s)
  ✓  34 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: en, dark, desktop (10.4s)
  ✓  35 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ha, light, mobile (9.4s)
  ✓  36 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ha, light, desktop (9.2s)
  ✓  37 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ha, dark, mobile (9.7s)
  ✓  38 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ha, dark, desktop (9.8s)
  ✓  39 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ar, light, mobile (9.8s)
  ✓  40 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ar, light, desktop (8.8s)
  ✓  41 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ar, dark, mobile (8.8s)
  ✓  42 e2e\a11y-smoke.spec.ts:171:7 › stage 3a core pages pass axe WCAG AA: ar, dark, desktop (9.7s)
  ✓  43 e2e\a11y-smoke.spec.ts:196:5 › film and footer pass axe WCAG AA: en, light, mobile (2.9s)
  ✓  44 e2e\a11y-smoke.spec.ts:196:5 › film and footer pass axe WCAG AA: en, light, desktop (2.8s)
  ✓  45 e2e\a11y-smoke.spec.ts:196:5 › film and footer pass axe WCAG AA: en, dark, mobile (3.3s)
  ✓  46 e2e\a11y-smoke.spec.ts:196:5 › film and footer pass axe WCAG AA: en, dark, desktop (4.1s)

  46 passed (4.8m)
```
## Checks

```text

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
```
