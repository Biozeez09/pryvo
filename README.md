<<<<<<< HEAD
# pryvo
I envision building a smart mobility ecosystem that redefines transportation and logistics in Nigeria. Rather than operating as a transport company, the platform will act as a trusted bridge between commuters, businesses, logistics providers, and transport operators, bringing all mobility services together in one seamless digital experience.
=======
# Pryvo public website

The public, pre-launch website for Pryvo Logistics. Pryvo is a Nigerian mobility and logistics marketplace that connects people and businesses who need to move something with verified operators who can move it.

This repository currently contains Stage 1, the foundation. The home page shows the full hero only. Inner pages are temporary localized stubs so that navigation has no dead links. They will be replaced in Stage 3.

## Stack

- Next.js with the App Router, static export
- TypeScript in strict mode
- Tailwind CSS with CSS variables as design tokens
- next-intl for English, Hausa and Arabic
- next-themes for light and dark mode
- lucide-react icons
- React Hook Form and Zod, used from Stage 4
- Vitest and Testing Library
- Playwright with axe, expanded in Stage 5
- ESLint and Prettier
- npm

There is no Node server in production. The build writes static files to `out`, and `.htaccess` handles redirects, security headers, compression and caching on Apache shared hosting.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer
- ffmpeg and ffprobe on the PATH, only for `npm run media:optimize`
- ImageMagick with ICO support on the PATH, only for `npm run brand:optimize`

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/en/` or `http://localhost:3000/ha/` or `http://localhost:3000/ar/`.

On Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp`.

Set `NEXT_PUBLIC_SITE_URL` to the live domain before a production build. If it is not set, the build uses `http://localhost:3000` so local metadata stays valid. Canonical links, hreflang, the sitemap and robots.txt all read this value.

## Scripts

| Script                            | Purpose                                                               |
| --------------------------------- | --------------------------------------------------------------------- |
| `npm run dev`                     | Start the local Next.js dev server                                    |
| `npm run build`                   | Check translations and dashes, then build the static site into `out`  |
| `npm run preview`                 | Serve the contents of `out` locally                                   |
| `npm run lint`                    | Run ESLint                                                            |
| `npm run typecheck`               | Run the TypeScript compiler with no emit                              |
| `npm run test`                    | Run Vitest unit tests                                                 |
| `npm run test:watch`              | Run Vitest in watch mode                                              |
| `npm run test:e2e`                | Run Playwright end to end tests, expanded in Stage 5                  |
| `npm run test:a11y-smoke`         | Run the axe WCAG AA smoke test across locales, themes and viewports   |
| `npm run test:hero`               | Run the Chromium hero video cases, including 3g and reduced motion    |
| `npm run test:interaction`        | Run header state and button variant hover checks in Chromium          |
| `npm run check:i18n`              | Fail if any locale has a missing or extra message key                 |
| `npm run check:dashes`            | Fail if an en dash or em dash appears in source, messages or docs     |
| `npm run check:rules`             | Fail if the locked rules are missing from `AGENTS.md`                 |
| `npm run check:contrast`          | Check text, UI and hero accent contrast in both themes                |
| `npm run check:brand-overrides`   | Prefer supplied `logo-white` and `logo-navy` files when present       |
| `npm run contrast:hero`           | Sample the hero overlay contrast across the whole loop                |
| `npm run media:optimize`          | Build the hero or advert MP4, WebM, poster and manifest data          |
| `npm run brand:optimize`          | Build the logo, favicon, Apple touch and manifest icon derivatives    |
| `npm run review:pack`             | Build a stage review package, for example `npm run review:pack -- 2a` |
| `npm run docs:translation-review` | Regenerate `docs/TRANSLATION_REVIEW.md` from `messages/en.json`       |
| `npm run format`                  | Format with Prettier                                                  |
| `npm run format:check`            | Check formatting without writing                                      |

`npm run build` runs the i18n, dash and locked rules checks automatically through `prebuild`.

