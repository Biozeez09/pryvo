# Stage 1 review

Stage 1 correction 2: wire the supplied hero footage at full resolution, add a true portrait cut, rebuild the language switcher, optimise the brand files, add an accessibility smoke gate and document the remaining licence blocker. Stop before Stage 2.

Status: ready for design and engineering review. All automated checks pass. The hero licence and model release record is still pending, so the hero is not ready for production approval.

## 1. Pass and fail

| Check                   | Command                    | Result | Evidence                                                                 |
| ----------------------- | -------------------------- | ------ | ------------------------------------------------------------------------ |
| Lint                    | `npm run lint`             | PASS   | No ESLint errors or warnings                                             |
| Typecheck               | `npm run typecheck`        | PASS   | `tsc --noEmit` completed with no errors                                  |
| Unit tests              | `npm run test`             | PASS   | 3 files, 9 tests, including 4 language switcher cases                    |
| Translation parity      | `npm run check:i18n`       | PASS   | 101 keys in each of en, ha and ar                                        |
| Dash rule               | `npm run check:dashes`     | PASS   | No en or em dashes in project copy. See the note below                   |
| Production build        | `npm run build`            | PASS   | 49 static pages exported, 3 oversized brand originals removed from `out` |
| Dependency audit        | `npm audit --audit-level=high` | PASS   | 0 vulnerabilities                                                        |
| Accessibility smoke     | `npm run test:a11y-smoke`  | PASS   | 12 of 12 axe WCAG AA runs passed                                         |

Dash note: the dash check skips the Next.js managed block in `AGENTS.md`, because `next dev` rewrites that block byte for byte and restores the em dashes. Every authored file, message and document passes with no dashes. The check prints the skipped block so the exception is visible, not silent. This is the only rule that could not be fully applied to vendor generated text.

## 2. Changes in this correction

### A. Hero media at full resolution

| Item                     | Before                                  | After                                                       |
| ------------------------ | --------------------------------------- | ----------------------------------------------------------- |
| Source inspection        | Recorded as 960x540                     | 1920x1080, 30fps, 18.933 seconds, no audio stream            |
| Desktop video            | 960x540, 1.16 MB MP4 and 941.4 KB WebM  | 1920x1080, 4,138,440 B MP4 and 3,086,077 B WebM              |
| Portrait video           | 768x432 used for mobile                 | 540x960 true 9:16 centre crop, 696,758 B MP4 and 815,189 B WebM |
| Desktop poster           | 960x540, 28.0 KB                        | 1920x1080 WebP, 102,186 B                                   |
| Portrait poster          | 768x432, 17.3 KB                        | 540x960 WebP, 29,932 B                                      |
| Source of truth          | Dimensions duplicated in `media.ts`     | `src/config/media.generated.json`, written by the optimiser  |

- `scripts/optimize-hero-media.mjs` now reads the real source with ffprobe, writes a landscape pair at the source resolution and a portrait pair cropped to 9:16. It never upscales and never edits `media-source/`.
- The portrait focus point is configurable with `--focus=` or `HERO_PORTRAIT_FOCUS`, default 0.5. `focusX` is recorded in the manifest.
- `src/config/media.ts` imports the generated manifest and exposes `heroLandscapeQuery` and `heroPortraitQuery`.
- `src/components/media/hero-video.tsx` subscribes to `(orientation: portrait)` and swaps poster and video sources at runtime. It keeps the existing Data Saver, slow connection, reduced motion, off screen pause and pause and play behaviour.
- `src/app/[locale]/page.tsx` preloads the correct poster by orientation and passes both posters to the hero.

### B. Language switcher

`src/components/layout/language-switcher.tsx` is no longer a `role="listbox"` control.

- It is a `<nav aria-label="Language">` containing a disclosure button and a list of real locale anchor links built with next-intl `Link`, so each entry has a crawlable `href`, `lang` and `hreflang`.
- The button exposes `aria-expanded`, `aria-controls` and an accessible name that includes the current locale, for example "Select language: English".
- Escape closes the menu and returns focus to the button. Tab moves through the links in order. An outside pointer down closes the menu.
- The selected locale is marked with `aria-current` and a check icon. The choice is written to the non-sensitive `pryvo-locale` localStorage key before navigation.
- The `tone` prop supports light and dark surfaces. The `menuPlacement` prop keeps the menu above the trigger in the mobile sheet and footer.
- The component is used in the header on desktop, in the mobile menu sheet and in the footer. Arabic renders right to left with logical `end` positioning.
- `src/components/layout/language-switcher.test.tsx` covers open and links, Escape with focus return, keyboard open and Tab order, and outside click plus stored preference.

