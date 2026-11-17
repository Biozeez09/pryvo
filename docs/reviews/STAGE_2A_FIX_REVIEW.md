# Stage 2A correction review

Stage 2A correction applies sections A to I to the Stage 2A baseline: color roles and button states, header hover states, hero accent words, footer corrections, dark theme tokens, the real advert film, favicon regeneration, contrast tooling, and the review package. Stop before Stage 2B.

Status: ready for design and engineering review. All 12 automated checks pass. The hero and advert licence records, native translation review and captions remain production blockers, not review blockers.

## 1. Pass and fail

| Check              | Command                        | Result | Evidence                                                                                                          |
| ------------------ | ------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------- |
| Lint               | `npm run lint`                 | PASS   | No ESLint errors or warnings                                                                                      |
| Typecheck          | `npm run typecheck`            | PASS   | `tsc --noEmit` completed with no errors                                                                           |
| Unit tests         | `npm run test`                 | PASS   | 3 files, 9 tests                                                                                                  |
| Translation parity | `npm run check:i18n`           | PASS   | 188 keys in each of en, ha and ar                                                                                 |
| Dash rule          | `npm run check:dashes`         | PASS   | No en or em dashes in project copy. One vendor managed block is skipped.                                          |
| Locked rules       | `npm run check:rules`          | PASS   | 19 security rules and 7 design and process rules found in `AGENTS.md`                                             |
| Contrast           | `npm run check:contrast`       | PASS   | 67 color pairs plus the 3 hero accent tiers                                                                       |
| Production build   | `npm run build`                | PASS   | Complete static export: 49 HTML files plus `robots.txt` and `sitemap.xml`. `postbuild` removed 3 brand originals. |
| Dependency audit   | `npm audit --audit-level=high` | PASS   | 0 vulnerabilities                                                                                                 |
| Accessibility      | `npm run test:a11y-smoke`      | PASS   | 16 of 16 axe WCAG AA runs passed, including film and footer in both themes                                        |
| Hero behaviour     | `npm run test:hero`            | PASS   | 3 of 3 Playwright Chromium cases passed                                                                           |
| Pointer states     | `npm run test:interaction`     | PASS   | 6 of 6 Playwright cases passed, covering 5 header states and 6 button variants                                    |

The accessibility run scans the whole home page in 12 locale, theme and viewport combinations. It also scans the film section and footer together in both themes at 390px and 1440px. There was no axe violation.

The dash check still skips the Next.js managed block in `AGENTS.md`. `next dev` rewrites that block byte for byte and restores the em dashes. This is the only locked rule that cannot be fully applied to vendor generated text. The skip is printed, not silent.

## 2. Section A, color roles and button states

### Color tokens

| Role                | Value     | Use                                                        |
| ------------------- | --------- | ---------------------------------------------------------- |
| Primary             | `#2563EB` | Primary blue buttons, links and focus in light mode        |
| Primary hover       | `#1D4ED8` | Primary hover and outline hover                            |
| Accent              | `#10B981` | Emerald accent button, hero words, footer headings         |
| Accent hover        | `#34D399` | Accent hover                                               |
| On primary          | `#FFFFFF` | Text and icons on primary buttons                          |
| On accent           | `#0B1F3A` | Navy text on the emerald button                            |
| Focus light         | `#2563EB` | 2px focus ring with 2px offset                             |
| Focus dark          | `#60A5FA` | 2px focus ring with 2px offset                             |
| Transition          | `180ms`   | Color, border, background and shadow changes               |
| Header underline    | `200ms`   | Route node underline, from 0 to 100 percent of the link    |

The button component supports `primary`, `accent`, `outline`, `text`, `inverse` and `inverseOutline`. Primary is blue with white text. Accent is emerald with navy text. Outline and text are quiet variants. Inverse variants serve dark surfaces.