## Structure

```text
messages/                 Translation catalogues for en, ha and ar
media-source/             Original licensed media, git ignored, never modified
public/                   Static assets copied to out, including .htaccess
  images/                 Supplied brand originals plus optimised hero posters
  images/brand/           Optimised logo, favicon, Apple touch and manifest icons
  videos/                 Optimised hero desktop and portrait MP4 and WebM files
review/                   Generated stage review package, git ignored
scripts/                  Repository checks, media optimiser and review packer
src/app/[locale]/         Localized routes and the root layout
src/components/layout/    Header, footer, language switcher, theme toggle
src/components/media/     MediaImage and HeroVideo
src/components/pages/     Shared page components
src/components/ui/        Base UI components
src/config/               Site, locale, navigation, font and media settings
src/i18n/                 next-intl routing and request configuration
src/lib/                  Small helpers
docs/                     Media, translation and typography notes
```

## Internationalization

Every route exists under `/en`, `/ha` and `/ar`. Arabic is right to left. The layout uses logical CSS properties, and directional icons are flipped in Arabic.

- Root `/` is handled by `public/index.html` and by the root redirect in `.htaccess`. Both send visitors to `/en/`.
- `public/locale-redirect.js` remembers a language choice in `localStorage` under `pryvo-locale`. The value is a non-sensitive preference. It is not a token.
- `scripts/check-i18n.mjs` is the gate for translation parity.
- `docs/TRANSLATION_REVIEW.md` lists the draft copy that native reviewers must check.

## Themes

Light and dark mode are available through next-themes. The default follows the device setting. The theme toggle is in the header and footer. The inline script from next-themes prevents a flash of the wrong theme. `SECURITY.md` explains the Content Security Policy exception this requires.

## Media

`src/config/media.ts` is the only source for image and video slots. Every slot records the path, dimensions, translated alt key, recommended size, format and stock search terms. If a file is not available, the component renders a neutral brand gradient instead of a fake photo.

The three supplied logo files in `public/images` are used exactly as provided. They are never renamed, redrawn, recoloured or distorted. `npm run brand:optimize` writes the served derivatives to `public/images/brand`: the header and footer WebP files, white and navy monochrome variants with transparency, a multi size favicon, the 180px Apple touch icon and the 192 and 512px manifest icons. The 4520px square favicon original is never served. `npm run postbuild` removes the originals from `out/images` and `public/.htaccess` denies them. The generated icon links and `public/site.webmanifest` carry a content hash.

The header uses the white variant over the hero and on dark surfaces, and the navy variant on light surfaces. The footer uses the white variant on navy. There is no logo plate, white box or badge behind the logo. Place `public/images/logo-white.svg` or `.png` and `public/images/logo-navy.svg` or `.png` to use supplied artwork instead. Run `npm run dev` or `npm run build` again, or run `npm run check:brand-overrides`, and the files are used without editing the originals. The small subtitle line in the header is still a raster detail; see `docs/logo-previews.html` for the honest legibility finding and the vector artwork recommendation.

The hero uses a licensed clip optimised by `npm run media:optimize`. The source clip lives in `media-source/hero/` and is git ignored. The script writes a 1920x1080 desktop pair, a 1280x720 tablet pair, a 540x960 portrait pair, and two WebP posters to `public/images`. The browser chooses portrait files on portrait screens, tablet files on landscape viewports under 1024px and on a `3g` connection, and desktop files otherwise. The script keeps a 12 second tail, applies a 1 second loop crossfade, removes audio, sets 24fps, does not upscale and never changes the original. Pass `--loop-fade=1.5` to change the crossfade, or `--focus=0.4` or `HERO_PORTRAIT_FOCUS` to move the portrait crop. Real dimensions and byte sizes are written to `src/config/media.generated.json` and read by `src/config/media.ts`.

