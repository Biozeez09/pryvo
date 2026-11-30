# Stage 3B correction review

Branch: `stage/3b-content-pages`. Scope: visual simplification, footer, film loading, About evidence and verification. Owner About hero wiring was already committed as `3192eda` before this correction began, so it was preserved and not rewritten.

## 1. Pass or fail

| Check | Result |
| --- | --- |
| Image size and metadata policy | Pass |
| Lint, typecheck and unit tests | Pass |
| Static checks, dash check, claims and report integrity | Pass |
| Build and dependency audit | Pass |
| Accessibility, hero, interaction and core page browser suites | Pass |
| Lighthouse mobile lab run | Completed with documented Stage 3A regressions |
| Secret scan | CI gate present, local gitleaks absent |
| Review package | Pass |

The work is ready for owner review with one open performance item. Six pages with a Stage 3A baseline dropped by more than 5 lab points. Image payloads, decorative motifs and footer requests were reduced in this correction, and the remaining lab variance needs field measurement and owner review after launch. Nothing was pushed and `main` was not touched.

## 2. Raw output lines

Image sizes and metadata from the final processor run:

```text
every-empty-seat.jpg before=2851929 after=338466 compact=82679 metadata=EXIF,IPTC,XMP strategy=recompressed
the-whole-journey.jpg before=3603329 after=389598 compact=107068 metadata=EXIF,IPTC,XMP strategy=recompressed
how-work-bg1.jpg before=127662 after=127662 compact=112548 metadata=none strategy=kept original bytes
how-work-bg2.jpg before=62022 after=61900 compact=54994 metadata=EXIF strategy=stripped metadata in original bytes
how-work-bg3.jpg before=54440 after=54440 compact=50877 metadata=none strategy=kept original bytes
safety-and-trust-bg1.jpg before=62908 after=62908 compact=54523 metadata=none strategy=kept original bytes
safety-and-trust-bg2.jpg before=59629 after=59629 compact=58061 metadata=none strategy=kept original bytes
safety-and-trust-bg3.jpg before=48858 after=48858 compact=46161 metadata=none strategy=kept original bytes
about-bg1.jpg before=85258 after=85258 compact=84668 metadata=none strategy=kept original bytes
about-bg2.jpg before=45331 after=45331 compact=42271 metadata=none strategy=kept original bytes
files_over_1MB_done
```

Lint and typecheck:

```text
> eslint .
> tsc --noEmit
```

Unit tests and static checks:

```text
Test Files  4 passed (4)
Tests  12 passed (12)
check:i18n passed, 788 keys in each of 3 locales.
check:dashes passed. No en dashes or em dashes found.
check:rules passed. AGENTS.md contains 19 security rules and 7 design and process rules.
check:claims passed: 662 claims are registered across home, four core pages and seven Stage 3B pages.
PASS 3.35:1 (min 3) hero: accent word, desktop tier
PASS 3.37:1 (min 3) hero: accent word, tablet tier
PASS 3.74:1 (min 3) hero: accent word, portrait tier
Contrast check passed for 79 token pairs plus hero accent evidence.
check:report-placeholders passed. Checked 11 review document(s).
```

Build and audit:

```text
✓ Generating static pages using 1 worker (50/50) in 8.8s
found 0 vulnerabilities
```

Browser suites:

```text
58 passed (11.5m)
8 passed (1.1m)
21 passed (1.9m)
14 passed (2.1m)
```

Lighthouse and secret scan:

```text
Done running Lighthouse!
Dumping 14 reports to disk at C:\wamp64\www\pryvo\review\lighthouse...
Done writing reports to disk.
Wrote 14 Lighthouse reports, SUMMARY.md and docs/LIGHTHOUSE_REPORT.md.
| `/ar/` | 64 | 63 | -1 |
| `/en/` | 68 | 49 | -19 |
| `/en/about/` | new page | 66 | new |
| `/en/businesses/` | 78 | 44 | -34 |
| `/en/contact/` | new page | 72 | new |
| `/en/faq/` | new page | 87 | new |
| `/en/how-it-works/` | new page | 50 | new |
| `/en/operators/` | 71 | 50 | -21 |
| `/en/privacy/` | new page | 80 | new |
| `/en/safety/` | new page | 55 | new |
| `/en/send-goods/` | 71 | 52 | -19 |
| `/en/terms/` | new page | 81 | new |
| `/en/travel/` | 82 | 54 | -28 |
| `/ha/` | 67 | 25 | -42 |
gitleaks is not installed locally.
The CI secret scan runs the pinned gitleaks CLI on every pull request.
```

## 3. Page and slide evidence

| Page | Slides | Evidence |
| --- | ---: | --- |
| `/en/how-it-works/` | 3 | Existing three slide hero, pause control and reduced motion test pass |
| `/en/safety/` | 3 | Existing three slide hero, pause control and reduced motion test pass |
| `/en/about/` | 2 | `about-bg1.jpg` is first. `about-bg2.jpg` request starts after `loadEventEnd`. Crossfade duration is `1.35s`. Reduced motion holds the first slide |
| `/en/faq/` | 0 | Navy route hero band, no broken image request |
| `/en/contact/` | 0 | Navy route hero band, no broken image request |
| `/en/privacy/` | 0 | Navy route hero band, no broken image request |
| `/en/terms/` | 0 | Navy route hero band, no broken image request |

Owner evidence still outstanding is listed in section 7. `docs/LICENSES.md` has four About rows marked pending owner with source URL, licence, contributor, model release and real photograph confirmation outstanding. `docs/hero-contrast.json` records 16 slide samples. White `h1` contrast ranges from 8.49:1 to 11.55:1, above the 3:1 large text target.

