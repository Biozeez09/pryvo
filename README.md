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

| Script                            | Purpose                                                              |
| --------------------------------- | -------------------------------------------------------------------- |
| `npm run dev`                     | Start the local Next.js dev server                                   |
| `npm run build`                   | Check translations and dashes, then build the static site into `out` |
| `npm run preview`                 | Serve the contents of `out` locally                                  |
| `npm run lint`                    | Run ESLint                                                           |
| `npm run typecheck`               | Run the TypeScript compiler with no emit                             |
| `npm run test`                    | Run Vitest unit tests                                                |
| `npm run test:watch`              | Run Vitest in watch mode                                             |
| `npm run test:e2e`                | Run Playwright end to end tests, expanded in Stage 5                 |
| `npm run check:i18n`              | Fail if any locale has a missing or extra message key                |
| `npm run check:dashes`            | Fail if an en dash or em dash appears in source, messages or docs    |
| `npm run docs:translation-review` | Regenerate `docs/TRANSLATION_REVIEW.md` from `messages/en.json`      |
| `npm run format`                  | Format with Prettier                                                 |
| `npm run format:check`            | Check formatting without writing                                     |

`npm run build` runs the i18n and dash checks automatically through `prebuild`.

## Structure

```text
messages/                 Translation catalogues for en, ha and ar
public/                   Static assets copied to out, including .htaccess
  images/                 Supplied Pryvo logo files, never edited
scripts/                  Repository checks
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

The three supplied logo files in `public/images` are used exactly as provided. They are never renamed, redrawn, recoloured or distorted. The header logo is navy, so it sits on a neutral logo plate for contrast over the hero and in dark mode.

See `docs/MEDIA_GUIDE.md` and `docs/MEDIA_TODO.md`. `docs/typography-check.html` is a standalone visual check for the Hausa hooked letters ɓ, ɗ, ƙ and ƴ in Poppins, Space Grotesk, Noto Sans and Cairo. Open it directly in a browser.

## Known limitations

- Next.js 16.4.6 static export generates malformed prefetch URLs for dynamic routes, such as `/en/__next.$d$locale.__PAGE__.txt`. The files exist under a different path, so every prefetch returns 404. Internal links therefore set `prefetch={false}` until the framework fixes the path. Client navigation still works.
- The hero video and content photography are not supplied yet. `src/config/media.ts` marks them unavailable, so the hero shows a brand gradient instead of a fake image. See `MEDIA_TODO.md`.
- Inner pages are localized stubs with `noindex`. They exist so navigation has no dead links and are not listed in `sitemap.xml`.

## Testing

```bash
npm run test
npm run check:i18n
npm run check:dashes
npm run lint
npm run typecheck
npm run build
```

Playwright and axe are installed and configured. The full cross locale, theme and device suite is part of Stage 5.

## Deployment

See `DEPLOYMENT.md` for the Namecheap cPanel upload process, Apache requirements and Cloudflare notes.

## Security

See `SECURITY.md` for the rules that apply now and the backend rules that will apply in later phases. The security review workflow uses the Claude Code security review action and expects the `CLAUDE_API_KEY` repository secret. The key is never stored in the repository.
>>>>>>> 60301a7 (Stage 1: foundation, layout, themes and hero)
