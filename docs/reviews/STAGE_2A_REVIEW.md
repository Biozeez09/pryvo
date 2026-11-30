# Stage 2A review

Stage 2A applies sections A to J: the hero video fix, the header and logo corrections, the Route design language, the four home sections, the advert player and pipeline, the inner page shell, and the carried fixes. Stop before Stage 2B.

Status: ready for design and engineering review. All 10 automated checks pass. The hero licence record and the real advert film are still production blockers, not review blockers.

## 1. Pass and fail

| Check              | Command                        | Result | Evidence                                                                                                          |
| ------------------ | ------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------- |
| Lint               | `npm run lint`                 | PASS   | No ESLint errors or warnings                                                                                      |
| Typecheck          | `npm run typecheck`            | PASS   | `tsc --noEmit` completed with no errors                                                                           |
| Unit tests         | `npm run test`                 | PASS   | 3 files, 9 tests                                                                                                  |
| Translation parity | `npm run check:i18n`           | PASS   | 188 keys in each of en, ha and ar                                                                                 |
| Dash rule          | `npm run check:dashes`         | PASS   | No en or em dashes in project copy. One vendor managed block is skipped.                                          |
| Locked rules       | `npm run check:rules`          | PASS   | 19 security rules and 7 design and process rules found in `AGENTS.md`                                             |
| Production build   | `npm run build`                | PASS   | Complete static export: 49 HTML files plus `robots.txt` and `sitemap.xml`. `postbuild` removed 3 brand originals. |
| Dependency audit   | `npm audit --audit-level=high` | PASS   | 0 vulnerabilities                                                                                                 |
| Accessibility      | `npm run test:a11y-smoke`      | PASS   | 12 of 12 axe WCAG AA runs passed                                                                                  |
| Hero behaviour     | `npm run test:hero`            | PASS   | 3 of 3 Playwright Chromium cases passed                                                                           |

The accessibility run now uses a 120 second test timeout because axe scans the whole home page after the new sections. The earlier 30 second timeout was the only reason two Arabic light mode runs failed. There was no axe violation.

The dash check still skips the Next.js managed block in `AGENTS.md`. `next dev` rewrites that block byte for byte and restores the em dashes. This is the only locked rule that cannot be fully applied to vendor generated text. The skip is printed, not silent.

## 2. Hero video fix

### Selection rules

| Condition                               | Result                                                 |
| --------------------------------------- | ------------------------------------------------------ |
| Data Saver on                           | Poster, `poster-save-data`, visible Play button        |
| Effective connection `slow-2g` or `2g`  | Poster, `poster-slow-connection`, visible Play button  |
| Reduced motion                          | Poster, `poster-reduced-motion`, visible Play button   |
| `3g`, landscape under 1024px or wider   | Tablet files, `hero-tablet.webm` and `hero-tablet.mp4` |
| `3g`, portrait                          | Portrait files                                         |
| `4g` or unknown, portrait               | Portrait files                                         |
| `4g` or unknown, landscape under 1024px | Tablet files                                           |
| `4g` or unknown, 1024px and wider       | Desktop files                                          |

Dimensions and byte sizes:

| Tier     | Files                        | Dimensions | MP4 bytes | WebM bytes     |
| -------- | ---------------------------- | ---------- | --------- | -------------- |
| Desktop  | `hero-desktop.mp4`, `.webm`  | 1920x1080  | 3,811,359 | 2,765,490      |
| Tablet   | `hero-tablet.mp4`, `.webm`   | 1280x720   | 1,387,805 | 1,187,091      |
| Portrait | `hero-portrait.mp4`, `.webm` | 540x960    | 685,041   | 744,037        |
| Poster   | `hero-poster.webp`           | 1920x1080  | 98,250    | not applicable |
| Poster   | `hero-poster-portrait.webp`  | 540x960    | 31,084    | not applicable |

The source is 1920x1080, 30fps, 18.933 seconds. The optimiser keeps a 12 second tail and applies a 1 second crossfade from the end into the start with three independent ffmpeg inputs and `xfade`. The delivered loop is 11 seconds and starts in the tail, so the poster time stays near the loop start. If `xfade` fails the script falls back to a plain loop and prints a warning. The run used the crossfade path.