## 4. Footer widths and alignment

The footer now has four equal columns: Move, On this page, Company and Legal. The logo, logo link, company block and description were removed. `footer.brandHome` was deleted in all three locales. `footerWhite` and `footerNavy` were removed from `src/config/brand-media.ts`. Original brand image files were not changed.

| Locale | Widths checked | Document overflow | Body overflow |
| --- | --- | --- | --- |
| `en` | 360, 390, 768, 1024, 1440 | <= 0px | <= 0px |
| `ha` | 360, 390, 768, 1024, 1440 | <= 0px | <= 0px |
| `ar` | 360, 390, 768, 1024, 1440 | <= 0px | <= 0px |

At 1440px the four heading tops are equal and `footer img` count is 0. The bottom bar keeps status, copyright, language switcher and theme toggle. Dashed route lines and nodes were removed from the footer, the inner page hero band, the home final CTA band, the film section, the 404 hero, the home about image overlay, the FAQ trust tile, the media placeholder and the extra line under core process steps. Process steps, timelines, roadmaps and checklists keep their route lines.

## 5. Film autoplay evidence

The film loads only when the section is within 600px of the viewport. It starts muted at 35 percent visibility, pauses offscreen and resumes on return unless the visitor paused it. A manual pause is respected. A retry button appears if playback is refused. Muting state is never stored.

```text
Film first view at 1440px loaded 5701632 bytes for advert-1080.webm
Film first view at 360px loaded 2074367 bytes for advert-540.webm
```

The browser test also confirms `data-film-state="playing"`, `video.paused === false`, `currentTime > 0.1`, `data-film-state="poster-offscreen"` after scrolling away, resume on return and unmute through the visible button. Under reduced motion the state is `poster-reduced-motion` and the play button is visible. The light island, caption slots, transcript, poster and three tier sources remain in `src/components/home/film.tsx`.

## 6. Files changed

```text
.github/workflows/ci.yml
README.md
docs/LIGHTHOUSE_REPORT.md
docs/MEDIA_TODO.md
docs/TRANSLATION_REVIEW.md
docs/decisions/0008-visual-simplification.md
docs/hero-contrast.json
docs/page-hero-images.json
docs/reviews/STAGE_2A_REVIEW.md
docs/reviews/STAGE_3B_FIX_REVIEW.md
docs/reviews/STAGE_3B_REVIEW.md
e2e/hero.spec.ts
e2e/interaction.spec.ts
messages/ar.json
messages/en.json
messages/ha.json
next.config.ts
package.json
playwright.a11y.config.ts
public/images/about-bg1-960.jpg
public/images/about-bg1.jpg
public/images/about-bg2-960.jpg
public/images/about-bg2.jpg
public/images/how-work-bg1-960.jpg
public/images/how-work-bg1.jpg
public/images/how-work-bg2-960.jpg
public/images/how-work-bg2.jpg
public/images/how-work-bg3-960.jpg
public/images/how-work-bg3.jpg
public/images/safety-and-trust-bg1-960.jpg
public/images/safety-and-trust-bg1.jpg
public/images/safety-and-trust-bg2-960.jpg
public/images/safety-and-trust-bg2.jpg
public/images/safety-and-trust-bg3-960.jpg
public/images/safety-and-trust-bg3.jpg
scripts/check-report-placeholders.mjs
scripts/lighthouse-report.mjs
scripts/optimize-page-images.mjs
scripts/review-pack.mjs
src/app/[locale]/layout.tsx
src/components/home/about.tsx
src/components/home/business.tsx
src/components/home/cta.tsx
src/components/home/faq.tsx
src/components/home/film.tsx
src/components/layout/footer.tsx
src/components/layout/route-progress.tsx
src/components/media/media-slot.tsx
src/components/media/video-player.tsx
src/components/pages/core-layouts.tsx
src/components/pages/not-found-content.tsx
src/components/pages/page-shell.tsx
src/config/brand-media.ts
src/config/media.generated.json
```

## 7. How to run, test and deferred rules

Run `npm ci`, copy `.env.example` to `.env.local`, then use `npm run dev` for local work. For speed checks use `npm run build` followed by `npm run preview`. The development indicator is disabled because it only reports first compile time.

Run the gate with these commands in order: `npm run images:page-heroes`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run check:i18n`, `npm run check:dashes`, `npm run check:rules`, `npm run check:claims`, `npm run check:contrast`, `npm run check:report-placeholders`, `npm run build`, `npm audit --audit-level=high`, `npm run test:a11y-smoke`, `npm run test:hero`, `npm run test:interaction`, `npm run test:core-pages`, `npm run lighthouse`, `npm run scan:secrets` and `npm run review:pack -- 3b-fix`.

Rules that need backend, hosting or owner action remain open. Postgres RLS, exact CORS origins, server validation, server role checks, stricter rate limits, upload validation, password hashing, webhook signatures, server permissions and CSP are outside this frontend stage. `composer audit` and the pull request security review belong to the backend repository. Rule 11 wording remains under ADR `0007` pending owner approval. The performance rule could not be fully applied at this stage. The six baseline pages listed in `docs/LIGHTHOUSE_REPORT.md` dropped by more than 5 mobile lab points. Image payloads, decorative motifs and footer requests were reduced, but a lab rerun may vary on this shared machine. Field measurement after launch is the remaining owner decision. Native Hausa and Arabic review, Nigerian lawyer review of Privacy and Terms, image source URL, licence, contributor, model release, real photograph confirmation and contact channels also remain owner decisions. No `.env` file, `media-source` content or `review` output was committed.