The advert pipeline uses `npm run media:optimize -- --target=advert`. It reads the exact `media-source/advert/motion-source.*` source, keeps AAC and Opus audio, writes 1080p and 720p MP4 and WebM plus a poster, and warns above 15 MB. It never upscales. The film section uses the generated advert sources and falls back to the 720p pair under 768px. Captions are not supplied yet.

See `docs/MEDIA_GUIDE.md`, `docs/MEDIA_TODO.md` and `docs/LICENSES.md`. The hero source licence, source URL and model release status are still pending. Do not approve the hero for production until they are recorded. `docs/typography-check.html` is a standalone visual check for the Hausa hooked letters ɓ, ɗ, ƙ and ƴ in Poppins, Space Grotesk, Noto Sans and Cairo. Open it directly in a browser.

## Review package

`npm run review:pack -- 2a-fix` writes `review/stage-2a-fix-review.zip`. The package contains the stage report, a four level file tree, key files, check logs, bundle sizes and JPEG screenshots. It captures the full home page for en, ha and ar in light and dark at 390px and 1440px, the header default and hover states, every button variant default and hover, the footer, the film section in light and dark, the favicon at 64px, the logo preview sheet, the mobile menu and the language switcher. The script runs lint, typecheck, unit tests, the i18n check, the dash check, the locked rules check, the contrast check, the production build, `npm audit`, the axe smoke test, the hero test and the interaction test against the exported site. It scans for secret-like strings and refuses to create a zip above 15 MB. Video files and `.env` files are excluded. The script needs the stage report at `docs/reviews/STAGE_<stage>_REVIEW.md` and a successful production build. A stage with a hyphen uses an underscore in the report file name, so `2a-fix` reads `docs/reviews/STAGE_2A_FIX_REVIEW.md`.

## Known limitations

- Next.js 16.4.6 static export generates malformed prefetch URLs for dynamic routes, such as `/en/__next.$d$locale.__PAGE__.txt`. The files exist under a different path, so every prefetch returns 404. Internal links therefore set `prefetch={false}` until the framework fixes the path. Client navigation still works.
- The hero video is delivered at 1920x1080 on landscape and 540x960 on portrait screens. The portrait crop is centred by default, so a subject near the edge may be cut. Use `--focus=` and recheck the crop if the footage changes.
- The hero source licence, source URL, contributor and model release status are not recorded yet. See `docs/LICENSES.md`. The hero must not be approved for production until the pre-launch gate in that file is complete.
- The advert source licence, source URL, contributor and model release status are not recorded yet. English, Hausa and Arabic captions are not supplied. See `docs/LICENSES.md` and `docs/MEDIA_TODO.md`.
- Content photography for the home sections and inner pages is not supplied yet. `src/config/media.ts` marks those slots unavailable, so they show a brand gradient instead of a fake image. See `MEDIA_TODO.md`.
- Inner pages are localized stubs with `noindex`. They exist so navigation has no dead links and are not listed in `sitemap.xml`.

## Testing

```bash
npm run test
npm run check:i18n
npm run check:dashes
npm run lint
npm run typecheck
npm run build
npm run test:a11y-smoke
npm run test:hero
npm run test:interaction
npm run check:contrast
```

`npm run test:a11y-smoke` renders the site with Playwright and runs axe with the WCAG A and AA tags for English, Hausa and Arabic, in light and dark mode, at 390x844 and 1440x900. It also scans the film section and footer in both themes. It prints the rule id, help URL and failing selector for each violation. `npm run test:interaction` checks every header color state and every button variant with a pointer. The review pack runs the same checks against the exported site. The full end to end suite is part of Stage 5.

## Deployment

See `DEPLOYMENT.md` for the Namecheap cPanel upload process, Apache requirements and Cloudflare notes.

## Security

See `SECURITY.md` for the rules that apply now and the backend rules that will apply in later phases. The security review workflow uses the Claude Code security review action and expects the `CLAUDE_API_KEY` repository secret. The key is never stored in the repository.
>>>>>>> 60301a7 (Stage 1: foundation, layout, themes and hero)