`--loop-fade` defaults to 1 second. `--target=hero` and `--target=advert` select the pipeline. Audio is removed from the hero clips and kept in the advert clips.

### State evidence

The state was read from `[data-hero-state]` on the built home page. The user's Chrome reports `effectiveType "3g"`, `saveData false` and `prefers-reduced-motion false`. On that machine the expected result is `playing` with `data-hero-tier="tablet"` and `hero-tablet.webm` as the current source on a Chromium based browser.

| Scenario                       | State                     | Tier    | Video paused     | Play button visible |
| ------------------------------ | ------------------------- | ------- | ---------------- | ------------------- |
| Default Chromium, 4g           | `playing`                 | desktop | no               | no, Pause shown     |
| Simulated 3g, matching visitor | `playing`                 | tablet  | no               | no, Pause shown     |
| Data Saver on                  | `poster-save-data`        | desktop | yes              | yes                 |
| Effective type 2g              | `poster-slow-connection`  | desktop | yes              | yes                 |
| Reduced motion                 | `poster-reduced-motion`   | desktop | yes              | yes                 |
| `play()` rejected              | `poster-autoplay-blocked` | desktop | yes              | yes                 |
| Both sources aborted           | `poster-error`            | desktop | no, element idle | yes                 |
| Scrolled past the hero         | `poster-offscreen`        | desktop | yes              | yes                 |
| Pause control pressed          | `paused-by-user`          | desktop | yes              | yes                 |

The `playing` state advanced `currentTime` from a standing start in the hero test. The test also confirms `/videos/hero-desktop.webm` and `/videos/hero-desktop.mp4` return 200 with `video/webm` and `video/mp4`. The 3g case confirms `hero-tablet.webm`. The reduced motion case confirms the poster and a visible button named "Play background video".

The element is always present. `muted` is set as a DOM property before `play()`, `playsInline` is kept and the `play()` promise is handled. A rejection sets `poster-autoplay-blocked`, shows the Play button and retries once on the first pointer or key press. The Play and Pause controls sit bottom end so they do not cover the hero copy. The video fades from opacity 0 to 1 over 800ms after the `playing` event while the poster stays underneath. A manual Play request uses the lightest tier that fits the screen.

No state fails silently. The large Play button is visible in every state except `playing`, and `poster-error` is exposed on the container as well as the poster.

## 3. Header, logo and scroll states

### Logo variants

The original files in `public/images` and `media-source/` were not edited. Four monochrome variants are generated from the supplied artwork:

| File                           | Bytes  | Use                                     |
| ------------------------------ | ------ | --------------------------------------- |
| `brand/header-logo-white.webp` | 5,238  | Header over hero, dark header and sheet |
| `brand/header-logo-navy.webp`  | 5,248  | Light solid header and light sheet      |
| `brand/footer-logo-white.webp` | 10,310 | Footer on navy                          |
| `brand/footer-logo-navy.webp`  | 10,186 | Light surface fallback                  |

The optimiser uses the source alpha channel as the mask, with a curve that keeps thin strokes alive. When a source has no alpha it derives the mask from inverted luminance. RGB is replaced with the target colour, so there is no white fringe on light surfaces. All four are WebP at twice the display size. `npm run brand:optimize` writes them and copies the optimised ICO to `public/favicon.ico`.

If the brand owner supplies true monochrome artwork, `public/images/logo-white.svg` or `.png` and `logo-navy.svg` or `.png` take priority. `predev` and `prebuild` run `scripts/check-brand-overrides.mjs`, which reads the supplied dimensions, writes `src/config/brand.overrides.json`, and points the four header and footer slots at the supplied files. The original files are read only. If only one of the two files is present, the check warns and keeps the generated variants. `npm run check:brand-overrides` applies or removes the override without starting dev. The path was tested with two temporary 240x48 SVGs; typecheck, lint and the check passed, then the test files and override were removed so the generated WebP variants remain in use.

### Logo preview findings

`docs/logo-previews.html` shows each variant on white, `#0B1F3A`, `#071427` and over the hero poster, at header and footer size. The honest finding:

- The header lockup is 295 by 64 pixels and is displayed 32 pixels high. The subtitle line is about 10 source pixels tall. It is readable at 2x. At 1x it is legible but soft and not comfortable for low vision.
- The footer lockup is 380 by 263 pixels and is displayed 190 pixels wide. The subtitle stays legible in both variants at this size.
- A vector header lockup, or a simplified lockup without the subtitle, is the recommended fix if the subtitle must stay crisp at every size. The generated WebP files are the best result possible from the supplied raster originals.

### Header behaviour

- Top state over the home hero: transparent in both themes, white logo and white nav text, no border or shadow.
- Scrolled state after 24px: solid surface, subtle bottom border, soft shadow, height eases from 80px to 68px over 200ms with no layout shift.
- Light scrolled state: white background, navy text and navy logo.
- Dark scrolled state: `#0B1F3A` background, white text and white logo.
- Inner pages are always in the solid state. Only the home hero uses the transparent top state.
- Active nav items carry the dashed route underline with a small node. Language switcher and theme toggle restyle for both states and keep AA contrast, confirmed by axe.
- The mobile sheet follows the active theme, with a navy logo on light and a white logo on dark.
- The footer uses the white footer logo on navy with no box or plate.

The header uses two logo images toggled in CSS to avoid a theme flash and a hydration mismatch. All white boxes, badges and plates behind the logo were removed.

## 4. The Route design language

- Route line: 2px, dashed, using the border token mixed with transparency at 60 percent. Nodes are 12px circles with a 2px ring. The computed line is `stroke-width: 2px` and `stroke-dasharray: 3px, 3px`.
- Stage 3B correction: the route line and node pair is no longer decorative. It is kept only for process steps, timelines, roadmaps and checklists. The inner page hero band, footer, final call to action band, film section and 404 hero use plain spacing instead. See `docs/decisions/0008-visual-simplification.md`.
- Live dot: emerald dot with a soft pulsing ring. The pulse stops under reduced motion.
- Corridor texture: a CSS radial dot grid at 4 percent white on navy bands only.
- Section padding: 112px desktop, 80px tablet, 64px mobile.
- Body line length: `.measure`, 65 characters. Lead text: 18px with a 30px line height.
- Page title: 36px over 44px on mobile, 48px over 54px on desktop.
- Cards: 1px border, 16px radius for large tiles, 12px for small, no heavy shadow. Hover turns the border blue and lifts 2px, off under reduced motion.
- Layouts: a six tile bento grid, an asymmetric about split and a split process layout. There is no page section whose only idea is three identical cards.
- Icons: `lucide-react`, 24px, stroke 1.75, inside a 48px rounded square with the raised surface token. Emerald appears only on the empty seats tile icon.
- Motion: reveal on scroll with a 12px translate and fade over 350ms. Route lines animate once with `stroke-dashoffset`. Every motion is off under reduced motion.
- No pill badges, eyebrow labels, gradient text, emoji or glassmorphism blur cards were added.
- Navy bands are limited to the hero, the film section, inner page hero bands, the closing call to action band and the footer. The about, process and offer sections use the page and surface tokens and alternate.

## 5. Home sections

All four sections use `id`, `aria-labelledby`, exactly one `h2`, and work in English, Hausa and Arabic, in both themes, including RTL. The home keeps one `h1` in the hero.

### D1 About, `#about`

Split layout. The left column has the heading "The trusted bridge for every move.", a lead, three value rows with icons, and a mission block with a blue start border. The right column is a framed 4:5 image with a route line overlay. The mission reads "We are not a transport company. We are the trusted bridge that gets Nigeria moving."

The image uses the `home.about` media slot. It is a temporary crop from the hero clip and is marked TEMP in `src/config/media.ts` and `docs/MEDIA_TODO.md`. The alt text describes only what is visible.

### D2 Process, `#process`

Surface background. The heading is "Built so you can trust every trip." with the lead "Four clear steps, from the first check to the final payment." Four route steps sit on one route line: Verify, Match, Track and Settle. The first node uses the live dot. The route is horizontal on desktop, vertical on mobile and mirrored in RTL.

Below the route, three pillar cards cover Reliable, Confident and Trustworthy with three short commitments each. The copy states commitments and what is being built. A text link points to the Safety and trust page.

### D3 Offer and growth, `#offer`

Page background. Six tiles form the bento grid. People and Goods are the two large tiles. Services, Empty seats and spare cargo space, and Corporate contracts are the three small tiles. The empty seats tile is the feature tile with the emerald icon and blue border. Wallet and rewards is a wide tile with "Coming soon" as plain text, not a badge. Every tile links to its page.

