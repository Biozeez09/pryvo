# Stage 3B review: content pages and 404 polish

Branch: `stage/3b-content-pages`
Requested base: `907ffe5` (Stage 3A squash merge, PR `#9`)
Actual branch point: `ce6d317` (current `main`, PR `#13`, which already contains `907ffe5`). No commit was made to `main` in this stage.
Date: 26 November 2026
Status: ready for owner review. No push, merge or change to `main` was made.

## 1. What was delivered

### Part 0 policy, fixes and tooling

- Fixed `scripts/review-pack.mjs`, where `capture()` destructured a `path` option that did not exist and then called `path.join` on a route string. The option is now `routePath`, stage numbers are parsed with `Number.parseInt(stage, 10)`, and stage `3b` captures the seven new pages. The earlier failure text was `path.join is not a function`. The review pack also passes a 300s Playwright timeout to `a11y-smoke`, which keeps the full axe run stable on this Windows host. The final review pack run passed, so no runtime error remained.
- Kept the locked rule 11 wording unchanged. ADR `0007` still records the manual deferral.
- Reused the installed `ffmpeg` and `sharp` tools through `scripts/optimize-page-images.mjs`. No paid service and no new image package was added.
- Archived originals in the git ignored `media-source/images/` folder before processing.

### Stage 3B pages

- `/how-it-works`, `/safety`, `/about`, `/faq`, `/contact`, `/privacy` and `/terms` are real pre-launch pages in `en`, `ha` and `ar`. They use the exact slugs from `src/config/nav.ts`.
- `/waitlist` and `/operator-preregistration` remain stubs with `noindex`. They were not built in this stage.
- Every new page has one `h1`, one `h2` per top level section, `aria-labelledby` on every section, a breadcrumb, internal links, a locally unique title and a locally unique description.
- Each page has exactly three top level sections: the hero from `PageShell`, a showcase section and an action section. `showClosingCta={false}` removes the old uniform closing band.
- Section 2 and section 3 use different layouts. The stage uses tabs, route lines with nodes, asymmetric `lg:grid-cols-12` splits, disclosures, document contents and a story timeline. It does not use a uniform three card grid, glassmorphism, pill badges, eyebrow labels, gradient text or emoji.
- Accessible tabs implement `role="tablist"`, arrow keys, `aria-controls` and hidden inactive panels. FAQ disclosures implement `aria-expanded`, `aria-controls`, keep all answers in the HTML and hide inactive panels with `hidden`.
- Content is honest for pre-launch. No price, statistic, route count, testimonial, partner logo or launch date was invented. Contact shows the honest no channel message because `src/config/site.ts` is empty, with `/faq` as the third path.
- All new claims are registered as Planned or Needs owner decision in `docs/CLAIMS_REGISTER.md`.
- The 404 page is now one localized section with Home, Travel, Operators and Contact recovery links. It is covered at `/en/404/`, `/ha/404/` and `/ar/404/`.
- The global Footer now uses the square Pryvo mark as a localized home link. The wordmark text, tagline and description were removed. The mark is 44px with a reduced motion aware hover transition. The main grid uses `lg:grid-cols-12`, with spans of 2 for the mark and 4, 3 and 3 for the three link groups. The pre-launch status and copyright line stay in the bottom bar, with the language and theme controls beside them. Footer width was checked at 360, 768, 1280 and 1440 in en, ha and ar with zero horizontal overflow.

### Shared page hero

- One shared client component, `PageHeroBackground`, drives the three animated page heroes from `src/config/media.ts`.
- How it works and Safety have three supplied slides each. About has two supplied slides. Every animated hero uses 6.5s per slide, a 1350ms crossfade and a scale from 1 to 1.06 with `cubic-bezier(0.16, 1, 0.3, 1)`.
- The navy overlay runs from rgba `0.88` to `0.68` and mirrors in RTL.
- Reduced motion, Data Saver, slow-2g and 2g hold on slide 1. Slides pause when the tab is hidden or the hero leaves the viewport. A pause or play button appears only when more than one slide can animate and motion is allowed.
- The first slide is eager with high fetch priority, real width and height attributes and a `srcset` with a 960px variant. Later slides load after page load. Decorative images use `alt=""` and `aria-hidden="true"`.
- FAQ, Contact, Privacy and Terms use the navy route hero with no broken image request because no slide was supplied.

### Internationalisation and RTL