Every variant has default, hover, focus-visible, pressed, disabled and loading states. Hover rules live inside `@media (hover: hover)`. Pressed removes the lift and slightly darkens the surface. Disabled and loading lower opacity, block pointer events and keep the label in place. Loading also renders a spinner and sets `aria-busy`. Links with `aria-busy` cannot be activated twice.

The dark outline variant uses `#60A5FA` text and border on a 12 percent blue tint. The light outline variant uses `#1D4ED8` text and border on an 8 percent blue tint. This keeps outline text above 4.5:1 instead of failing on the tinted background.

## 3. Section B, header nav and control states

| Header state     | Default link | Hover and focus link | Route node                    |
| ---------------- | ------------ | -------------------- | ----------------------------- |
| Over hero        | `#FFFFFF`    | `#10B981`            | Draws from the reading start  |
| Scrolled light   | `#0B1F3A`    | `#2563EB`            | Draws from the reading start  |
| Scrolled dark    | `#FFFFFF`    | `#60A5FA`            | Draws from the reading start  |
| Current page     | Hover color  | Hover color          | Node stays visible            |

The underline is a 2px dashed route line with a small node. It grows from 0 to 100 percent in 200ms. In Arabic it is mirrored and grows from the right. The current page keeps the hover color and the node, so location still reads without motion.

The language switcher, theme toggle and language menu items use the same state colors and a tinted hover surface. The footer controls inherit the same behavior on the dark footer. Mobile menu links, menu buttons and the theme control have a clear `:active` tint and scale for touch feedback.

The Playwright interaction test checks the computed link color before and after hover for each header state, the node opacity and transform, the current page state, and the dark over hero state. All 5 header cases pass.

## 4. Section C, hero accent words

Only "Move" and "Nigeria" are emerald in the hero headline. The markup uses next-intl rich text tags named `accent`, so the words stay inside the translated sentence in every locale.

| Locale | Highlighted words     |
| ------ | --------------------- |
| en     | Move, Nigeria         |
| ha     | aika, Najeriya        |
| ar     | انقل, نيجيريا         |

`docs/TRANSLATION_REVIEW.md` now lists the Hausa and Arabic highlighted words and asks native reviewers to confirm that the emphasis and the highlighted words read naturally.

The hero contrast sampler now includes the emerald accent color. It samples every tier across the 11 second loop and models the local overlay alpha per pixel.

| Tier     | Worst headline | Worst accent | Worst body | Result |
| -------- | -------------- | ------------ | ---------- | ------ |
| Desktop  | 8.49:1         | 3.35:1       | 7.91:1     | Pass   |
| Tablet   | 8.55:1         | 3.37:1       | 6.87:1     | Pass   |
| Portrait | 9.49:1         | 3.74:1       | 7.39:1     | Pass   |

The accent requirement is 3:1. Portrait originally failed at 2.39:1. The portrait overlay now applies by orientation, not only under 768px, and its low stops were raised from 0.68 and 0.62 to 0.82 and 0.72. The portrait accent result rose to 3.74:1. The evidence is written to `docs/hero-contrast.json` so CI does not need ffmpeg.

## 5. Section D, footer

Footer column headings "Move", "Company" and "Legal" are emerald. Footer links default to the muted footer token, then turn white with a 2px emerald underline at 4px offset on hover and focus. The underline uses `text-decoration`, so it stays attached to wrapped text.

### Footer logo size

| Measure          | Before  | After   |
| ---------------- | ------- | ------- |
| Served pixels    | 380x263 | 232x161 |
| Desktop display  | 190px   | 116px   |
| Mobile display   | 190px   | 104px   |
| White file bytes | 10,310  | 6,120   |
| Navy file bytes  | 10,186  | 6,180   |

The supplied source file is not edited. The generated file is 2x the 116px desktop width. The footer background is `#0B1F3A` in light mode and `#050F1F` in dark mode. The white footer logo remains the only footer mark, with no plate or box.