The second part is a three stop roadmap on a route line: Now, Next and Then. There are no dates, statistics or invented numbers. It ends with "Join the waitlist" and "Become a founding partner".

### D4 Advert film, `#film`

A navy band with the corridor texture. Heading "See Pryvo in motion." with a lead and the accessible player in a 16:9 frame with a 16px radius. A collapsible description gives the film context.

## 6. Advert player and pipeline

- `VideoPlayer` shows a poster, a large play button, play and pause, mute, progress and fullscreen controls. Every control is a real button or range input and works by keyboard. `preload="none"`, no autoplay, and it never starts with sound.
- Caption tracks are read from the media config for English, Hausa and Arabic and render only when a track is available. The files are not supplied yet.
- The source config supports `file` with WebM, MP4, poster and captions, or `youtube` with a video id. The YouTube path renders a click to load facade using `youtube-nocookie`; nothing loads until the user clicks. The CSP adds `frame-src https://www.youtube-nocookie.com` and no other origin. The default remains `file`.
- The current film source, poster and captions are TEMP. The film uses the landscape hero clip until a real advert exists. The real deliverable must be 16:9, 1080p, 30 to 60 seconds, with captions in English, Hausa and Arabic.
- `npm run media:optimize -- --target=advert` reads `media-source/advert/`, keeps AAC and Opus audio, writes 1080p and 720p MP4 and WebM plus a poster, prints every size and warns above 15 MB.

## 7. Inner pages

`PageShell` is applied to every entry in `contentPages`. It provides:

- A navy page hero band with the corridor texture, a breadcrumb, an `h1` in the desktop 48px over 54px style, a short intro and a route motif.
- A content container using the shared section spacing.
- A closing call to action band with the waitlist and founding partner buttons.

Every content page is currently a stub. It contains the PageShell hero, a pre-launch notice heading and body, a link back home, and the closing call to action. Every stub sets `robots: noindex, follow` until Stage 3 is approved. No filler or fake content was written.

| Page                        | What it contains now                                 | Status | What Stage 3 will add                                                       |
| --------------------------- | ---------------------------------------------------- | ------ | --------------------------------------------------------------------------- |
| `/travel`                   | PageShell, pre-launch notice, back home, closing CTA | Stub   | Route search, schedules, seat and vehicle details, booking flow             |
| `/send-goods`               | PageShell, pre-launch notice, back home, closing CTA | Stub   | Parcel sizes, quotes, pickup and drop-off, tracking                         |
| `/operators`                | PageShell, pre-launch notice, back home, closing CTA | Stub   | Operator value story, verification steps, earnings explanation, partner CTA |
| `/businesses`               | PageShell, pre-launch notice, back home, closing CTA | Stub   | Corporate accounts, recurring transport, invoicing, account management      |
| `/how-it-works`             | PageShell, pre-launch notice, back home, closing CTA | Stub   | End to end journey, safety checks, payment and support                      |
| `/safety`                   | PageShell, pre-launch notice, back home, closing CTA | Stub   | Verification, tracking, trip sharing, emergency and reporting tools         |
| `/about`                    | PageShell, pre-launch notice, back home, closing CTA | Stub   | Company story, team, mission, operating principles                          |
| `/faq`                      | PageShell, pre-launch notice, back home, closing CTA | Stub   | Grouped questions and answers, search, contact route                        |
| `/contact`                  | PageShell, pre-launch notice, back home, closing CTA | Stub   | Support channels, business enquiry form, response expectations              |
| `/operator-preregistration` | PageShell, pre-launch notice, back home, closing CTA | Stub   | Eligibility, required documents, staged form, consent                       |
| `/waitlist`                 | PageShell, pre-launch notice, back home, closing CTA | Stub   | City and use case capture, consent, confirmation                            |
| `/privacy`                  | PageShell, pre-launch notice, back home, closing CTA | Stub   | Full policy, data categories, lawful basis, retention, rights, contact      |
| `/terms`                    | PageShell, pre-launch notice, back home, closing CTA | Stub   | Full terms, acceptable use, payments, liability, disputes, governing law    |