### C. Brand optimisation

`scripts/optimize-brand-images.mjs` reads the supplied artwork and writes derivatives without redrawing, recolouring or distorting it. The originals are unchanged.

| Asset          | Original bytes | Served bytes | Saving |
| -------------- | -------------- | ------------ | ------ |
| Header logo    | 123,188        | 10,636       | 91.4%  |
| Footer logo    | 136,999        | 16,282       | 88.1%  |
| Favicon source | 222,871        | 13,549 ICO   | 93.9%  |

- Header logo: 295x64 WebP at 2x the 32px display height. Footer logo: 380x263 WebP at 2x the 190px display width.
- Favicon ICO holds 16, 32 and 48px. Apple touch is 180x180 PNG. Manifest icons are 192x192 and 512x512 PNG.
- `src/config/brand.generated.json` records the real dimensions and bytes. `src/config/media.ts` reads it and refuses to start if the 192 or 512 icon is missing.
- `src/app/[locale]/layout.tsx` wires the favicon, Apple touch icon, manifest and the 512px logo used in JSON-LD. `public/site.webmanifest` lists the 192 and 512 icons.
- The header and footer use the WebP derivatives through `media.logos`.
- The 4801x4801 original is never served in production. `scripts/clean-brand-originals.mjs` runs as `postbuild` and removes the three originals from `out/images`. `public/.htaccess` line 38 denies them as a second layer.

### D. Alt text and accessible labels

The hero strings avoid unconfirmed places, person types and claims. These are the exact strings for confirmation:

| Key                | Locale | String                                                             |
| ------------------ | ------ | ------------------------------------------------------------------ |
| `media.heroPoster` | en     | Still image from the background video at the top of the home page  |
| `media.heroPoster` | ha     | Hoto a tsaye daga bidiyon baya a saman shafin gida                  |
| `media.heroPoster` | ar     | صورة ثابتة من الفيديو الخلفي في أعلى الصفحة الرئيسية                |
| `media.heroVideo`  | en     | Background video at the top of the home page                       |
| `media.heroVideo`  | ha     | Bidiyon baya a saman shafin gida                                   |
| `media.heroVideo`  | ar     | فيديو خلفي في أعلى الصفحة الرئيسية                                 |

If a reviewer confirms a place or person type, update all three locales in the same change and run `npm run check:i18n`.

### E. Licence record and release gate

- `docs/LICENSES.md` now lists every served brand derivative alongside the supplied originals, the source clip, all six hero derivatives and the review screenshots.
- It adds a tick box pre-launch gate covering source, licence, territories, editing rights, model releases, property releases, endorsement risk and portrait composition.
- It records the actual source inspection and crop behaviour, including the `--focus` option.
- `docs/MEDIA_TODO.md`, `docs/MEDIA_GUIDE.md` and `README.md` now match the real dimensions, file names and delivered brand exports.

### F. Accessibility smoke gate

- `playwright.a11y.config.ts` runs `e2e/a11y-smoke.spec.ts` against an existing base URL or a local dev server.
- The spec covers English, Hausa and Arabic, light and dark mode, and 390x844 and 1440x900, for 12 runs.
- It runs axe with `wcag2a`, `wcag2aa`, `wcag21a` and `wcag21aa`, and reports the rule id, help URL and failing selector for any violation.
- The check loads with `waitUntil: "load"` rather than `networkidle`, because the hero media keeps connections open and made the first cold run flaky.

### G. Review package

`scripts/review-pack.mjs` now:

- Runs the axe smoke test against the exported `out` directory and saves the full log as `checks/a11y-smoke.txt`.
- Copies `playwright.a11y.config.ts`, `e2e/`, `public/site.webmanifest`, `docs/LICENSES.md` and the new scripts into key files.
- Reports desktop and portrait hero sizes, and brand original versus served sizes, in `checks/bundle-size.txt`.
- Opens the language menu screenshot by waiting for a real locale link inside the language navigation, not a listbox.
- Keeps the 15MB zip limit, the secret scan and the video and `.env` exclusions.

The delivered package is `review/stage-1-review.zip`: under 1 MB compressed, 106 files, 14 screenshots and 8 passing check logs.

## 3. Hero overlay contrast evidence

