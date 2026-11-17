# Media guide

Pryvo must show real people and real places. Every photo and every video frame must be licensed, credited where the licence requires it, and safe to use for a commercial product.

## Hard rules

- Use real photography and real footage of real people only.
- Never generate images with AI.
- Never use placeholder or fake people services.
- Never use an image found online without a licence.
- Never copy an image from a competitor, a social post, a news article or a search result.
- Never imply that a photographed person works for Pryvo, uses Pryvo or endorses Pryvo.
- Never use a photo that suggests a live product, a live app screen or a live partnership that does not exist.
- Do not edit the supplied logos. They are used exactly as provided.
- Keep receipts for every licence.

## Approved sources

Prefer paid stock libraries for any face used in a key brand placement. Good options include Adobe Stock, Getty Images, Shutterstock, iStock and Alamy. Free options such as Unsplash and Pexels are acceptable for secondary imagery when the licence clearly covers commercial use. Read the licence for every asset.

Do not hotlink stock images. Download the licensed file, record the licence, and serve a local copy from `public/images` or `public/videos`.

## Licence records

For each asset, keep a record with:

- Asset file name and media slot id
- Source and contributor
- Licence type and licence id
- Date of purchase or download
- Receipt or invoice
- Permitted uses and any restrictions
- Whether a model release is included
- Whether a property release is included

Store receipts in the company's secure drive, not in this public repository. `docs/LICENSES.md` holds the licence record without receipts or personal data. Keep it current in the same change that adds or replaces a media file.

## Faces and sensitive placements

- Use paid licences with model releases for any face that appears near Pryvo branding, the hero, the operator programme or the business page.
- Do not use a face to imply verification, police or government endorsement, safety certification or a testimonial.
- Avoid images that show identifiable number plates, home addresses, documents or screens with personal data.
- Avoid images of people in distress or unsafe situations.
- For safety content, prefer a calm, ordinary scene, not a staged accident.

## Folder layout

```text
media-source/hero/        Original licensed clip, git ignored, never modified
public/videos/            Optimised hero MP4 and WebM files, desktop and portrait
public/images/            Supplied brand originals plus optimised hero posters
public/images/brand/      Optimised logo, favicon, Apple touch and manifest icons
```

Put the hero source at `media-source/hero/hero-source.<ext>` and the advert source at `media-source/advert/motion-source.<ext>`. Supported inputs are MP4, MOV, M4V, WebM, MKV and AVI. The optimiser selects those exact source names and never selects the first file in the folder. It warns and ignores a `motion-source.*` file in `media-source/hero/`, because that name belongs to the advert. The folders are ignored by Git so that large originals and unconfirmed licences never enter the repository.

## Sizes, formats and quality

Images:

- Hero poster: 1920x1080, WebP, under 200KB. The script uses the source resolution and never upscales.
- Portrait hero poster: 540x960, a true 9:16 centre crop, WebP, under 150KB.
- Brand header logo: 2x the 32px display height, WebP. Footer logo: 2x the 116px desktop width, WebP.
- Favicon: ICO with 16, 32 and 48px entries. Apple touch: 180x180 PNG. Manifest icons: 192x192 and 512x512 PNG.
- Split sections: 1200x900, AVIF with WebP fallback, under 140KB.
- Inner page imagery: 1600x1000, AVIF with WebP fallback, under 160KB.
- Open Graph card: 1200x630, PNG or JPG, under 300KB.

Video:

- Hero desktop: 1920x1080, 12 seconds maximum, 24fps, no audio track, MP4 H.264 and WebM VP9, under 6MB each.
- Hero portrait: 540x960, 12 seconds maximum, 24fps, no audio track, MP4 and WebM, under 1MB each.
- Advert 1080: 1920x1080, MP4 H.264 with AAC 96kbps and WebM VP9 with Opus 80kbps, under 6MB each.
- Advert 720: 1280x720, same codecs, under 3.5MB each.
- Advert 540: 960x540, same codecs, under 2.2MB each. Do not upscale a smaller source into a tier.
- Advert poster: 1920x1080, WebP, under 300KB.
- The hero clip should loop cleanly and should not contain fast flashes.
- Remove the hero audio stream completely. Do not rely on `muted` alone. Keep advert audio because the film has a soundtrack.

The script never upscales. A 1080p source produces a 1920x1080 desktop pair and a 540x960 portrait pair. A smaller source keeps its own resolution. Replace the source with larger footage if the final hero needs more detail. After replacing the source, run `npm run media:optimize`; the script writes the real dimensions and byte sizes to `src/config/media.generated.json`, and `src/config/media.ts` reads them. Do not duplicate the dimensions by hand.

## Optimising the hero

`npm run media:optimize` requires `ffmpeg` and `ffprobe` on the PATH. If either tool is missing, the script stops and prints install commands for Windows, macOS and Linux.

```bash
# 1. Put the licensed clip in media-source/hero/
# 2. Run the optimiser
npm run media:optimize
# Optional: move the portrait crop focus to the left or right
npm run media:optimize -- --focus=0.4
# 3. Review the reported sizes and dimensions
# 4. Commit the updated src/config/media.generated.json
```

The script writes these six files:

```text
public/videos/hero-desktop.mp4
public/videos/hero-desktop.webm
public/videos/hero-portrait.mp4
public/videos/hero-portrait.webm
public/images/hero-poster.webp
public/images/hero-poster-portrait.webp
```