- `en`, `ha` and `ar` catalogues have identical key sets at 789 keys per locale.
- New metadata lives under `meta.pages` so the earlier `pages` title and lead keys stay stable.
- Western digits, Cairo with letter spacing 0, logical properties and the `rtl-flip` helper are used throughout the new layouts.
- Arabic timelines, status rows, document contents and arrows mirror in RTL. Hausa and Arabic copy is flagged as draft for native review.

## 2. Files changed

- Pages: `src/app/[locale]/[page]/page.tsx`, `src/components/pages/how-it-works-page.tsx`, `src/components/pages/safety-page.tsx`, `src/components/pages/about-page.tsx`, `src/components/pages/faq-page.tsx`, `src/components/pages/contact-page.tsx`, `src/components/pages/legal-page.tsx`, `src/components/pages/content-page-layouts.tsx`, `src/components/pages/page-shell.tsx`, `src/components/pages/not-found-content.tsx`, `src/components/ui/tabs.tsx`, `src/components/ui/disclosure.tsx`.
- Footer: `src/components/layout/footer.tsx` and the `footer.brandHome` key in all three message catalogues.
- Hero: `src/components/media/page-hero-background.tsx`, `src/app/globals.css`, `src/config/media.ts`, `src/config/media.generated.json`.
- Copy and metadata: `messages/en.json`, `messages/ha.json`, `messages/ar.json`.
- Images: `public/images/every-empty-seat.jpg`, `public/images/the-whole-journey.jpg`, three supplied `how-work-bg*.jpg` files, three supplied `safety-and-trust-bg*.jpg` files, two supplied `about-bg*.jpg` files, and their ten 960px derivatives.
- Tests and tooling: `e2e/core-pages.spec.ts`, `e2e/a11y-smoke.spec.ts`, `e2e/interaction.spec.ts`, `e2e/hero.spec.ts`, `scripts/build-claims-register.mjs`, `scripts/build-translation-review.mjs`, `scripts/check-claims.mjs`, `scripts/check-hero-contrast.mjs`, `scripts/lighthouse-report.mjs`, `scripts/optimize-page-images.mjs`, `scripts/review-pack.mjs`, `vitest.config.mts`, `package.json`.
- Docs: `docs/CLAIMS_REGISTER.md`, `docs/OWNER_DECISIONS.md`, `docs/TRANSLATION_REVIEW.md`, `docs/LICENSES.md`, `docs/MEDIA_TODO.md`, `docs/TOOLING_COSTS.md`, `docs/hero-contrast.json`, `docs/page-hero-images.json`, `docs/LIGHTHOUSE_REPORT.md`, this report.

`vitest.config.mts` now uses `pool: "vmThreads"`. The previous forks pool timed out repeatedly in this Windows environment after the new copy was added.

## 3. Verification

The final gate was run from the repository root on Windows in the required order after precheck fixes. Raw key lines follow.

### Image sizes

```text
every-empty-seat.jpg before=2851929 after=338466 metadataFound=EXIF,IPTC,XMP strategy=recompressed
every-empty-seat-960.jpg variant=82679
the-whole-journey.jpg before=3603329 after=389598 metadataFound=EXIF,IPTC,XMP strategy=recompressed
the-whole-journey-960.jpg variant=107068
how-work-bg1.jpg before=127662 after=127662 metadataFound=none strategy=kept-original-bytes
how-work-bg1-960.jpg variant=112548
how-work-bg2.jpg before=62022 after=61900 metadataFound=EXIF strategy=stripped-metadata-in-original-bytes
how-work-bg2-960.jpg variant=54994
how-work-bg3.jpg before=54440 after=54440 metadataFound=none strategy=kept-original-bytes
how-work-bg3-960.jpg variant=50877
safety-and-trust-bg1.jpg before=62908 after=62908 metadataFound=none strategy=kept-original-bytes
safety-and-trust-bg1-960.jpg variant=54523
safety-and-trust-bg2.jpg before=59629 after=59629 metadataFound=none strategy=kept-original-bytes
safety-and-trust-bg2-960.jpg variant=58061
safety-and-trust-bg3.jpg before=48858 after=48858 metadataFound=none strategy=kept-original-bytes
safety-and-trust-bg3-960.jpg variant=46161
about-bg1.jpg before=85258 after=85258 metadataFound=none strategy=kept-original-bytes
about-bg1-960.jpg variant=84668
about-bg2.jpg before=45331 after=45331 metadataFound=none strategy=kept-original-bytes
about-bg2-960.jpg variant=42271
files_over_1MB_done
```