The overlay values live in `src/app/globals.css` and are exposed as CSS variables at lines 55 to 68. Desktop runs from 0.88 on the text edge to 0.62 on the far edge. Arabic mirrors the gradient so the strong stop stays under the text. Mobile runs vertically from 0.88 at the top to 0.62 at the bottom.

Each generated poster was sampled in the band where the headline and body copy sit, across both text directions, applying the local overlay alpha per pixel. This is stricter than checking the flat 0.88 stop.

| Poster            | Brightest sampled pixel | Worst headline | Worst body (85% white) |
| ----------------- | ----------------------- | -------------- | ---------------------- |
| Desktop 1920x1080 | 225, 226, 219           | 7.00:1         | 5.61:1                 |
| Portrait 540x960  | 236, 241, 237           | 5.96:1         | 4.85:1                 |

Both posters pass WCAG AA for normal text at 4.5:1. Large headline text also passes the 3:1 threshold with margin. Re-run this check if the clip, the poster time or the overlay variables change.

## 4. Console, source maps, CSP and security headers

| Requirement                        | Status | Reference                                                                 |
| ---------------------------------- | ------ | ------------------------------------------------------------------------- |
| Remove console calls in production | Done   | `next.config.ts` lines 15 to 17 set `removeConsole` when `NODE_ENV` is production |
| Disable production browser source maps | Done | `next.config.ts` line 14 sets `productionBrowserSourceMaps: false`        |
| Content Security Policy            | Done   | `public/.htaccess` line 65 sets `default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `img-src 'self' data:`, `media-src 'self'`, `font-src 'self'`, `connect-src 'self'`, `manifest-src 'self'`, `worker-src 'self'` and `upgrade-insecure-requests` |
| HSTS                               | Done   | `public/.htaccess` line 59                                                |
| MIME sniffing blocked              | Done   | `public/.htaccess` line 60                                                |
| Referrer policy                    | Done   | `public/.htaccess` line 61                                                |
| Frame embedding blocked            | Done   | `public/.htaccess` line 62                                                |
| Permissions policy                 | Done   | `public/.htaccess` line 64                                                |
| Oversized brand originals blocked  | Done   | `public/.htaccess` line 38 and `scripts/clean-brand-originals.mjs`         |
| Dotfiles blocked                   | Done   | `public/.htaccess` lines 32 to 34                                         |
| HTTPS forced                       | Done   | `public/.htaccess` lines 13 to 16                                         |

`style-src` and `script-src` keep `'unsafe-inline'` because the static export inlines the theme bootstrap and the JSON-LD block. This is documented in `SECURITY.md` and should be tightened with hashes or a nonce when the hosting setup allows it.

## 5. Security compliance

| Rule                                                    | Stage 1 status                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Row Level Security on every user data table          | Not applicable yet. There is no database, API or user data in this static stage. The rule remains a hard requirement for the backend phase.                                                                                                                                       |
| 2. Tight CORS with exact Pryvo origins                  | Not applicable yet. There is no API. The static site makes no cross origin requests and adds no wildcard CORS header. The backend must allow only the exact Pryvo web origins.                                                                                                    |
| 3. Parameterized SQL only                               | Not applicable yet. The repository contains no SQL.                                                                                                                                                                                                                               |
| 4. Verify email before an account becomes active        | Not applicable yet. There are no accounts or sign up flow. Scheduled for the account phase.                                                                                                                                                                                       |
| 5. No tokens in localStorage or sessionStorage          | Compliant for current scope. No auth token is stored. Only the non-sensitive theme and `pryvo-locale` preference are stored. Auth cookies must be httpOnly, Secure and SameSite when accounts arrive.                                                                             |
| 6. Hide .env files from Git                             | Compliant. `.gitignore` blocks `.env` and `.env.*` and keeps `.env.example`. Verified `.env.example` contains public values only.                                                                                                                                                 |
| 7. Validate every form input on client and server       | Not applicable yet. There are no forms or mutations. The contact and submit flows arrive in a later stage and must validate on both sides.                                                                                                                                        |
| 8. Authenticate and role check admin routes             | Not applicable yet. There are no admin routes.                                                                                                                                                                                                                                    |
| 9. Disable debugging in production                      | Compliant for the static stage. The build is a production Next.js export with no debug panel and no stack traces exposed to visitors. There is no `APP_DEBUG` setting because Laravel is not part of this repo.                                                                   |
| 10. API secrets stay server side                        | Compliant. No API secret exists in the repo or in public environment variables. `.env.example` documents only public values.                                                                                                                                                      |
| 11. Run the security review on every pull request       | Compliant. `.github/workflows/security-review.yml` runs `anthropics/claude-code-security-review` on every pull request and reads `CLAUDE_API_KEY` from repository secrets.                                                                                                        |
| 12. Rate limit requests, stricter on login, OTP, upload | Not applicable yet. There are no server endpoints. This is a launch blocker for the backend phase.                                                                                                                                                                                |
| 13. Validate uploads by content, size and private path  | Not applicable yet. There is no upload feature. The media optimiser is a local developer script and does not accept user uploads.                                                                                                                                                 |
| 14. Keep sensitive data out of logs                     | Compliant for current scope. The site has no user data or server logging. The review pack scans text files for secret-like values and aborts before zipping.                                                                                                                      |
| 15. Hash passwords with Argon2id or bcrypt              | Not applicable yet. There is no authentication or password storage.                                                                                                                                                                                                               |
| 16. Verify webhook signatures                           | Not applicable yet. There are no webhooks.                                                                                                                                                                                                                                        |
| 17. Enforce permissions on the server                   | Not applicable yet. There are no actions or protected resources. Hiding UI must never replace a server check when actions arrive.                                                                                                                                                 |
| 18. Block XSS, escape output, sanitize HTML, set CSP    | Compliant for current scope. React escapes normal output. The only raw HTML is JSON-LD through `safeJsonLd`, which escapes `<`. `public/.htaccess` sets a Content Security Policy, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and HSTS. |
| 19. Keep dependencies updated and audit them            | Compliant for this stage. Next.js, React and tooling are pinned. CI and the review pack run `npm audit --audit-level=high`. The `minimatch` override pins a safe version. Current audit reports 0 vulnerabilities.                                                               |

Rules marked not applicable are not waived. They become active requirements as soon as the matching feature exists. The report does not claim backend security that has not been built.

## 6. Design and content compliance

| Rule                                                | Status                                                                                                                                                                                                                       |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No em dashes or en dashes anywhere                  | Compliant for authored copy and content. The Next.js managed block in `AGENTS.md` is skipped because `next dev` rewrites it with em dashes. The check prints this exception. See section 1.                                  |
| No badge or label on the hero                       | Compliant. The hero has a heading, one paragraph, two buttons and the media control only. No eyebrow or badge.                                                                                                               |
| Restrained colour, neutral base with one accent     | Compliant. Navy base, one blue accent and semantic success and danger colours only. The hero overlay uses the same navy.                                                                                                     |
| Unique, modern, attractive, clear, easy to navigate | Preserved from the existing Stage 1 design. The hero remains the single focus, with two clear actions and a 100svh layout.                                                                                                   |
| Plain language and strong hierarchy                 | Heading, supporting paragraph and actions have a clear order. Button labels are direct.                                                                                                                                      |
| Large tap targets                                   | The hero buttons use the large size. The media control is 48px. The language button, locale links and menu rows are at least 44px high.                                                                                     |
| WCAG AA contrast                                    | Worst case hero text is 5.96:1 on portrait and 7.00:1 on desktop, and body copy is 4.85:1 on portrait and 5.61:1 on desktop. The axe smoke suite also passes AA. Controls keep visible focus styles from the existing design. |
| Fast on low end phones and slow networks            | The correct poster is preloaded by orientation. Video uses `preload="metadata"` and is skipped for Data Saver, slow connections and reduced motion. Video is paused off screen. Portrait screens get 540x960 files.          |
| Reference images used for direction, not copied     | No reference image was copied into the code, and the supplied Pryvo logos are unchanged.                                                                                                                                     |
| Arabic right to left and mirrored overlay           | The overlay gradient mirrors under `[dir="rtl"]` on desktop and stays vertical on mobile. The Arabic font stack uses Cairo. Directional icons use the existing `rtl-flip` utility.                                          |

## 7. Files changed

### Application and configuration

| File                                                       | Change                                                                                                                                                    |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/config/media.ts`                                      | Reads `media.generated.json` and `brand.generated.json`; adds portrait sources, portrait poster, brand icons and orientation media queries.               |
| `src/config/media.generated.json`                          | New generated record of source inspection, overlay values, and every hero dimension and byte size.                                                        |
| `src/config/brand.generated.json`                          | New generated record of brand source and derivative dimensions and bytes.                                                                                 |
| `src/components/media/hero-video.tsx`                      | Swaps landscape and portrait sources with `matchMedia`, keeps playback guards and the accessible pause and play control.                                  |
| `src/components/media/media-image.tsx`                     | Keeps `loading` and `fetchPriority` passthrough used by the hero poster.                                                                                   |
| `src/app/[locale]/page.tsx`                                | Preloads the right poster by orientation and passes both posters to the hero.                                                                             |
| `src/app/[locale]/layout.tsx`                              | Wires the manifest, optimised favicon, Apple touch icon, 192 and 512 icons, and the JSON-LD logo.                                                          |
| `src/app/globals.css`                                      | Defines the hero overlay colour, stops and gradients as CSS variables; keeps the mobile and RTL variants and the poster zoom.                             |
| `src/components/layout/language-switcher.tsx`              | Rebuilt as a disclosure navigation with real locale anchors, keyboard support, outside click, localStorage and placement options.                          |
| `src/components/layout/language-switcher.test.tsx`         | New unit tests for open, keyboard, Escape and outside click behaviour.                                                                                    |
| `src/components/layout/header.tsx`                         | Uses the optimised logo and the new switcher in the desktop header and mobile sheet.                                                                      |
| `src/components/layout/footer.tsx`                         | Uses the optimised logo and the new switcher.                                                                                                             |
| `public/site.webmanifest`                                  | New manifest with 192 and 512 icons, Pryvo name, colours and start URL.                                                                                    |
| `public/.htaccess`                                         | Denies the oversized brand originals and keeps CSP and security headers.                                                                                   |
| `messages/en.json`, `messages/ha.json`, `messages/ar.json` | Keep neutral hero poster and video labels; all three catalogues have the same 101 keys.                                                                   |
| `package.json`                                             | Adds `brand:optimize`, `test:a11y-smoke` and the package metadata for axe and Playwright.                                                                  |
| `next.config.ts`                                           | Confirms `productionBrowserSourceMaps: false` and `removeConsole` in production.                                                                           |
| `tsconfig.json`                                            | Excludes `review` and `media-source` so review copies cannot break typecheck.                                                                              |

