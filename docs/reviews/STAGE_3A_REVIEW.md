# Stage 3A review: four core pages

Branch: `stage/3a-core-pages`
Base: `main` at `d75529a` (Stage 2B squash merge)
Date: 17 November 2026
Status: ready for owner review. No push, merge or change to `main` was made.

## What was delivered

### PART 0 policy, fixes and tooling

- Added `docs/decisions/0006-free-tooling-policy.md`, `docs/decisions/0007-rule-11-deferred.md` and `docs/TOOLING_COSTS.md`. Rule 11 wording was not changed in `AGENTS.md` or `docs/LOCKED_RULES.md`.
- `security-review.yml` is now manual `workflow_dispatch` only. It documents paid API credits and `CLAUDE_API_KEY` as an owner decision and does not run automatically.
- Added `semgrep.yml` with `security-audit`, `owasp-top-ten`, `javascript`, `typescript`, `react`, `nextjs`, metrics off, fail on findings and pinned `semgrep==1.145.0`.
- Added pinned open source gitleaks CLI in CI for full history scanning, with npm cache and `cancel-in-progress` concurrency. Playwright installs only Chromium.
- Added `scan:secrets` with a free Windows install hint, `winget install gitleaks`.
- Added the PR template checkbox for paid tools. CODEOWNERS now uses `@Biozeez09`.
- Operator types now use the approved seven categories in all locales and in the claims and translation review.
- Home FAQ now contains the twelve required questions in the required order.
- Added `NEXT_PUBLIC_ALLOW_INDEXING`, default `false`, with `noindex`, a disallowing `robots.txt` and an empty sitemap until launch.
- Added Lighthouse CI tooling and `docs/OWNER_DECISIONS.md`, generated from the claims register.

### Stage 3A pages

- `/operators`, `/travel`, `/send-goods` and `/businesses` are real pages in `en`, `ha` and `ar` instead of stubs.
- Each page has a dark navy hero band, breadcrumb, localized intro, one `h1` at the 48px and 54px page title style, a route motif, internal links and a closing call to action band.
- Each page uses at least two different layouts from bento grid, split, route timeline, checklist and comparison skeleton.
- Each page has a unique localized title and description, one `h2` per section and `aria-labelledby` on every section.
- The operator FAQ opens with mouse, Enter and Space.
- All undecided product promises remain Planned or Needs owner decision. No invented price, statistic, testimonial, partner logo, launch date or live booking claim was added.
- Image slots use translated alt text that describes the visible brand gradient fallback. No AI image, fake person, fake app screen or copyrighted image was added. No TEMP video frame was used on these pages.

## Files changed

The working tree contains the implementation and tooling described above. The key groups are:

- Page code: `src/app/[locale]/[page]/page.tsx`, `src/app/[locale]/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/lib/indexing.ts`, `src/components/pages/page-shell.tsx`, `src/components/pages/core-layouts.tsx`, `src/components/pages/operators-page.tsx`, `src/components/pages/travel-page.tsx`, `src/components/pages/send-goods-page.tsx`, `src/components/pages/businesses-page.tsx`, `src/components/ui/button.tsx`.
- Content: `messages/en.json`, `messages/ha.json`, `messages/ar.json`, `src/config/nav.ts`, `src/components/home/faq.tsx`, `src/components/home/operators.tsx`.
- Docs: `docs/CLAIMS_REGISTER.md`, `docs/OWNER_DECISIONS.md`, `docs/TRANSLATION_REVIEW.md`, `docs/TOOLING_COSTS.md`, `docs/LIGHTHOUSE_REPORT.md`, `docs/MODERN_JS_REPORT.md`, `docs/decisions/0006-free-tooling-policy.md`, `docs/decisions/0007-rule-11-deferred.md`, this report.
- Tooling and CI: `package.json`, `package-lock.json`, `.gitignore`, `.env.example`, `DEPLOYMENT.md`, `SECURITY.md`, `.github/CODEOWNERS`, `.github/pull_request_template.md`, `.github/workflows/ci.yml`, `.github/workflows/security-review.yml`, `.github/workflows/semgrep.yml`, `lighthouserc.json`, `playwright.core.config.ts`.
- Scripts: `scripts/build-claims-register.mjs`, `scripts/build-owner-decisions.mjs`, `scripts/build-translation-review.mjs`, `scripts/check-claims.mjs`, `scripts/lighthouse-report.mjs`, `scripts/check-modern-js.mjs`, `scripts/scan-secrets.mjs`, `scripts/review-pack.mjs`.
- Tests: `src/lib/home-claims.test.ts`, `e2e/a11y-smoke.spec.ts`, `e2e/interaction.spec.ts`, `e2e/core-pages.spec.ts`.

