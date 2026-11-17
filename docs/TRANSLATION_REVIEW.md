# Translation review

Status: all English, Hausa and Arabic copy in this repository is a draft. Native speakers and a lawyer must review it before launch. This file is generated from `messages/en.json`. Run `npm run docs:translation-review` after changing any catalogue.

## How to review

1. Open `messages/en.json` first. It is the source copy.
2. Compare `messages/ha.json` and `messages/ar.json` key by key. The `npm run check:i18n` script proves parity, not quality.
3. Check meaning, tone, grammar, punctuation and length in the interface.
4. Check Arabic right to left rendering, joining letters and the absence of letter spacing.
5. Check Hausa hooked letters ɓ, ɗ, ƙ and ƴ. They must not fall back to a mismatched font.
6. Use Western digits 0 to 9 in every locale, including Arabic. Format naira with `Intl.NumberFormat` and the ₦ symbol.
7. Never mix two languages on one page.

## High risk areas

- Legal text: `pages.privacy.lead` and `pages.terms.lead` are placeholders. The full policies must be written and reviewed by a lawyer before launch.
- Safety and trust: any claim about verification, tracking, emergency tools, trip sharing, receipts or payment protection must match what the product actually does.
- Payments: the hero says "pay safely". Confirm that wording is acceptable before any payment feature is live. Do not promise escrow, refunds or insurance unless the legal and product teams approve the exact wording.
- Operators: the Founding Partner Programme and the promise of extra income must be checked for accuracy and for local regulatory wording.
- Pre-launch status: no copy may imply that the website, mobile apps, bookings, payouts or tracking are live.
- Hausa alt text: `media.heroPoster` now reads "Hoto maras motsi daga bidiyon baya a saman shafin gida". A native reviewer must confirm "maras motsi" and "bidiyon baya". The same reviewer should check every use of "bidiyon baya".
- Home commitments: `home.process` and `home.offer` describe what is being built. Confirm each commitment against the product before launch.
- Roadmap: `home.offer.roadmap` must stay free of dates, statistics and invented numbers.
- Hero accent words: the English title highlights "Move" and "Nigeria". The Hausa draft highlights "aika" and "Najeriya". The Arabic draft highlights "انقل" and "نيجيريا". Native reviewers must confirm that these are the words that carry the same emphasis and that highlighting them reads naturally.
- Hausa Move verb: `aika` means send. Reviewers must choose the best Hausa verb for Move that covers both travelling and sending goods. The same decision applies to `home.languages.samples.ha` and the hero.
- Section 6 seats: the English, Hausa and Arabic drafts describe booking, payment and trip sharing that are not live. They must stay consistent with the planned product.
- Section 7 operators: the dashboard is a decorative preview. The copy must not imply that earnings, bookings or ratings are live. Commission, payout timing and founding partner benefits need owner approval.
- Section 8 business: invoicing and dedicated account management are planned only. The Arabic and Hausa drafts must not use wording that suggests these features exist.
- Section 9 languages: the English, Hausa and Arabic sample headlines are drafts. Native reviewers must check all three samples and the direction labels. The Arabic sample uses the Arabic script inside a left to right page, and the Arabic card itself must render right to left.
- Section 10 app: the phone outlines are decorative. No copy may imply that an app can be downloaded or that a store listing exists.
- Section 11 FAQ: all eight answers are pre-launch statements. The launch date, first city, fares, commission, payment methods, verification steps, invoicing and founding partner benefits are not confirmed. The owner and a native reviewer must check every answer.
- Section 12 call to action: no launch date or booking promise may be added.

## Every key (304 keys)