The 404 page is outside `contentPages`. It keeps its own recovery layout and does not use the PageShell call to action band, because a CTA band on an error page is misleading. It is complete for this stage.

## 8. Carried fixes

- `src/app/page.tsx` redirects `/` to `/en/`. It returns a valid document with a meta refresh, a `window.location.replace` effect and a plain fallback link. It works in `npm run dev` and in the static export. The `.htaccess` redirect rule is still present.
- `public/favicon.ico` is a copy of the optimised ICO at 13,549 bytes.
- `src/app/[locale]/layout.tsx` sets `suppressHydrationWarning` on `body` for the extension caused `cz-shortcut-listen` warning.
- The `html` element sets `data-scroll-behavior="smooth"`.
- The Hausa hero poster alt now reads "Hoto maras motsi daga bidiyon baya a saman shafin gida". It and "bidiyon baya" are marked for native review in `docs/TRANSLATION_REVIEW.md`.
- `SECURITY.md` records that `connect-src` must include the API origin in Stage 4 and that `script-src 'unsafe-inline'` must be replaced with hashes before launch.
- `scripts/check-rules.mjs` and `docs/LOCKED_RULES.md` are added. `check:rules` fails if any of the 19 security rules or the design and process rules are missing from `AGENTS.md`. It runs in CI.

### Hero overlay contrast

The sampler uses ffmpeg frames at 2 frames per second across the full loop for each tier and models the local overlay alpha per pixel. It does not assume the flat strong stop.

| Tier     | Worst headline | Worst body at 85 percent white | Result |
| -------- | -------------- | ------------------------------ | ------ |
| Desktop  | 8.49:1         | 7.91:1                         | Pass   |
| Tablet   | 8.55:1         | 6.87:1                         | Pass   |
| Portrait | 8.22:1         | 4.93:1                         | Pass   |

The requirement is 3:1 for large headlines and 4.5:1 for body text. The worst case is the portrait body at 4.93:1. The overlay variables were not changed.

## 9. Copy and translation

- All new copy was written in English first. Hausa and Arabic drafts use the same keys. `check:i18n` proves 188 keys in each locale.
- `docs/TRANSLATION_REVIEW.md` is regenerated from `messages/en.json` and now covers the home, film and page shell keys.
- The review flags the Hausa `media.heroPoster` change, every use of "bidiyon baya", the home commitments that must match the product, and the rule that the roadmap carries no dates, statistics or invented numbers.
- Plain language, short sentences, benefit first. No statistics, testimonials, partner logos, em dashes or en dashes.
- All new images use media slots with translated alt text. The alt text describes only what is visible and does not add an unconfirmed place or person type.

## 10. Quality bar

- Light and dark mode, English, Hausa and Arabic with RTL, at 390px and 1440px were checked on every home section and the header states.
- The layout audit found no horizontal overflow, exactly one `h1` per home page, one `h2` per section with a valid `aria-labelledby` target, a 16:9 film frame, a dashed 2px route line, a transparent 80px header at the top, a solid 68px header after scroll, and no visible button under 44px.
- Keyboard navigation, visible focus, AA contrast, 44px tap targets and reduced motion are covered. The axe run covers all 12 locale and theme and viewport combinations on the whole home page.
- First load JavaScript: 11 script files, 207.3 KB gzip for the home page. CSS is 10.4 KB gzip. Home HTML is 20.3 KB to 21.9 KB gzip depending on locale.
- The new home sections are server components and add no client runtime. The JavaScript is the Next.js and React runtime plus the existing client header, theme, language and hero controls.
- The advert video uses `preload="none"`, the film section loads only when the user plays it, and all images except the hero poster use lazy loading.

## 11. Review package

`npm run review:pack -- 2a` writes `review/stage-2a-review.zip`. The package contains:

- `STAGE_2A_REVIEW.md`, this report.
- `file-tree.txt`.
- `key-files/`, including every touched source, config, message, script, document and test file.
- `checks/` with the raw log of every command in section 1, the bundle summary, the hero evidence and the check summary.
- `screenshots/` as JPEG at quality 60:
  - Full page home for en, ha and ar in light and dark at 390px and 1440px, 12 images.
  - Header top and scrolled state in light and dark, 4 images.
  - Logo preview sheet, 1 image.
  - Advert film section, 1 image.
  - Mobile menu open, 1 image.
  - Language switcher open, 1 image.