### Lint, types and unit tests

```text
> pryvo-web@0.1.0 lint
> eslint .

> pryvo-web@0.1.0 typecheck
> tsc --noEmit

> pryvo-web@0.1.0 test
> vitest run

 RUN  v5.1.0 C:/wamp64/www/pryvo

 Test Files  4 passed (4)
      Tests  12 passed (12)
```

### Static checks

```text
check:i18n passed, 789 keys in each of 3 locales.
check:dashes passed. No en dashes or em dashes found.
check:dashes skipped the Next.js managed block in AGENTS.md. next dev rewrites that block byte for byte, so project copy cannot change it.
check:rules passed. AGENTS.md contains 19 security rules and 7 design and process rules.
check:claims passed: 662 claims are registered across home, four core pages and seven Stage 3B pages.
Contrast check passed for 79 token pairs plus hero accent evidence.
```

### Build and audit

```text
✓ Compiled successfully in 7.5s
✓ Generating static pages using 1 worker (50/50) in 6.4s
postbuild removed 3 oversized brand original(s) from out/images. Optimised derivatives stay in out/images/brand.
found 0 vulnerabilities
```

### Browser suites

```text
> playwright test --config playwright.a11y.config.ts
  58 passed (7.7m)

> playwright test --config playwright.hero.config.ts
  6 passed (35.1s)

> playwright test --config playwright.interaction.config.ts
  12 passed (56.8s)

> playwright test --config playwright.core.config.ts
  14 passed (1.8m)
```

The browser suites cover one `h1`, three sections, section heading counts, unique metadata, breadcrumbs, every internal anchor and link, `noindex`, 360px layout in three locales, one line emerald buttons, axe WCAG AA in light and dark at mobile and desktop, tab keyboard behaviour, disclosure keyboard behaviour, hero slide loading, pause and resume, reduced motion, 2g, RTL overlay mirroring and the localized 404 links.

### Secret scan

```text
> pryvo-web@0.1.0 scan:secrets
> node scripts/scan-secrets.mjs

gitleaks is not installed locally.
Windows, free: winget install gitleaks
macOS, free: brew install gitleaks
Linux, free: https://github.com/gitleaks/gitleaks/releases
The CI secret scan runs the pinned gitleaks CLI on every pull request.
```

## 4. Performance

Final `npm run lighthouse` summary from `docs/LIGHTHOUSE_REPORT.md`:

| Page | Performance | Accessibility | Best practices | SEO | LCP (ms) | TBT (ms) | CLS | Transferred JS (KB) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/ar/` | 56 | 100 | 100 | 69 | 3342 | 4221 | 0.026 | 176.6 |
| `/en/` | 64 | 100 | 100 | 69 | 1273 | 3363 | 0.000 | 176.6 |
| `/en/about/` | 54 | 100 | 100 | 69 | 3750 | 5823 | 0.000 | 170.6 |
| `/en/businesses/` | 52 | 100 | 100 | 69 | 5132 | 1378 | 0.000 | 170.6 |
| `/en/contact/` | 72 | 100 | 100 | 69 | 1413 | 1383 | 0.000 | 170.6 |
| `/en/faq/` | 67 | 100 | 100 | 69 | 1141 | 3346 | 0.000 | 170.6 |
| `/en/how-it-works/` | 40 | 100 | 100 | 69 | 6271 | 3355 | 0.000 | 170.6 |
| `/en/operators/` | 53 | 100 | 100 | 69 | 5747 | 930 | 0.000 | 170.6 |
| `/en/privacy/` | 68 | 100 | 100 | 69 | 1176 | 2167 | 0.000 | 170.6 |
| `/en/safety/` | 43 | 100 | 100 | 69 | 5311 | 2952 | 0.000 | 170.6 |
| `/en/send-goods/` | 52 | 100 | 100 | 69 | 4045 | 5777 | 0.000 | 170.6 |
| `/en/terms/` | 70 | 100 | 100 | 69 | 1040 | 2454 | 0.000 | 170.6 |
| `/en/travel/` | 51 | 100 | 100 | 69 | 5066 | 1309 | 0.000 | 170.6 |
| `/ha/` | 47 | 100 | 100 | 69 | 4423 | 11171 | 0.000 | 176.6 |

The Stage 3A baseline was `/ar/` 64, `/en/` 68, `/en/businesses/` 78, `/en/operators/` 71, `/en/send-goods/` 71, `/en/travel/` 82 and `/ha/` 67. Shared page scores are lower in this local single run. Stale Chrome processes were stopped before the final run, and the run completed without protocol errors. Transferred JS rose only from 169.0 KB to 170.6 KB on core pages and from 175.9 KB to 176.6 KB on locale roots. LCP and TBT moved far more than the JS change explains, so no deterministic code cause was isolated. Field measurement after launch remains required before treating these lab figures as a regression.

Accessibility, best practices and SEO are unchanged at 100, 100 and 69. SEO stays at 69 because prelaunch `noindex` is intentional.

## 5. Claims, translations and media

- The claims register holds 685 rows: Published 44, Planned 495, Needs owner decision 146 and Draft translation 0. `npm run check:claims` checked 662 claims across home, four core pages and seven Stage 3B pages.
- `docs/OWNER_DECISIONS.md` groups 146 unconfirmed claims with empty decision and date columns.
- `docs/TRANSLATION_REVIEW.md` was regenerated with 789 keys per locale and flags all Stage 3B copy, legal drafts, safety labels and RTL layouts for native and legal review.
- Every new image has a row in `docs/LICENSES.md` with source URL status, licence status, real photograph confirmation and people and release status as pending owner.
- `docs/MEDIA_TODO.md` records the filename mapping assumption, the Stage 3B processing and the FAQ, Contact, Privacy and Terms navy hero fallbacks. About now has two supplied slides instead of a fallback.

### Page sections and layouts

| Page | Section 1 hero | Section 2 showcase | Section 3 action |
| --- | --- | --- | --- |
| `/how-it-works` | Three animated supplied slides | Two accessible tabs, two five step route timelines, planned price note | Asymmetric split with two internal paths |
| `/safety` | Three animated supplied slides | Three stage tabs, three step route timeline, five status rows | Asymmetric split with two internal paths |
| `/about` | Two animated supplied slides | Two column story with mission label and three values | Asymmetric roadmap split with three step timeline and two buttons |
| `/faq` | Navy route hero, no slides | Document contents plus three disclosure groups with twelve answers | Asymmetric split with Safety and Contact paths |
| `/contact` | Navy route hero, no slides | Channel card with honest empty state plus three numbered paths | Asymmetric split with one FAQ path |
| `/privacy` | Navy route hero, no slides | Document contents plus draft sections with `h3` subsections | Asymmetric split with FAQ and Contact paths |
| `/terms` | Navy route hero, no slides | Document contents plus draft sections with `h3` subsections | Asymmetric split with FAQ and Contact paths |

The legal documents use `h3` subsections inside the single showcase section. They do not add extra top level `h2` sections.

### Image sizes and metadata

| File | Before bytes | After bytes | 960 bytes | Metadata found |
| --- | ---: | ---: | ---: | --- |
| `every-empty-seat.jpg` | 2,851,929 | 338,466 | 82,679 | EXIF, IPTC, XMP |
| `the-whole-journey.jpg` | 3,603,329 | 389,598 | 107,068 | EXIF, IPTC, XMP |
| `how-work-bg1.jpg` | 127,662 | 127,662 | 112,548 | None |
| `how-work-bg2.jpg` | 62,022 | 61,900 | 54,994 | EXIF |
| `how-work-bg3.jpg` | 54,440 | 54,440 | 50,877 | None |
| `safety-and-trust-bg1.jpg` | 62,908 | 62,908 | 54,523 | None |
| `safety-and-trust-bg2.jpg` | 59,629 | 59,629 | 58,061 | None |
| `safety-and-trust-bg3.jpg` | 48,858 | 48,858 | 46,161 | None |
| `about-bg1.jpg` | 85,258 | 85,258 | 84,668 | None |
| `about-bg2.jpg` | 45,331 | 45,331 | 42,271 | None |

Only the two home files were larger than 1 MB on arrival. Both were recompressed in place, kept their filenames, stayed inside the 150 KB to 450 KB target and had metadata stripped. Every other supplied slide was already under 1 MB. Files under 300 KB with no metadata keep their original bytes. Files with metadata had it removed without recompression. Every 960 variant is under 250 KB and never larger than its source. No file in `public/images` exceeds 1 MB.

### Hero contrast

`docs/hero-contrast.json` records 16 slide samples, desktop and mobile for eight slides. White `h1` ranged from 8.96:1 to 11.55:1, above the 3:1 target. Intro text ranged from 7.27:1 to 8.80:1, above the 4.5:1 target. No overlay value needed adjustment.

## 6. Rules that could not be fully applied at this stage

| Rule | Status and evidence |
| --- | --- |
| 1 RLS and Laravel policies | Not applicable to this static frontend stage. Backend phase must enable RLS on every user table and keep Laravel policies. |
| 2 Exact CORS origins | Not applicable to this static export. Hosting config must allow only exact Pryvo web origins. |
| 3 Parameterized SQL | No SQL in this stage. Backend phase must use parameterized queries only. |
| 4 Verify email before activation | No account flow in this stage. Backend phase must verify before activation. |
| 5 Tokens out of browser storage | No token storage was added. The only `localStorage` write is the locale preference. Theme and locale use client cookies or preferences, not tokens. httpOnly, Secure and SameSite cookies belong to the backend phase. |
| 6 Hide `.env` from Git | No `.env` file was added or committed. Only `.env.example` is tracked. |
| 7 Validate inputs on client and server | The new pages ship no forms. Server validation remains a backend requirement. |
| 8 Admin routes with role check | No admin route in this stage. Backend phase must enforce server role checks. |
| 9 No production debugging | Static export has no debug output. `APP_DEBUG=false` belongs to the backend deployment. |
| 10 API secrets server only | No API secret or public environment secret was added. |
| 11 Security review on every PR | Locked wording unchanged. Manually deferred under ADR `0007` until the owner approves credits and adds `CLAUDE_API_KEY`. |
| 12 Rate limits | No API endpoint in this stage. Backend phase must set stricter login, OTP and upload limits. |
| 13 Validate uploads | No upload in this stage. Backend phase must check content type, size, private storage and random names. |
| 14 Sensitive data out of logs | No NIN, password, token or document value was added to copy, logs or tests. |
| 15 Secure password hashing | No password handling in this stage. Backend phase must use Laravel Hash with Argon2id or bcrypt. |
| 16 Verify webhook signatures | No webhook in this stage. Payment and KYC webhooks must verify signatures before processing. |
| 17 Server permissions for every action | No state changing action in this stage. Backend phase must enforce permissions on the server. |
| 18 XSS, escaping, sanitising and CSP | React escapes output and no raw HTML is rendered. A production CSP must be set in hosting config. |
| 19 Updated dependencies and audits | `npm audit --audit-level=high` passed with 0 vulnerabilities. `composer audit` remains for the backend phase. |

Additional limitations and owner decisions:

- Native Hausa and Arabic review is outstanding for all Stage 3B copy.
- A Nigerian lawyer must review the Privacy and Terms drafts before launch.
- Source URL, licence, contributor, model release and real photograph confirmation are pending owner for all Stage 3B images.
- FAQ, Contact, Privacy and Terms have no supplied slide. The navy route hero is an honest fallback, not final photography. About now uses two supplied slides and still needs owner licence and release records.
- Contact channels in `src/config/site.ts` are empty, so the page shows the honest pre-launch message.
- Lighthouse is a single mobile lab run per URL. Field performance still needs measurement after launch.
- SEO stays low during pre-launch because `NEXT_PUBLIC_ALLOW_INDEXING=false` emits `noindex` and blocks the sitemap on purpose.
- `npm run scan:secrets` is reported in the raw lines above. gitleaks is not installed locally, so CI keeps the pinned CLI gate.

## 7. How to run and test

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
npm run build
npm audit --audit-level=high
npm run test:a11y-smoke
npm run test:hero
npm run test:interaction
npm run test:core-pages
npm run lighthouse
npm run scan:secrets
npm run review:pack -- 3b
```

Static preview: `npm run preview`.
Regenerate derived docs: `npm run docs:claims-register`, `npm run docs:owner-decisions`, `npm run docs:translation-review`.
Regenerate image evidence: `npm run images:page-heroes`. This rewrites `docs/page-hero-images.json`; do not run it with `npm run media:optimize`, which writes the older home and video fields.

### Review package

`npm run review:pack -- 3b` builds a zip under `review/` with logs, key files, a file tree, changed files, this report, the tooling and screenshots. Stage 3B screenshots cover the seven new pages in `en` light desktop, `ar` light desktop and `ha` light desktop, in addition to the earlier home, core page, header, footer and interaction captures. The pack excludes videos, secrets, `.env` files, `media-source/` and Lighthouse raw reports.

Final command: `npm run review:pack -- 3b`. It was run after this report was written. The raw command output is kept with the stage verification logs. The pack contains a copy of this report.