| Key | English draft | Review focus |
| --- | --- | --- |
| `meta.siteName` | Pryvo Logistics | Search and social wording. Check length, accuracy and proper nouns. |
| `meta.home.title` | Pryvo Logistics: move anything, anywhere in Nigeria | Search and social wording. Check length, accuracy and proper nouns. |
| `meta.home.description` | Book a seat, send a parcel or hire a truck. Compare options, pay safely and track every journey. Pryvo is coming soon. | Search and social wording. Check length, accuracy and proper nouns. |
| `meta.notFound.title` | Page not found | Search and social wording. Check length, accuracy and proper nouns. |
| `meta.notFound.description` | The page you are looking for does not exist. | Search and social wording. Check length, accuracy and proper nouns. |
| `common.skipToContent` | Skip to main content | Interface label. Check native UI convention, tone and length. |
| `common.home` | Home | Interface label. Check native UI convention, tone and length. |
| `common.menu` | Menu | Interface label. Check native UI convention, tone and length. |
| `common.openMenu` | Open menu | Interface label. Check native UI convention, tone and length. |
| `common.closeMenu` | Close menu | Interface label. Check native UI convention, tone and length. |
| `common.close` | Close | Interface label. Check native UI convention, tone and length. |
| `common.language` | Language | Interface label. Check native UI convention, tone and length. |
| `common.selectLanguage` | Select language | Interface label. Check native UI convention, tone and length. |
| `common.theme` | Theme | Interface label. Check native UI convention, tone and length. |
| `common.toggleTheme` | Switch between light and dark mode | Interface label. Check native UI convention, tone and length. |
| `common.light` | Light | Interface label. Check native UI convention, tone and length. |
| `common.dark` | Dark | Interface label. Check native UI convention, tone and length. |
| `common.system` | Device setting | Interface label. Check native UI convention, tone and length. |
| `common.pauseVideo` | Pause background video | Interface label. Check native UI convention, tone and length. |
| `common.playVideo` | Play background video | Interface label. Check native UI convention, tone and length. |
| `common.joinWaitlist` | Join the waitlist | Interface label. Check native UI convention, tone and length. |
| `common.comingSoon` | Coming soon | Interface label. Check native UI convention, tone and length. |
| `common.preLaunch` | Pryvo is preparing to launch | Interface label. Check native UI convention, tone and length. |
| `common.backHome` | Back to home | Interface label. Check native UI convention, tone and length. |
| `common.loading` | Loading | Interface label. Check native UI convention, tone and length. |
| `common.externalLink` | Opens in a new tab | Interface label. Check native UI convention, tone and length. |
| `nav.travel` | Travel | Navigation label. Keep it short and consistent with the page title. |
| `nav.sendGoods` | Send goods | Navigation label. Keep it short and consistent with the page title. |
| `nav.operators` | Operators | Navigation label. Keep it short and consistent with the page title. |
| `nav.businesses` | Businesses | Navigation label. Keep it short and consistent with the page title. |
| `nav.howItWorks` | How it works | Navigation label. Keep it short and consistent with the page title. |
| `nav.safety` | Safety and trust | Navigation label. Keep it short and consistent with the page title. |
| `nav.about` | About | Navigation label. Keep it short and consistent with the page title. |
| `nav.faq` | FAQ | Navigation label. Keep it short and consistent with the page title. |
| `nav.contact` | Contact | Navigation label. Keep it short and consistent with the page title. |
| `nav.waitlist` | Waitlist | Navigation label. Keep it short and consistent with the page title. |
| `nav.operatorRegistration` | Operator pre-registration | Navigation label. Keep it short and consistent with the page title. |
| `nav.privacy` | Privacy | Navigation label. Keep it short and consistent with the page title. |
| `nav.terms` | Terms | Navigation label. Keep it short and consistent with the page title. |
| `nav.move` | Move | Navigation label. Keep it short and consistent with the page title. |
| `nav.company` | Company | Navigation label. Keep it short and consistent with the page title. |
| `nav.legal` | Legal | Navigation label. Keep it short and consistent with the page title. |
| `hero.title` | <accent>Move</accent> anything, anywhere in <accent>Nigeria</accent>. | Primary message. Must stay honest while Pryvo is pre-launch. Hero accent words need native review. |
| `hero.description` | Book a seat, send a parcel or hire a truck. Compare options, pay safely and track every journey. | Primary message. Must stay honest while Pryvo is pre-launch. Hero accent words need native review. |
| `hero.primaryCta` | Book or send | Primary message. Must stay honest while Pryvo is pre-launch. Hero accent words need native review. |
| `hero.secondaryCta` | Earn with Pryvo | Primary message. Must stay honest while Pryvo is pre-launch. Hero accent words need native review. |
| `media.heroPoster` | Still image from the background video at the top of the home page | Alternative text. Hausa draft now reads 'Hoto maras motsi'. Native review needed for 'maras motsi' and 'bidiyon baya'. |
| `media.heroVideo` | Background video at the top of the home page | Alternative text. Native review needed for 'bidiyon baya' in the Hausa draft. |
| `media.homeAbout` | Placeholder for the about section image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.advertPoster` | Placeholder for the advert film poster | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.advertVideo` | Pryvo advert film | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeEmptySeats` | Placeholder for the empty seats image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeOperators` | Placeholder for the operators image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeBusinesses` | Placeholder for the businesses image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeSafety` | Placeholder for the safety image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.travelHero` | Placeholder for the travel page image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.goodsHero` | Placeholder for the send goods page image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.operatorsHero` | Placeholder for the operators page image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.businessesHero` | Placeholder for the businesses page image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.safetyHero` | Placeholder for the safety page image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.aboutHero` | Placeholder for the about page image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.ogDefault` | Pryvo Logistics share card | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `home.about.title` | The trusted bridge for every move. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.lead` | Pryvo connects people and businesses with verified operators, so moving something is simple, clear and safe. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.everyMove.title` | One place for everything that moves | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.everyMove.body` | People, parcels, business stock and cargo. Start in one place and compare your options. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.clearPrices.title` | Clear prices to compare | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.clearPrices.body` | See what each option costs before you choose. No surprises at the end. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.verified.title` | Verified operators and tracked trips | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.verified.body` | We check operators before they join. You can follow the trip and share it with someone you trust. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.missionLabel` | Our mission | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.about.mission` | We are not a transport company. We are the trusted bridge that gets Nigeria moving. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.title` | Built so you can trust every trip. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.lead` | Four clear steps, from the first check to the final payment. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.link` | Read how we protect every trip | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.steps.verify.title` | Verify | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.steps.verify.body` | We check identity, documents and vehicles before an operator joins. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.steps.match.title` | Match | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.steps.match.body` | You see suitable options, prices and times, then choose what works for you. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.steps.track.title` | Track | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.steps.track.body` | Follow the trip as it happens and share the journey with someone you trust. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.steps.settle.title` | Settle | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.steps.settle.body` | Payment and receipts stay in one place, so both sides know where they stand. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.reliable.title` | Reliable | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.reliable.one` | Operators confirm before a trip starts. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.reliable.two` | You get clear pickup and arrival details. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.reliable.three` | Support is there when plans change. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.confident.title` | Confident | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.confident.one` | Prices are shown before you pay. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.confident.two` | Trip details are easy to find. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.confident.three` | Receipts are saved for you. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.trustworthy.title` | Trustworthy | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.trustworthy.one` | Verification happens before approval. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.trustworthy.two` | Trips can be shared with family. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.process.pillars.trustworthy.three` | Problems can be reported in the app. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.title` | One platform. More ways to move. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.lead` | Choose what fits today. More options are being built. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.people.title` | People | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.people.body` | Book a seat for daily travel or a journey across states. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.people.cta` | Explore travel | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.goods.title` | Goods | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.goods.body` | Send a parcel, business stock or something larger. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.goods.cta` | Send goods | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.services.title` | Services | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.services.body` | Find help with deliveries, errands and business logistics. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.services.cta` | See services | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.emptySeats.title` | Empty seats and spare cargo space | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.emptySeats.body` | Operators earn more from trips they already make. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.emptySeats.cta` | Become a partner | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.corporate.title` | Corporate contracts | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.corporate.body` | Set up regular transport and logistics for your team. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.corporate.cta` | Talk to us | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.wallet.title` | Wallet and rewards | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.wallet.body` | Save, pay and track rewards in one place. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.wallet.cta` | Get updates | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.tiles.wallet.comingSoon` | Coming soon | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.roadmap.title` | Where we are going | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.roadmap.lead` | Three clear stops. No dates until each one is ready. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.roadmap.now.title` | Now | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.roadmap.now.body` | Build the core booking, tracking and payment experience. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.roadmap.next.title` | Next | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.roadmap.next.body` | Add more routes, more operators and business tools. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.roadmap.then.title` | Then | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.roadmap.then.body` | Grow across Nigeria with rewards and new services. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.waitlistCta` | Join the waitlist | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.offer.partnerCta` | Become a founding partner | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.title` | Every empty seat can carry someone. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.lead` | Travellers get a clear way to book. Operators get more from trips they already make. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.travellersTitle` | For travellers | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.travellers.one` | Compare open seats and times before you choose. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.travellers.two` | See the price before you pay. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.travellers.three` | Follow your trip and share it with someone you trust. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.operatorsTitle` | For operators | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.operators.one` | List seats and cargo space that would otherwise stay empty. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.operators.two` | Confirm each booking before the trip starts. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.operators.three` | Keep trip and payment details in one place. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.primaryCta` | Become a founding partner | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.secondaryCta` | Join the waitlist | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.seatLegendAvailable` | Open seat | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.seatLegendTaken` | Reserved seat | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.routeStart` | Start | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.routeEnd` | Destination | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.seats.previewLabel` | Decorative seat map preview | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.title` | Built around the work operators already do. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.lead` | Pryvo is planned as a marketplace for verified operators, not another transport company. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.benefits.earn.title` | More from every trip | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.benefits.earn.body` | Fill seats and spare cargo space that you already have. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.benefits.control.title` | Choose what you accept | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.benefits.control.body` | See the booking details before you confirm. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.benefits.onePlace.title` | One place to manage trips | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.benefits.onePlace.body` | Keep bookings, trip status and payment records together. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.stepsLabel` | From interest to a first booking | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.steps.register.title` | Register interest | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.steps.register.body` | Tell us about your vehicle and the routes you run. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.steps.verify.title` | Complete checks | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.steps.verify.body` | We will confirm identity, documents and vehicle details before approval. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.steps.start.title` | Start taking bookings | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.steps.start.body` | Accept work that fits your route when the platform opens. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.dashboardLabel` | Decorative operator dashboard preview | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.dashboard.earnings` | Earnings | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.dashboard.bookings` | Bookings | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.dashboard.reviews` | Ratings | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.typesTitle` | Operator types we plan to support | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.types.drivers` | Bus, car and shuttle drivers | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.types.couriers` | Parcel and dispatch riders | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.types.haulage` | Truck and haulage owners | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.types.fleet` | Small fleet operators | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.planned` | Commission, payout timing and founding partner benefits still need owner confirmation. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.primaryCta` | Pre-register as an operator | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.operators.secondaryCta` | See how safety works | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.title` | Moving your business should not be a side job. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.lead` | Pryvo for Business is planned to give teams one place to arrange transport and logistics. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.checklistLabel` | Business checklist | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.checklist.one` | Arrange staff travel and business trips. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.checklist.two` | Send stock, parcels and larger cargo. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.checklist.three` | Keep every booking in one account. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.checklist.four` | Use clear prices before you confirm. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.planned` | Invoicing and dedicated account management are planned, with details still to be confirmed. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.primaryCta` | Talk to us | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.business.secondaryCta` | See how it works | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.languages.title` | Built for the languages people actually use. | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.lead` | Pryvo is being designed in English, Hausa and Arabic from the start, not added later. | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.samplesTitle` | Example home page headlines | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.samples.en` | Move anything, anywhere in Nigeria. | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.samples.ha` | Aika ko ɗaukar komai, a ko'ina a Najeriya. | Native Hausa headline sample. The verb 'aika' means send. Reviewers must choose the best verb for Move that covers both travelling and sending goods. |
| `home.languages.samples.ar` | انقل أي شيء إلى أي مكان في نيجيريا. | Native Arabic headline sample. Confirm the imperative, the direction and the Nigeria wording. |
| `home.languages.open` | Open this language | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.directionLtr` | Left to right | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.directionRtl` | Right to left | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.commitments.plain.title` | Plain language first | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.commitments.plain.body` | Short sentences and clear actions, even on a small screen. | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.commitments.direction.title` | Right to left is a first class layout | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.commitments.direction.body` | Arabic pages mirror the layout, not just the words. | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.commitments.access.title` | Keyboard and screen reader support | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.commitments.access.body` | Every control works without a mouse. | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.languages.reviewNote` | Hausa and Arabic copy is in draft until native speakers review it. | Language and access copy. Confirm native language names, direction labels and the promise of right to left support. |
| `home.app.title` | The whole journey, in your hand. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.lead` | A customer app and an operator app are planned. Both are being designed for low end phones and slow networks. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.customerTitle` | For customers | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.customerBody` | Book, pay and follow a trip or parcel from one place. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.operatorTitle` | For operators | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.operatorBody` | See bookings, confirm trips and keep records in one place. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.customerPreview` | Decorative customer app phone outline | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.operatorPreview` | Decorative operator app phone outline | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.status` | The app is not available yet. No download links until it is ready. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.primaryCta` | Join the waitlist | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.accentCta` | Pre-register as an operator | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.faq.title` | Questions people ask before launch. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.lead` | Straight answers about where Pryvo is today. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.launch.question` | When will Pryvo launch? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.launch.answer` | We have not set a public launch date. Join the waitlist and we will tell you when booking opens. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.where.question` | Where will Pryvo operate first? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.where.answer` | The first city and corridor have not been confirmed. We will publish them when the decision is final. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.cost.question` | How much will a trip or delivery cost? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.cost.answer` | Fares, fees and commission are not final. You will see the price before you confirm anything. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.payments.question` | How will payments work? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.payments.answer` | Payments are being planned. We will explain the available methods, receipts and refund rules before launch. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.verification.question` | How are operators checked? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.verification.answer` | We plan to check identity, documents and vehicle details before approval. The final steps still need owner confirmation. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.tracking.question` | Can I track a trip or parcel? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.tracking.answer` | Trip and parcel tracking is planned. Sharing a journey with someone you trust is also planned. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.business.question` | Can my business get invoices? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.business.answer` | Invoicing and dedicated account management are planned for business accounts. The details are not final. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.join.question` | How do I join as an operator? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.join.answer` | Use the operator pre-registration page to register interest. Commission, payout timing and founding partner benefits still need owner confirmation. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.cta.title` | Be ready for the first route. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.cta.lead` | Join the waitlist for launch updates, or pre-register as a founding operator. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.cta.primaryCta` | Join the waitlist | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.cta.secondaryCta` | Become a founding partner | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.cta.note` | Pryvo is preparing to launch. No booking or payment is live yet. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `film.title` | See Pryvo in motion. | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.lead` | A short look at how moving with Pryvo will feel. | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.transcriptTitle` | Video description | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.transcript` | Pryvo connects people who need to move something with verified operators. This short film shows the journey from booking to arrival. The final film will include captions in English, Hausa and Arabic. | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.play` | Play video | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.pause` | Pause video | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.mute` | Mute video | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.unmute` | Unmute video | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.fullscreen` | Enter fullscreen | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.exitFullscreen` | Exit fullscreen | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.progress` | Video progress | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.captions` | Captions | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.transcriptShow` | Read the transcript | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.transcriptHide` | Hide the transcript | Video player label or description. Keep controls short, clear and easy to translate. |
| `film.error` | The video could not play. Please try again. | Video player label or description. Keep controls short, clear and easy to translate. |
| `pageShell.breadcrumb` | Breadcrumb | Inner page shell copy. Must not imply the feature is live. |
| `pageShell.ctaTitle` | Ready to move with confidence? | Inner page shell copy. Must not imply the feature is live. |
| `pageShell.ctaLead` | Join the waitlist and we will tell you when booking opens in your area. | Inner page shell copy. Must not imply the feature is live. |
| `pageShell.ctaPrimary` | Join the waitlist | Inner page shell copy. Must not imply the feature is live. |
| `pageShell.ctaSecondary` | Become a founding partner | Inner page shell copy. Must not imply the feature is live. |
| `footer.tagline` | One trusted place for people, goods and services across Nigeria. | Footer wording. Check legal and contact accuracy. |
| `footer.status` | Pryvo is preparing to launch. Join the waitlist for updates. | Footer wording. Check legal and contact accuracy. |
| `footer.contact` | Contact | Footer wording. Check legal and contact accuracy. |
| `footer.email` | Email | Footer wording. Check legal and contact accuracy. |
| `footer.phone` | Phone | Footer wording. Check legal and contact accuracy. |
| `footer.address` | Address | Footer wording. Check legal and contact accuracy. |
| `footer.follow` | Follow Pryvo | Footer wording. Check legal and contact accuracy. |
| `footer.rights` | All rights reserved. | Footer wording. Check legal and contact accuracy. |
| `footer.builtFor` | Built for Nigeria. | Footer wording. Check legal and contact accuracy. |
| `footer.onThisPage` | On this page | Footer wording. Check legal and contact accuracy. |
| `footer.sections.about` | About Pryvo | Footer wording. Check legal and contact accuracy. |
| `footer.sections.process` | How it works | Footer wording. Check legal and contact accuracy. |
| `footer.sections.offer` | What we offer | Footer wording. Check legal and contact accuracy. |
| `footer.sections.film` | Watch the film | Footer wording. Check legal and contact accuracy. |
| `footer.sections.seats` | Empty seats | Footer wording. Check legal and contact accuracy. |
| `footer.sections.operators` | For operators | Footer wording. Check legal and contact accuracy. |
| `footer.sections.business` | For businesses | Footer wording. Check legal and contact accuracy. |
| `footer.sections.languages` | Languages | Footer wording. Check legal and contact accuracy. |
| `footer.sections.app` | The app | Footer wording. Check legal and contact accuracy. |
| `footer.sections.faq` | Questions | Footer wording. Check legal and contact accuracy. |
| `footer.sections.cta` | Get started | Footer wording. Check legal and contact accuracy. |
| `pages.travel.title` | Travel | Page heading and lead. Must not imply the feature is live. |
| `pages.travel.lead` | Daily commutes, inter-state journeys, group travel and corporate transport will live here. | Page heading and lead. Must not imply the feature is live. |
| `pages.sendGoods.title` | Send goods | Page heading and lead. Must not imply the feature is live. |
| `pages.sendGoods.lead` | Parcels, business inventory, furniture and bulk cargo will live here. | Page heading and lead. Must not imply the feature is live. |
| `pages.operators.title` | Operators | Page heading and lead. Must not imply the feature is live. |
| `pages.operators.lead` | Turn empty seats and spare cargo space into extra income. Pre-register for the Founding Partner Programme. | Page heading and lead. Must not imply the feature is live. |
| `pages.businesses.title` | Businesses | Page heading and lead. Must not imply the feature is live. |
| `pages.businesses.lead` | Corporate transport, logistics support and bulk cargo for teams and markets. | Page heading and lead. Must not imply the feature is live. |
| `pages.howItWorks.title` | How it works | Page heading and lead. Must not imply the feature is live. |
| `pages.howItWorks.lead` | Choose what you want to move, compare options, pay safely and track the journey. | Page heading and lead. Must not imply the feature is live. |
| `pages.safety.title` | Safety and trust | Page heading and lead. Must not imply the feature is live. |
| `pages.safety.lead` | Verified operators, tracked journeys, trip sharing and digital receipts. | Page heading and lead. Must not imply the feature is live. |
| `pages.about.title` | About | Page heading and lead. Must not imply the feature is live. |
| `pages.about.lead` | Pryvo is a trusted digital bridge between people who need to move something and verified operators who can move it. | Page heading and lead. Must not imply the feature is live. |
| `pages.faq.title` | FAQ | Page heading and lead. Must not imply the feature is live. |
| `pages.faq.lead` | Answers to common questions before launch. | Page heading and lead. Must not imply the feature is live. |
| `pages.contact.title` | Contact | Page heading and lead. Must not imply the feature is live. |
| `pages.contact.lead` | Have a question? Send us a message and we will reply as soon as we can. | Page heading and lead. Must not imply the feature is live. |
| `pages.operatorRegistration.title` | Operator pre-registration | Page heading and lead. Must not imply the feature is live. |
| `pages.operatorRegistration.lead` | Register your interest in the Founding Partner Programme. | Page heading and lead. Must not imply the feature is live. |
| `pages.waitlist.title` | Waitlist | Page heading and lead. Must not imply the feature is live. |
| `pages.waitlist.lead` | Join the waitlist and we will tell you when booking opens. | Page heading and lead. Must not imply the feature is live. |
| `pages.privacy.title` | Privacy | Page heading and lead. Must not imply the feature is live. |
| `pages.privacy.lead` | Our privacy notice is being prepared and will be reviewed by a lawyer before launch. | Page heading and lead. Must not imply the feature is live. |
| `pages.terms.title` | Terms | Page heading and lead. Must not imply the feature is live. |
| `pages.terms.lead` | Our terms of use are being prepared and will be reviewed by a lawyer before launch. | Page heading and lead. Must not imply the feature is live. |
| `notFound.title` | We could not find that page. | Error and recovery wording. Keep it calm and plain. |
| `notFound.description` | The link may be old, or the page may have moved. You can go back home or join the waitlist. | Error and recovery wording. Keep it calm and plain. |
| `notFound.ctaHome` | Go to home | Error and recovery wording. Keep it calm and plain. |
| `notFound.ctaWaitlist` | Join the waitlist | Error and recovery wording. Keep it calm and plain. |
| `placeholder.notice` | This page is being prepared for launch. | Pre-launch notice. Must not promise a launch date. |
| `placeholder.body` | Pryvo is pre-launch. Join the waitlist and we will tell you when booking opens. | Pre-launch notice. Must not promise a launch date. |
| `placeholder.cta` | Join the waitlist | Pre-launch notice. Must not promise a launch date. |
