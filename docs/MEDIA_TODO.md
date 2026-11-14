# Media TODO

All image and video slots are defined in `src/config/media.ts`. A slot with `available: false` renders the neutral brand gradient until a licensed file is added. Do not use fake photos, AI images or unlicensed files.

## Supplied logos, complete

| Slot        | File                                  | Status                                                                              |
| ----------- | ------------------------------------- | ----------------------------------------------------------------------------------- |
| Header logo | `/images/pryvo-logo-header.png`       | Supplied. Navy and blue artwork. Used on a neutral plate for contrast. Do not edit. |
| Footer logo | `/images/pryvo-logo-footer.png`       | Supplied. Emerald and white artwork. Used on the navy footer. Do not edit.          |
| Favicon     | `/images/pryvo-logistics-favicon.png` | Supplied. Do not edit.                                                              |

The supplied favicon is very large at 4801x4801 and about 218KB. Ask the brand owner for optimized 512x512 and 180x180 exports before launch. Do not resize or redraw the supplied file inside this repository.

## Missing media

| Slot               | File                                             | Recommended size                                | Alt key                | Search terms                                                                                                   |
| ------------------ | ------------------------------------------------ | ----------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| Hero poster        | `/media/hero/pryvo-hero-poster.avif`             | 1920x1080 AVIF plus WebP, under 180KB           | `media.heroPoster`     | Lagos bus passengers; Nigerian commuters street; dispatch rider Nigeria; Nigerian market parcel delivery       |
| Hero video desktop | `/media/hero/pryvo-hero-desktop.mp4` and `.webm` | 1920x1080, 8 to 12s, no audio, under 4MB        | `media.heroPoster`     | Nigeria transport b roll; Lagos traffic footage; Nigerian delivery rider footage; Nigerian bus station footage |
| Hero video mobile  | `/media/hero/pryvo-hero-mobile.mp4` and `.webm`  | 960x540 or 4:5, 8 to 12s, no audio, under 1.5MB | `media.heroPoster`     | Same as desktop                                                                                                |
| Home, empty seats  | `/media/home/pryvo-empty-seats.avif`             | 1200x900, under 140KB                           | `media.homeEmptySeats` | Nigerian bus passenger window; shared bus Nigeria; Lagos commuter                                              |
| Home, operators    | `/media/home/pryvo-operators.avif`               | 1200x900, under 140KB                           | `media.homeOperators`  | Nigerian truck driver; Nigerian bus driver phone; dispatch rider Nigeria                                       |
| Home, businesses   | `/media/home/pryvo-businesses.avif`              | 1200x900, under 140KB                           | `media.homeBusinesses` | Nigerian business owner parcels; Nigerian market trader; warehouse worker Nigeria                              |
| Home, safety       | `/media/home/pryvo-safety.avif`                  | 1200x900, under 140KB                           | `media.homeSafety`     | Nigerian woman using phone; passenger phone Nigeria; Nigerian family travel                                    |
| Travel page        | `/media/pages/pryvo-travel.avif`                 | 1600x1000, under 160KB                          | `media.travelHero`     | Lagos bus passengers; Nigerian intercity bus; Nigerian commuters                                               |
| Send goods page    | `/media/pages/pryvo-send-goods.avif`             | 1600x1000, under 160KB                          | `media.goodsHero`      | Nigerian parcel delivery; market trader parcel Nigeria; courier Nigeria                                        |
| Operators page     | `/media/pages/pryvo-operators.avif`              | 1600x1000, under 160KB                          | `media.operatorsHero`  | Nigerian bus driver; Nigerian truck owner; dispatch rider Nigeria                                              |
| Businesses page    | `/media/pages/pryvo-businesses.avif`             | 1600x1000, under 160KB                          | `media.businessesHero` | Nigerian business team; Nigerian warehouse; corporate transport Nigeria                                        |
| Safety page        | `/media/pages/pryvo-safety.avif`                 | 1600x1000, under 160KB                          | `media.safetyHero`     | Nigerian passenger phone; safe journey Nigeria; Nigerian family travel                                         |
| About page         | `/media/pages/pryvo-about.avif`                  | 1600x1000, under 160KB                          | `media.aboutHero`      | Nigerian people city; Nigerian market; Nigeria street life                                                     |
| Open Graph card    | `/media/og/pryvo-og.png`                         | 1200x630, under 300KB                           | `media.ogDefault`      | None, design a branded card                                                                                    |

## Notes for the media owner

- The hero currently uses the brand gradient because both poster and video are missing. The page is fully usable but not visually final.
- Add the poster first. It is the fallback for slow connections, Data Saver and reduced motion.
- The hero video must have no audio track and must loop cleanly.
- Keep licence receipts for every file. Use paid licences for faces in the hero, operator and business placements.
- Use real street scenes from Nigeria. Do not use a generic skyline that could be mistaken for a different country.
- No photo may suggest that a person is verified by Pryvo, employed by Pryvo, or endorsing Pryvo.