The pack excludes videos, `.env` files, `media-source/` and `review/`, scans the text files for secret-like strings, and fails if the zip is above 15 MB.

The delivered package is `review/stage-2a-review.zip`: 3.61 MB, 147 files, 20 screenshots and 10 passing check logs. It contains `.env.example` only and no real environment file, video or original media source.

## 12. Files changed

New or rewritten in Stage 2A:

- `src/components/home/about.tsx`, `process.tsx`, `offer.tsx`, `film.tsx`
- `src/components/media/video-player.tsx`
- `src/components/pages/page-shell.tsx`, `placeholder-page.tsx`
- `src/components/ui/route.tsx`, `icon-tile.tsx`, `section-heading.tsx`
- `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/[locale]/page.tsx`, `src/app/globals.css`
- `src/components/layout/header.tsx`, `footer.tsx`, `language-switcher.tsx`
- `src/components/media/hero-video.tsx`
- `src/config/media.ts`, `media.generated.json`, `brand.generated.json`, `brand.overrides.json`
- `messages/en.json`, `ha.json`, `ar.json`
- `scripts/optimize-hero-media.mjs`, `optimize-brand-images.mjs`, `check-hero-contrast.mjs`, `check-rules.mjs`, `check-brand-overrides.mjs`, `review-pack.mjs`, `build-translation-review.mjs`
- `scripts/lib/create-zip.mjs`
- `e2e/a11y-smoke.spec.ts`, `e2e/hero.spec.ts`, `playwright.a11y.config.ts`, `playwright.hero.config.ts`
- `docs/LOCKED_RULES.md`, `docs/logo-previews.html`, `docs/MEDIA_TODO.md`, `docs/TRANSLATION_REVIEW.md`
- `docs/reviews/STAGE_2A_REVIEW.md`
- `.github/workflows/ci.yml`, `SECURITY.md`, `README.md`, `public/.htaccess`, `public/favicon.ico`
- `public/images/brand/header-logo-white.webp`, `header-logo-navy.webp`, `footer-logo-white.webp`, `footer-logo-navy.webp`
- `public/images/hero-poster.webp`, `hero-poster-portrait.webp`
- `public/videos/hero-desktop.mp4`, `hero-desktop.webm`, `hero-tablet.mp4`, `hero-tablet.webm`, `hero-portrait.mp4`, `hero-portrait.webm`

The full list, including Stage 1 corrections, is in `review/file-tree.txt` and `review/key-files/`.

## 13. How to run and test

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run check:i18n
npm run check:dashes
npm run check:rules
npm run check:brand-overrides
npm run build
npm audit --audit-level=high
npm run test:a11y-smoke
npm run test:hero
npm run contrast:hero
npm run docs:translation-review
npm run review:pack -- 2a
```

Serve the static export with `npm run preview` after `npm run build`. Use `npm run media:optimize -- --target=hero` or `--target=advert` for media, and `npm run brand:optimize` for the logo variants.

## 14. Rules that could not be fully applied at this stage

- Rule 11, `claude-code-security-review` on every pull request, was not automated when this stage closed. Stage 2B added `.github/workflows/security-review.yml`. The repository owner must add the `CLAUDE_API_KEY` repository secret before the workflow can pass. See `STAGE_2B_REVIEW.md`.
- The hero source licence, source URL, contributor and model release are still unrecorded. The hero is not ready for production approval until `docs/LICENSES.md` is complete or the clip is replaced.
- There is no real advert film or caption file. The film section is TEMP and uses the hero landscape clip. The real 16:9 film and the English, Hausa and Arabic captions are required before launch.
- The Next.js managed block in `AGENTS.md` still contains em dashes because `next dev` rewrites it. The dash check excludes that block and prints the exception.
- Native speakers and a lawyer have not reviewed the Hausa and Arabic copy. The drafts are structurally complete but not approved.
- The logo subtitle is a raster detail. It is legible at 2x but soft at 1x. Vector artwork or a simplified header lockup is recommended.
- The public site is static. Rules that need an application server, such as RLS policies, CORS for the API, rate limits on login and upload, webhook signature checks, password hashing and admin route guards, are documented in the locked rules and must be applied in the product stages where those surfaces exist.