### New scripts

| File                                 | Purpose                                                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/optimize-hero-media.mjs`    | Inspects the source, writes landscape and 9:16 portrait video and posters, and updates `media.generated.json`.                              |
| `scripts/optimize-brand-images.mjs`  | Writes the logo WebP files, multi size favicon, Apple touch and manifest icons, and updates `brand.generated.json`.                          |
| `scripts/clean-brand-originals.mjs`  | Removes the three oversized originals from `out/images` after the build.                                                                    |
| `scripts/review-pack.mjs`            | Runs all checks including axe against the export, captures screenshots, scans for secrets and builds the zip.                               |
| `scripts/lib/create-zip.mjs`         | Zero dependency ZIP writer used by the review pack.                                                                                         |
| `scripts/check-dashes.mjs`           | Adds the visible skip for the Next.js managed `AGENTS.md` block.                                                                            |
| `e2e/a11y-smoke.spec.ts`             | 12 run axe WCAG AA smoke test across locale, theme and viewport.                                                                            |
| `playwright.a11y.config.ts`          | Dedicated Playwright config for the accessibility smoke test.                                                                               |

### Deployed media

| File                                          | Size and format                          |
| --------------------------------------------- | ---------------------------------------- |
| `public/videos/hero-desktop.mp4`              | 1920x1080, 4,138,440 B, H.264            |
| `public/videos/hero-desktop.webm`             | 1920x1080, 3,086,077 B, VP9              |
| `public/videos/hero-portrait.mp4`             | 540x960, 696,758 B, H.264                |
| `public/videos/hero-portrait.webm`            | 540x960, 815,189 B, VP9                  |
| `public/images/hero-poster.webp`              | 1920x1080, 102,186 B                     |
| `public/images/hero-poster-portrait.webp`     | 540x960, 29,932 B                        |
| `public/images/brand/header-logo.webp`        | 295x64, 10,636 B                         |
| `public/images/brand/footer-logo.webp`        | 380x263, 16,282 B                        |
| `public/images/brand/favicon.ico`             | 16, 32 and 48px, 13,549 B                |
| `public/images/brand/apple-touch-icon.png`    | 180x180, 13,285 B                        |
| `public/images/brand/icon-192.png`            | 192x192, 14,069 B                        |
| `public/images/brand/icon-512.png`            | 512x512, 35,415 B                        |

### Documentation

| File                         | Change                                                                                          |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| `docs/LICENSES.md`           | Full asset record, brand derivatives, pending hero fields and the pre-launch release gate.       |
| `docs/MEDIA_GUIDE.md`        | Current sizes, portrait crop, brand optimisation, alt strings and measured contrast.            |
| `docs/MEDIA_TODO.md`         | Marks brand exports delivered and records the real hero dimensions and sizes.                   |
| `docs/TRANSLATION_REVIEW.md` | Translation review list kept at 101 keys.                                                       |
| `README.md`                  | New scripts, media layout, accessibility smoke test, review package and current limitations.    |

No supplied logo file was edited. No file in `media-source/` was modified.

## 8. Run, test and preview

Requirements: Node.js 20.9 or newer, npm 10 or newer, ffmpeg and ffprobe for media optimisation, and ImageMagick with ICO support for brand optimisation.

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell use `Copy-Item .env.example .env.local`.

Open `http://localhost:3000/en/`, `http://localhost:3000/ha/` or `http://localhost:3000/ar/`.