The footer language switcher and theme toggle use the shared header control class, so they inherit the established hover, focus and pressed feedback on the dark footer.

## 6. Section E, dark theme

| Token             | Value                    | Use                                      |
| ----------------- | ------------------------ | ---------------------------------------- |
| Background        | `#071427`                | Page background                          |
| Alt background    | `#0A1D3A`                | Process section and alternate surfaces   |
| Surface           | `#0F2547`                | Cards and panels                         |
| Raised surface    | `#15305A`                | Icon tiles and raised controls           |
| Border            | `#23406B`                | Card and control borders                 |
| Inner highlight   | `rgba(255,255,255,0.06)` | One pixel top highlight on cards         |
| Text              | `#F4F7FB`                | Body and headings                        |
| Muted             | `#A9B6C9`                | Secondary copy                           |
| Link and icon     | `#60A5FA`                | Links, focus, icons and active routes    |
| Success           | `#10B981`                | Success status and check marks           |
| Error             | `#F87171`                | Error status                             |
| Footer            | `#050F1F`                | Footer background                        |

Light mode is unchanged except for sections A to D. Dark mode changes flow through tokens and dark scoped CSS.

The dark home sections now read as one surface family. About sits on the page background. Process uses the alt background with a faint blue radial glow from the top reading end, mirrored in RTL. Offer and growth sit on the page background with a faint emerald glow from a bottom corner. The film is a deliberate light island in both themes.

Dark cards use the surface token, a border and a one pixel inner top highlight. On mouse devices, hover adds a blue border and a soft glow. The glow is disabled for touch and reduced motion.

## 7. Section F, advert media and film

### Source selection

`media-source/hero/hero-source.*` is selected by exact name for the hero. `media-source/advert/motion-source.*` is selected by exact name for the advert. The optimizer never selects the first video it finds. If `motion-source.*` appears in `media-source/hero/`, the hero run warns and ignores it, because that name is reserved for the advert.

The advert pipeline keeps the source frame rate and aspect ratio, does not upscale, keeps audio when present, and writes MP4 and WebM at both tiers plus a WebP poster.

### Advert outputs

| Tier    | Format | Resolution | Duration | Video | Audio | Bytes     |
| ------- | ------ | ---------- | -------- | ----- | ----- | --------- |
| 1080p   | MP4    | 1920x1080  | 16.682s  | H.264 | AAC   | 10,759,408 |
| 1080p   | WebM   | 1920x1080  | 16.689s  | VP9   | Opus  | 9,242,486  |
| 720p    | MP4    | 1280x720   | 16.682s  | H.264 | AAC   | 8,049,016  |
| 720p    | WebM   | 1280x720   | 16.689s  | VP9   | Opus  | 7,237,555  |
| Poster  | WebP   | 1920x1080  | still    | none  | none  | 293,626    |

Every output is under the 15 MB warning limit. The source is 1920x1080 at 30fps and 16.682 seconds with AAC audio. Nothing is upscaled.

The generated manifest now includes the advert source name, duration, audio codec, both tiers and the poster. The hero and advert runs merge into the same `src/config/media.generated.json` without overwriting each other. `src/config/media.ts` reads the real values and no longer uses the hero clip as a temporary advert.

The film section uses the 1080p pair by default and switches to the 720p pair under 768px. It keeps `preload="none"`, the poster, the large blue play button, custom controls, keyboard support, caption slots and the transcript.

### Film styling

The film is `#FCFEFF` in both themes and sets `data-surface="light"` for token overrides. The dark band and corridor texture are removed. A very faint blue route line runs at about 6 percent opacity. The frame uses a 16px radius, a 1px light border and a soft light surface shadow. There is no pure white background inside the film section.

`docs/MEDIA_TODO.md`, `docs/LICENSES.md`, `src/config/media.ts`, the generated manifest and the stage report all record the new advert and the pending licence.

## 8. Section G, favicon