## Verification

All commands were run on Windows from the repository root.

| Check | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | Passed, 4 files and 12 tests |
| `npm run check:i18n` | Passed, 517 keys in each of 3 locales |
| `npm run check:dashes` | Passed, only the Next.js managed block in `AGENTS.md` was skipped |
| `npm run check:rules` | Passed, 19 security rules and 7 design and process rules |
| `npm run check:claims` | Passed, 389 claims across home and the four core pages |
| `npm run check:contrast` | Passed |
| `npm run build` | Passed, static export with 50 prerendered pages |
| `npm audit --audit-level=high` | Passed, 0 vulnerabilities |
| `npm run test:a11y-smoke` | Passed, 40 tests |
| `npm run test:hero` | Passed, 3 tests |
| `npm run test:interaction` | Passed, 9 tests |
| `npm run test:core-pages` | Passed, 5 tests |
| `npm run scan:secrets` | Reported gitleaks absent locally with the free install hint. CI runs the pinned CLI. |
| `semgrep --version` | Not installed locally. CI validates the pinned version and rulesets. |
| `npm run lighthouse` | Passed, 7 mobile reports in `review/lighthouse`, summary copied to `docs/LIGHTHOUSE_REPORT.md` |
| `npm run analyze:modern-js` | Passed, modern Chromium requested 0 of 1 nomodule scripts |

The core page browser tests cover one `h1` per page, unique localized titles and descriptions across all 12 page and locale combinations, breadcrumb navigation, in page anchors, internal links with no 404s, operator FAQ mouse and keyboard behaviour and `noindex` on every page. The accessibility suite covers four pages in `en`, `ha` and `ar`, light and dark, at 390px and 1440px.

## Performance

- Lighthouse accessibility and best practices scored 100 on all seven audited pages. Performance ranged from 64 to 82 on mobile lab throttling. SEO scored 69 because indexing is deliberately disabled before launch.
- Transferred JavaScript on the English home page in modern Chromium was 180,095 B, about 175.9 KiB. The earlier bundle analyzer figure was 210,582 B, about 205.6 KiB. The measures cover different chunk sets, so they are recorded separately in `docs/MODERN_JS_REPORT.md`.
- Modern Chromium did not request the single `nomodule` script referenced by the HTML. This confirms the legacy bundle is not downloaded by current browsers.
- The bundle size target from earlier stages remains unmet. This stage did not add a UI or state library.

## Claims, translations and media

- The claims register now holds 426 registered claims: 61 Published, 290 Planned, 72 Needs owner decision and 3 Draft translation.
- `docs/OWNER_DECISIONS.md` groups the 72 owner decisions with empty decision and date columns.
- `docs/TRANSLATION_REVIEW.md` was regenerated with 517 keys per locale and flags all Stage 3A money, verification, partner and RTL wording for native and legal review.
- No original logo, favicon or `media-source/` file was modified. `review/` and media sources remain gitignored.

## Rules that could not be fully applied at this stage

- Rule 11 remains manually deferred under ADR `0007` until the owner accepts the exception and provides `CLAUDE_API_KEY`. The locked rule text was not changed.
- Semgrep and gitleaks are not installed in this local environment. Both are configured in CI with pinned free open source CLIs. Local runs reported the free install hints rather than failing the build.
- Native Hausa and Arabic review and legal review of verification, payments, partner benefits and RTL layouts are still outstanding. All affected copy is marked Draft translation or Needs owner decision.
- Hero and advert media licence, source URL, contributor and model release are still unrecorded in `docs/LICENSES.md`. No new media was added that would close that gap.
- The overall JavaScript size target from earlier stages remains above target. No new dependency was added except `@lhci/cli` 0.16.1, which is Apache 2.0 and dev only.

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
npm run build
npm audit --audit-level=high
npm run test:a11y-smoke
npm run test:hero
npm run test:interaction
npm run test:core-pages
npm run lighthouse
npm run analyze:modern-js
npm run scan:secrets
npm run review:pack -- 3a
```

Static preview: `npm run preview`.
Regenerate derived docs: `npm run docs:claims-register`, `npm run docs:owner-decisions`, `npm run docs:translation-review`.

## Review package

`npm run review:pack -- 3a` builds a zip under `review/` with logs, key files, the file tree, changed files, this report, the new tooling and screenshot set. Screenshots are JPEG at quality 60 and cover all four pages full page in `en` and `ar`, light and dark, at 390px and 1440px, plus `ha` at 1440px light. The pack excludes videos, secrets, `.env` files, `media-source/` and Lighthouse raw reports.
