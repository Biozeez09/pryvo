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

Do not hotlink stock images. Download the licensed file, record the licence, and serve a local copy from `public/media`.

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

Store receipts in the company's secure drive, not in this public repository. A simple `docs/media-licences.md` record without receipts can be committed if it contains no personal data.

## Faces and sensitive placements

- Use paid licences with model releases for any face that appears near Pryvo branding, the hero, the operator programme or the business page.
- Do not use a face to imply verification, police or government endorsement, safety certification or a testimonial.
- Avoid images that show identifiable number plates, home addresses, documents or screens with personal data.
- Avoid images of people in distress or unsafe situations.
- For safety content, prefer a calm, ordinary scene, not a staged accident.

## Sizes, formats and quality

Images:

- Hero poster: 1920x1080, AVIF with WebP fallback, under 180KB. A mobile crop can be 1080x1350.
- Split sections: 1200x900, AVIF with WebP fallback, under 140KB.
- Inner page imagery: 1600x1000, AVIF with WebP fallback, under 160KB.
- Open Graph card: 1200x630, PNG or JPG, under 300KB.

Video:

- Desktop: 1920x1080, 8 to 12 seconds, 24 to 30fps, no audio track, MP4 H.264 and WebM VP9, under 4MB.
- Mobile: 960x540 or a 4:5 crop, 8 to 12 seconds, no audio track, MP4 and WebM, under 1.5MB.
- The clip should loop cleanly and should not contain fast flashes.
- Remove the audio stream completely. Do not rely on `muted` alone.

## Conversion commands

```bash
ffmpeg -i source.mp4 -an -vf "scale=1920:-2" -c:v libx264 -crf 26 -preset slow -movflags +faststart public/media/hero/pryvo-hero-desktop.mp4
ffmpeg -i source.mp4 -an -vf "scale=1920:-2" -c:v libvpx-vp9 -crf 34 -b:v 0 public/media/hero/pryvo-hero-desktop.webm
ffmpeg -i source.mp4 -an -vf "scale=960:-2" -c:v libx264 -crf 28 -preset slow -movflags +faststart public/media/hero/pryvo-hero-mobile.mp4
ffmpeg -i source.mp4 -an -vf "scale=960:-2" -c:v libvpx-vp9 -crf 36 -b:v 0 public/media/hero/pryvo-hero-mobile.webm
ffmpeg -i source.mp4 -frames:v 1 -q:v 2 public/media/hero/pryvo-hero-poster.jpg
avifenc --min 20 --max 32 public/media/hero/pryvo-hero-poster.jpg public/media/hero/pryvo-hero-poster.avif
cwebp -q 72 public/media/hero/pryvo-hero-poster.jpg -o public/media/hero/pryvo-hero-poster.webp
```

Delete the temporary JPG after conversion if it is not referenced.

## Adding an asset

1. Put the optimized file at the path recorded in `src/config/media.ts`.
2. Set `available: true` on that slot.
3. Add or update the translated alt key in `messages/en.json`, `messages/ha.json` and `messages/ar.json`.
4. Run `npm run check:i18n`.
5. Run `npm run build` and inspect the page in both themes and all three locales.
6. Add the licence record.
7. Update `MEDIA_TODO.md`.

No component contains a hardcoded image path. If a path must change, change it in `src/config/media.ts` only.

## Alt text

Alt text describes what matters in the image, not every detail.

- Good: "A market trader hands a parcel to a dispatch rider in Lagos."
- Bad: "Image."
- Bad: "Pryvo verified rider." That claims verification in a photo caption.

Alt text is translated for every locale. Decorative media that repeats nearby text should use an empty alt, but hero and content images are informative and need real alt text.

## Fallback behavior

When a slot is missing, `MediaImage` renders a neutral brand gradient. This is deliberate. A fake photo, a stock placeholder or an AI image is never used as a fallback.

The hero video is skipped when the visitor has Data Saver on, a slow connection or `prefers-reduced-motion`. The poster remains. When both poster and video are missing, the brand gradient remains. The pause and play button only appears when a video is actually available.