Refresh the hero after replacing the source clip:

```bash
# Put one licensed clip in media-source/hero/
npm run media:optimize
# Optional: move the portrait crop focus
npm run media:optimize -- --focus=0.4
```

Refresh the brand derivatives only if the brand owner supplies new artwork:

```bash
npm run brand:optimize
```

Build and preview the static export:

```bash
npm run build
npm run preview
```

Run the quality gates:

```bash
npm run lint
npm run typecheck
npm run test
npm run check:i18n
npm run check:dashes
npm audit --audit-level=high
npm run test:a11y-smoke
```

Build the review package, after writing `docs/reviews/STAGE_1_REVIEW.md`:

```bash
npm run review:pack -- 1
```

The package is written to `review/` and `review/stage-1-review.zip`. The script runs lint, typecheck, unit tests, the i18n check, the dash check, the production build, a high level dependency audit and the axe smoke test against the export. It stops before screenshots and zip creation if the build fails or if it finds secret-like text. It warns but still packages the report if a non-build check fails, so reviewers always get the logs.

## 9. Assumptions, limitations and risks

### Assumptions

- The supplied clip is intended for the Pryvo hero and the team has the right to use it, subject to the pending licence record.
- The neutral hero labels accurately describe the supplied clip without claiming a place or person type. A reviewer must confirm the final strings against the footage.
- The clip contains no identifiable person who lacks a model release. This has not been verified and must be checked before launch.
- The static export and Apache hosting arrangement stays unchanged in Stage 1.
- The review package is for internal reviewers and is not published.