`npm run brand:optimize` was re-run from the user replaced favicon source. The source is 4520x4520, square and above 512px.

| Output               | Path                                 | Pixels  | Bytes  |
| -------------------- | ------------------------------------ | ------- | ------ |
| Favicon ICO          | `public/images/brand/favicon.ico`    | 16, 32, 48 entries | 13,322 |
| Public favicon       | `public/favicon.ico`                 | same ICO copy      | 13,322 |
| Apple touch icon     | `/images/brand/apple-touch-icon.png` | 180x180 | 12,582 |
| Manifest icon 192    | `/images/brand/icon-192.png`         | 192x192 | 13,340 |
| Manifest icon 512    | `/images/brand/icon-512.png`         | 512x512 | 33,473 |

The ICO contains three entries. The 16px image is 3,468 bytes, the 32px image is 4,421 bytes and the 48px image is 5,379 bytes. All outputs are square.

The icon links carry the content hash `?v=2c28e7a076ba`. `public/site.webmanifest` uses the same hash on both icons. The generated hash lives in `src/config/brand.generated.json`.

After the production build, `out/` contains only `favicon.ico` and the three new brand icons. No old favicon or old icon file remains. `postbuild` removed the three oversized brand originals from `out/images`.

## 9. Section H, contrast and tests

`scripts/check-contrast.mjs` checks 67 color pairs in both themes plus the 3 hero accent tiers. It fails below 4.5:1 for normal text and below 3:1 for large text and UI components.

The pairs cover body, muted, link, success, error, focus ring, surfaces, raised surfaces, primary and hover buttons, accent and hover buttons with navy text, outline and text buttons, outline hover, footer headings, footer links, footer underline, film tokens, header states and dark tokens. Required token declarations are also asserted, so a changed token fails the check instead of silently drifting from the report.

`npm run contrast:hero` samples real frames across the loop and writes `docs/hero-contrast.json`. `npm run check:contrast` reads that evidence, so CI does not need ffmpeg. The contrast check runs in CI before the build.

`npm run test:a11y-smoke` now includes separate film and footer scans in both themes at mobile and desktop widths. `npm run test:interaction` checks every header color state and every button variant default and hover with a pointer. The six button variants are checked as CSS classes in a controlled fixture, so unused variants are still verified.

## 10. Section I, review package

`npm run review:pack -- 2a-fix` writes `review/stage-2a-fix-review.zip`. The package contains:

- `STAGE_2A_FIX_REVIEW.md`, this report.
- `file-tree.txt`.
- `key-files/`, including every touched source, config, message, script, document and test file.
- `checks/` with the raw log of every command in section 1, the bundle summary, the hero evidence and the check summary.
- `screenshots/` as JPEG at quality 60:
  - Full page home for en, ha and ar in light and dark at 390px and 1440px, 12 images.
  - Header top and scrolled state in light and dark, 4 images.
  - Header hover over hero, scrolled light and scrolled dark, 3 images.
  - Every button variant default and hover, 12 images.
  - Footer in light and dark, 2 images.
  - Film section in light and dark, 2 images.
  - Favicon at 64px, 1 image.
  - Logo preview sheet, 1 image.
  - Mobile menu open, 1 image.
  - Language switcher open, 1 image.

The pack excludes videos, `.env` files, `media-source/` and `review/`, scans the text files for secret-like strings, and fails if the zip is above 15 MB. It includes `.env.example` only.

The delivered package is `review/stage-2a-fix-review.zip`: 4.38 MB, 173 files, 39 screenshots and 12 passing check logs. It contains no real environment file, video or original media source.

The screenshots were generated from the exported site. The build agent could not open JPEG files as image input in this session, so final visual sign-off remains with the reviewer. Computed colors, sizes, overflow, axe results and hover states were checked directly in Chromium.

## 11. Files changed in this correction