It trims to at most 12 seconds, removes audio and data streams, sets 24fps, strips metadata, uses H.264 for MP4 and VP9 for WebM, adds `faststart` to the MP4 files and takes both WebP posters at about 2 seconds. The portrait files are a 9:16 centre crop of the full height. The focus point defaults to 0.5 and can be set with `--focus=` or `HERO_PORTRAIT_FOCUS`. The original file is never changed.

## Optimising brand images

`npm run brand:optimize` requires ImageMagick with ICO support and resizes the supplied artwork without redrawing, recolouring or distorting it. It writes `header-logo.webp`, `footer-logo.webp`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png` and `icon-512.png` to `public/images/brand/`, plus `src/config/brand.generated.json`. It never edits the supplied files in `public/images/`.

The three originals are removed from `out/images` by `npm run postbuild` and denied by `public/.htaccess`. The 4520px square favicon source is never served. Keep the originals in the repository so the supplied artwork is not lost, and wire every page through `src/config/media.ts` and the generated manifest, not hardcoded paths. `npm run brand:optimize` also writes a content hash to `src/config/brand.generated.json`, the icon links and `public/site.webmanifest`, so a browser cannot keep an old icon.

## Overlay and contrast

The hero overlay is a navy wash at `#0B1F3A` exposed as CSS variables in `src/app/globals.css`. Landscape runs at 90 degrees from 0.88 on the text edge to 0.62 on the far edge, with stops at 0.88, 0.78, 0.68 and 0.62. In Arabic the gradient is mirrored so the stronger stop stays under the text. Portrait, on any viewport width, runs at 180 degrees from 0.88 at the top to 0.82 at 58 percent and 0.72 at the bottom. The stronger portrait wash keeps the emerald hero words above 3:1.

Verify contrast whenever the poster or video changes:

1. Load the generated poster, not a screenshot, so the overlay is not baked in.
2. Limit the sample to the band where the headline and body copy sit, across both text directions.
3. Apply the local overlay alpha for each pixel using the CSS stops above.
4. Check white text and the 85 percent white body copy against the resulting colour. Normal text needs at least 4.5:1 and large text needs at least 3:1.

Measured on the current posters with the local overlay alpha per pixel:

| Tier     | Worst headline contrast | Worst emerald accent contrast | Worst body contrast |
| -------- | ----------------------- | ----------------------------- | ------------------- |
| Desktop  | 8.49:1                  | 3.35:1                        | 7.91:1              |
| Tablet   | 8.55:1                  | 3.37:1                        | 6.87:1              |
| Portrait | 9.49:1                  | 3.74:1                        | 7.39:1              |

All tiers pass WCAG AA for normal text, large text and the emerald accent words. `npm run contrast:hero` samples frames across the whole loop and writes `docs/hero-contrast.json`. `npm run check:contrast` reads that evidence in CI, so CI does not need ffmpeg. Re-run the hero sampler if the clip, the poster time or the overlay variables change, and record the new result in the stage review.

## Adding an asset

1. Put the optimized file at the path recorded in `src/config/media.ts`.
2. Set `available: true` on that slot.
3. Add or update the translated alt key in `messages/en.json`, `messages/ha.json` and `messages/ar.json`.
4. Run `npm run check:i18n`.
5. Run `npm run build` and inspect the page in both themes and all three locales.
6. Add or update the record in `docs/LICENSES.md`.
7. Update `MEDIA_TODO.md`.

No component contains a hardcoded image path. If a path must change, change it in `src/config/media.ts` only.

## Alt text

Alt text describes what matters in the image, not every detail.

- Good: "A market trader hands a parcel to a dispatch rider in Lagos."
- Bad: "Image."
- Bad: "Pryvo verified rider." That claims verification in a photo caption.

Alt text is translated for every locale. Decorative media that repeats nearby text should use an empty alt, but hero and content images are informative and need real alt text.

The current hero strings deliberately avoid naming a place, a person type or an unconfirmed detail. They must be confirmed against the footage before launch:

| Key                | Locale | String                                                                 |
| ------------------ | ------ | ---------------------------------------------------------------------- |
| `media.heroPoster` | en     | Still image from the background video at the top of the home page      |
| `media.heroPoster` | ha     | Hoto a tsaye daga bidiyon baya a saman shafin gida                      |
| `media.heroPoster` | ar     | صورة ثابتة من الفيديو الخلفي في أعلى الصفحة الرئيسية                    |
| `media.heroVideo`  | en     | Background video at the top of the home page                           |
| `media.heroVideo`  | ha     | Bidiyon baya a saman shafin gida                                       |
| `media.heroVideo`  | ar     | فيديو خلفي في أعلى الصفحة الرئيسية                                     |

If a reviewer confirms a place or person type in the footage, update all three locales in the same change and run `npm run check:i18n`. Until then, do not add a city, country, operator type or passenger description that the footage does not prove.

## Fallback behavior

When a slot is missing, `MediaImage` renders a neutral brand gradient. This is deliberate. A fake photo, a stock placeholder or an AI image is never used as a fallback.

The hero video is skipped when the visitor has Data Saver on, a slow connection or `prefers-reduced-motion`. The poster remains. When a video file is unavailable or fails to load, the poster remains and a slow zoom is applied unless reduced motion is on. When both poster and video are missing, the brand gradient remains and the slot is listed in `MEDIA_TODO.md`. The pause and play button only appears when a video is actually available.