### Limitations

- The portrait crop is a centre crop by default. If the subject sits near an edge on a future clip, the focus point must be changed and the crop rechecked.
- The hero video is decorative and muted, with no captions. It carries no information that is unavailable in the text.
- The language switcher was tested by unit tests, lint, typecheck, the production build and axe, but it has not had a screen reader pass on physical iOS and Android devices.
- Screenshots are captured in headless Chromium on Windows. Font rasterisation can differ slightly from macOS, Android and iOS.
- The review zip excludes videos. Reviewers must open the live preview to judge motion and loop quality.
- The Next.js managed `AGENTS.md` block contains em dashes written by the framework. The dash check skips that block because `next dev` rewrites it; this is flagged rather than hidden.

### Risks

- Licence risk: the hero cannot ship until the source, licence and model release are confirmed. If the clip has no commercial licence or no releases for identifiable people, it must be replaced.
- Endorsement risk: the footage must not imply that any person works for, is verified by or endorses Pryvo. A reviewer must inspect the full clip and both poster crops.
- Performance risk: the hero adds about 4.1 MB MP4 and 3.1 MB WebM desktop options plus about 0.7 MB and 0.8 MB portrait options. The browser loads only the selected source after metadata preload, and slow or Data Saver visitors never load video. Monitor real user metrics after launch.
- Contrast risk: a future replacement clip may have brighter areas behind the text. Re-run the overlay contrast check whenever the poster or video changes.
- Maintenance risk: generated manifests are the source of truth. Do not edit dimensions by hand in `src/config/media.ts`; rerun the matching optimiser.
- Process risk: the stage report must exist before `review:pack` runs. The script fails clearly if `docs/reviews/STAGE_1_REVIEW.md` is missing.
- Privacy risk: the original clip lives in `media-source/`, which is git ignored. Do not upload it to public storage or attach it to public issues before the licence is confirmed.

## Next step

Stage 1 correction 2 is complete. Stop here. Stage 2 should not start until the hero pre-launch gate in `docs/LICENSES.md` is complete or the clip is replaced.