- `src/app/globals.css`: color roles, dark palette, film light island, buttons, nav states, footer, cards, section glows, portrait overlay.
- `src/components/ui/button.tsx`: all variants, loading, disabled, focus and link handling.
- `src/components/layout/header.tsx`, `footer.tsx`, `language-switcher.tsx`: state colors, route underline, footer headings and links, footer logo size, control feedback.
- `src/components/home/film.tsx`, `src/components/media/video-player.tsx`: light film island, route decoration, blue controls, small screen sources.
- `src/components/ui/section.tsx`, `src/components/home/process.tsx`, `offer.tsx`: alt section, dark glows, raised tiles, check marks.
- `src/app/[locale]/page.tsx`, `messages/en.json`, `messages/ha.json`, `messages/ar.json`: hero rich text accent tags.
- `src/config/media.ts`, `src/config/media.generated.json`, `src/config/brand.generated.json`, `public/site.webmanifest`.
- `scripts/optimize-hero-media.mjs`, `scripts/optimize-brand-images.mjs`, `scripts/check-hero-contrast.mjs`, `scripts/check-contrast.mjs`, `scripts/review-pack.mjs`, `scripts/build-translation-review.mjs`.
- `e2e/a11y-smoke.spec.ts`, `e2e/interaction.spec.ts`, `playwright.interaction.config.ts`.
- `docs/MEDIA_TODO.md`, `docs/MEDIA_GUIDE.md`, `docs/LICENSES.md`, `docs/TRANSLATION_REVIEW.md`, `docs/hero-contrast.json`, `docs/reviews/STAGE_2A_FIX_REVIEW.md`.
- `.github/workflows/ci.yml`, `package.json`, `README.md`.
- `public/videos/advert-1080.mp4`, `advert-1080.webm`, `advert-720.mp4`, `advert-720.webm`, `public/images/advert-poster.webp`, `public/images/brand/*`, `public/favicon.ico`.

The full file list is in `review/file-tree.txt` and `review/key-files/`.

## 12. How to run and test

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run check:i18n
npm run check:dashes
npm run check:rules
npm run check:contrast
npm run build
npm audit --audit-level=high
npm run test:a11y-smoke
npm run test:hero
npm run test:interaction
npm run contrast:hero
npm run docs:translation-review
npm run review:pack -- 2a-fix
```

Serve the static export with `npm run preview` after `npm run build`. Use `npm run media:optimize -- --target=hero` or `--target=advert` for media, and `npm run brand:optimize` for the logo variants and icons. `npm run contrast:hero` needs ffmpeg. `npm run check:contrast` does not.

## 13. Rules that could not be fully applied at this stage

- Rule 11, `claude-code-security-review` on every pull request, was not automated when this stage closed. Stage 2B added `.github/workflows/security-review.yml`. The repository owner must add the `CLAUDE_API_KEY` repository secret before the workflow can pass. See `STAGE_2B_REVIEW.md`.
- The hero source licence, source URL, contributor and model release are still unrecorded. The hero is not ready for production approval until `docs/LICENSES.md` is complete or the clip is replaced.
- The advert source licence, source URL, contributor and model release are still unrecorded. The advert is not ready for production approval until the pre-launch gate in `docs/LICENSES.md` is complete.
- English, Hausa and Arabic advert captions are not supplied. `advert.captions` stays unavailable. Captions must not be written from memory or from the storyboard.
- Native speakers and a lawyer have not reviewed the Hausa and Arabic copy. The drafts are structurally complete but not approved.
- The Next.js managed block in `AGENTS.md` still contains em dashes because `next dev` rewrites it. The dash check excludes that block and prints the exception.
- The logo subtitle is a raster detail. It is legible at 2x but soft at 1x. Vector artwork or a simplified header lockup is recommended.
- The public site is static. Rules that need an application server, such as RLS policies, CORS for the API, rate limits on login and upload, webhook signature checks, password hashing and admin route guards, are documented in the locked rules and must be applied in the product stages where those surfaces exist.
