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
- Section 11 FAQ: all twelve answers are pre-launch statements. The launch date, first city, fares, commission, payment methods, verification steps, invoicing, languages and founding partner benefits are not confirmed. The owner and a native reviewer must check every answer.
- Section 12 call to action: no launch date or booking promise may be added.
- Stage 3A operator types: `home.operators.types.*` and `pages.operators.who.types.*` now use the approved list: bus operators, shuttle and van companies, keke riders and associations, taxi drivers and unions, dispatch riders, truck owners and small logistics businesses. Check the Hausa and Arabic terms with a native reviewer.
- Stage 3A verification: the nine steps, document list and five status labels in `pages.operators.join.*` are drafts. The owner must confirm them and legal must review the agreement and consent wording.
- Stage 3A founding partners: reduced commission, early access, free promotion, Verified Partner badge and first 100 places are Needs owner decision. Do not promote them as benefits until confirmed.
- Stage 3A comparison skeleton: `pages.travel.compare.*` has labelled bars and no prices or numbers. Native reviewers must confirm the caption says prices appear at launch.
- Stage 3A media slots: `pages.*` image slots use translated alt text that describes only the visible placeholder surface. Native reviewers must recheck alt text if real photos replace the gradients.
- Stage 3B Send Goods photos: `media.sendGoodsBg1`, `media.sendGoodsBg2`, `media.sendGoodsBg3` and `media.movingAlong` use factual fallback alt text written without inspecting the supplied photo contents. The owner must confirm each description and the native reviewers must check the Hausa and Arabic wording.
- Phase 1 Send Goods and Operators photos: `media.howADeliveryWorks`, `media.operatorBg1`, `media.operatorBg2` and `media.operatorBg3` use factual fallback alt text written without inspecting the supplied photo contents. The owner must confirm each description and the native reviewers must check the Hausa and Arabic wording.
- Phase 1 Businesses photos: `media.businessesBg1`, `media.businessesBg2` and `media.corporateTransport` use factual fallback alt text written without inspecting the supplied photo contents. The owner must confirm each description and the native reviewers must check the Hausa and Arabic wording.
- Stage 3B dispatch journey: `pages.sendGoods.process.steps.*.checkpoint` and `pages.sendGoods.process.summary.*` are planned checkpoint labels. Native reviewers must confirm that no wording implies live tracking, a live receipt or a confirmed payment rule.
- Stage 3A Arabic layout: route timelines, comparison bars and status lists must mirror in RTL. Logical properties and the `rtl-flip` helper are used, but a native reviewer must check the rendered result.

## Every key (529 keys)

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
| `media.homeEmptySeats` | Rows of empty passenger seats inside a vehicle. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeOperators` | Placeholder for the operators image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeBusinesses` | Placeholder for the businesses image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeSafety` | Placeholder for the safety image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.goodsHero` | A dark navy panel with a curved route line, used where a parcel photograph will go. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.operatorsHero` | A dark navy panel with a curved route line, used where an operator photograph will go. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.businessesHero` | A dark navy panel with a curved route line, used where a business photograph will go. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.safetyHero` | Placeholder for the safety page image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.aboutHero` | Placeholder for the about page image | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.ogDefault` | Pryvo Logistics share card | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeAppOperator` | Placeholder for the operator app photography slot | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.homeWholeJourney` | A phone held in a hand during a journey. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.travelPageBg1` | Intercity passenger bus driving along a Nigerian highway. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.travelPageBg2` | Passengers boarding a commercial shuttle van at a busy terminal. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.travelPageBg3` | City commuters walking near transit vehicles in Lagos. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.travelConfidence` | Smiling driver standing beside a clean commercial passenger vehicle. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.cheaperSeats` | Passengers seated comfortably inside a shared interstate bus. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.sendGoodsBg1` | Commercial parcels and cargo being prepared for road transport in Nigeria. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.sendGoodsBg2` | Goods being loaded for delivery along a Nigerian road corridor. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.sendGoodsBg3` | Parcel delivery work at a Nigerian transport stop. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.movingAlong` | Goods moving along an existing road route in Nigeria. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.sendGoodsFlow` | Route frame for the planned dispatch checkpoint preview. | Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type. |
| `media.howADeliveryWorks` | Parcels prepared for delivery along a road route in Nigeria. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.operatorBg1` | Transport operators and vehicles at a Nigerian road location. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.operatorBg2` | A transport vehicle used by operators in Nigeria. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.operatorBg3` | Transport operators with vehicles on a Nigerian route. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.businessesBg1` | A corporate staff shuttle on a road in Nigeria. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.businessesBg2` | Business transport vehicles on a Nigerian route. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
| `media.corporateTransport` | Corporate transport and business supply operations in Nigeria. | Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch. |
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
| `home.app.viewToggleLabel` | Choose a preview | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.sampleLabel` | Sample preview | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.sampleCorridor` | Lagos to Ibadan | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.verifiedOperator` | Verified Operator | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.tripStepsLabel` | Trip check-in | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.customerQuickLabel` | Choose what you are moving | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.quickPeople` | People | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.quickGoods` | Goods | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.quickServices` | Services | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.routeHint` | Route details stay on screen | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.operatorVerifiedPartner` | Verified Partner | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.capacitySeats` | Empty seats | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.capacityCargo` | Spare cargo | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.capacityNote` | Capacity preview, no live availability | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.stepsTitle` | How the app is being designed | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.mediaSlotNote` | Photo slot. Licensed photography to be added. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.steps.offline.title` | Trip details stay with you | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.steps.offline.body` | Read saved trip details when the network drops. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.steps.share.title` | Share the journey | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.steps.share.body` | Send your route to someone you trust. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.steps.lowData.title` | Built for low data | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.app.steps.lowData.body` | Clear screens and small downloads for slow networks. | Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos. |
| `home.faq.title` | Questions people ask before launch. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.lead` | Straight answers about where Pryvo is today. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.launch.question` | When will Pryvo launch? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.launch.answer` | We have not set a public launch date. Join the waitlist and we will tell you when booking opens. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.where.question` | Where will Pryvo launch first? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.where.answer` | The first city and corridor have not been confirmed. We will publish them when the decision is final. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.cost.question` | How much will a trip or delivery cost? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.cost.answer` | Fares, fees and commission are not final. You will see the price before you confirm anything. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.payments.question` | How will payments work? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.payments.answer` | Payments are being planned. We will explain the available methods, receipts and refund rules before launch. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.verification.question` | How are operators verified? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.verification.answer` | We plan to check identity, documents and vehicle details before approval. The final steps still need owner confirmation. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.tracking.question` | Can I track a trip or parcel? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.tracking.answer` | Trip and parcel tracking is planned. Sharing a journey with someone you trust is also planned. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.business.question` | Can my business get invoices? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.business.answer` | Invoicing and dedicated account management are planned for business accounts. The details are not final. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.join.question` | How do I join as an operator? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.join.answer` | Use the operator pre-registration page to register interest. Commission, payout timing and founding partner benefits still need owner confirmation. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.what.question` | What is Pryvo? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.what.answer` | Pryvo is being built as a trusted digital bridge between people who need to move something and the verified operators who can move it. We are not a transport company. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.live.question` | Is Pryvo live yet? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.live.answer` | No. Pryvo is preparing to launch. Booking, tracking and payments are not live. Join the waitlist for updates. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.languages.question` | Which languages are supported? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.languages.answer` | The website is being built in English, Hausa and Arabic. Arabic pages use a right to left layout. Hausa and Arabic copy is still in draft review. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.fee.question` | Is there a fee for operators? | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.items.fee.answer` | The joining fee and commission model are not confirmed. The owner must decide them before launch. Pre-register and we will share the final terms. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.categoryLabel` | Filter questions | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.categories.all` | All | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.categories.general` | General and launch | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.categories.travellers` | Travellers and goods | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.categories.operators` | Operators and businesses | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.trust.title` | Clear answers before you commit | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.trust.body` | Pryvo is preparing to launch. These answers explain what is planned, what is not live and what still needs a decision. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.trust.safety` | Read safety and trust | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.trust.contact` | Contact the team | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
| `home.faq.trust.routeNote` | No booking, payment or tracking is live yet. | Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval. |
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
| `footer.sections.app` | The app | Footer wording. Check legal and contact accuracy. |
| `footer.sections.faq` | Questions | Footer wording. Check legal and contact accuracy. |
| `footer.sections.cta` | Get started | Footer wording. Check legal and contact accuracy. |
| `pages.travel.title` | Every journey, one place. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.lead` | Daily commutes, inter state travel, group trips and corporate transport will be planned in one place. Pryvo is not live yet. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.hero.primaryCta` | Join the waitlist | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.hero.secondaryCta` | See how it works | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.title` | Journey types | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.lead` | One place for the trips people make most. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.types.commute.title` | Daily commute | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.types.commute.body` | Plan a regular trip to work or school. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.types.interstate.title` | Inter state travel | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.types.interstate.body` | Compare options for a journey between states. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.types.group.title` | Group travel | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.types.group.body` | Arrange seats for a family or a group. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.types.corporate.title` | Corporate transport | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.types.corporate.body` | Organise repeat travel for a team. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.journeys.note` | These journey types are planned for launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.compare.title` | Compare before you book | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.compare.lead` | A simple skeleton of the comparison we plan to show. No prices are available before launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.compare.rows.shared` | Shared ride | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.compare.rows.bus` | Bus | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.compare.rows.taxi` | Taxi | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.compare.rows.shuttle` | Corporate shuttle | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.compare.caption` | Prices will appear at launch. This preview uses no numbers. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.confidence.title` | Travel with confidence | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.confidence.lead` | Planned commitments for every journey. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.confidence.items.driver` | Verified drivers | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.confidence.items.tracking` | Live tracking | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.confidence.items.emergency` | Emergency button | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.confidence.items.sharing` | Trip sharing | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.confidence.link` | Read more about safety | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.pay.title` | Pay your way | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.pay.lead` | Payment options will be explained before launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.pay.wallet` | Wallet and rewards | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.pay.walletBody` | A wallet and rewards are planned for later. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.pay.note` | No wallet or rewards are live today. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.seats.title` | Cheaper seats on trips already happening | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.seats.lead` | Empty seats can help travellers pay less and operators earn more. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.seats.body` | See how spare seats on planned journeys could work. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.travel.seats.link` | Explore empty seats | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.title` | Send anything. Track every step. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.lead` | Parcels, business stock, furniture and bulk cargo will have one place to be arranged and followed. Pryvo is not live yet. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.hero.primaryCta` | Join the waitlist | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.hero.secondaryCta` | Ship in bulk | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.title` | What you can send | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.lead` | Different sizes, different routes, one clear way to ask. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.items.parcels.title` | Parcels | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.items.parcels.body` | Small packages and documents. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.items.inventory.title` | Business inventory | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.items.inventory.body` | Stock for shops and online sellers. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.items.furniture.title` | Furniture | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.items.furniture.body` | Larger household and office items. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.items.bulk.title` | Bulk cargo | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.items.bulk.body` | Goods that need a truck or a larger vehicle. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.what.note` | The accepted item list is still being confirmed. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.title` | How a delivery works | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.lead` | Five planned steps from request to payment. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.request.title` | Request | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.request.body` | Describe what you want to send and where it needs to go. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.request.checkpoint` | Request details and route are recorded. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.match.title` | Match | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.match.body` | See operators with space along the route. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.match.checkpoint` | Operators with space on the route are shown. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.pickup.title` | Pickup | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.pickup.body` | Hand over the item at the agreed place. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.pickup.checkpoint` | Pickup point and handover details are confirmed. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.track.title` | Track | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.track.body` | Follow the delivery as it moves. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.delivered.title` | Delivered and paid | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.delivered.body` | Confirm delivery and settle payment. Timing rules are not final. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.steps.delivered.checkpoint` | Delivery confirmation closes the job record. Payment rules need owner approval. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.process.summary.title` | Dispatch checkpoint summary | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.lead` | Planned checkpoints show the record a parcel will have from pickup to receipt. | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.status` | Planned | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.states.pickupConfirmed` | Pickup confirmed | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.states.inTransit` | In transit on corridor | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.states.handoffVerified` | Recipient handoff verified | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.states.receiptLogged` | Digital receipt logged | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.receiptBody` | A delivery record is planned after handoff. No receipt is issued before launch. | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.note` | No parcel, tracking code or price is shown. Every checkpoint is planned until the service launches. | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.process.summary.mediaNote` | Licensed dispatch photography slot. The brand frame is shown until an owner approved image is supplied. | Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims. |
| `pages.sendGoods.routes.title` | Moving along routes already running | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.routes.lead` | Spare space is already on the road. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.routes.body` | Trucks and riders with free capacity can be matched with parcels moving the same way. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.routes.link` | See how operators earn | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.sellers.title` | For online sellers and small businesses | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.sellers.lead` | Planned support for people who send goods often. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.sellers.items.orders` | Send customer orders | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.sellers.items.stock` | Move stock between locations | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.sellers.items.records` | Keep delivery records together | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.sellers.note` | These tools are planned and are not live. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.bulk.title` | Bulk cargo bidding | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.bulk.lead` | A planned way to ask for larger loads. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.bulk.body` | Describe the load and review offers from operators. Pricing and rules need owner confirmation. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.sendGoods.bulk.badge` | Planned | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.title` | Earn more from every trip. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.lead` | Pryvo is being built to help verified operators fill empty seats, carry goods and find business work on routes they already run. Pre-register to join the first group. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.hero.primaryCta` | Pre-register as an operator | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.hero.secondaryCta` | How verification works | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.title` | Who can join | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.lead` | We plan to work with the people and companies that already move Nigeria every day. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.types.busOperators` | Bus operators | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.types.shuttleVans` | Shuttle and van companies | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.types.keke` | Keke riders and associations | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.types.taxi` | Taxi drivers and unions | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.types.dispatch` | Dispatch riders | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.types.truckOwners` | Truck owners | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.types.smallLogistics` | Small logistics businesses | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.who.note` | This is the planned list. The final operator categories will be confirmed before launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.title` | How you earn | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.lead` | Three ways to make more from a journey you already plan to make. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.ways.seats.title` | Fill empty seats | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.ways.seats.body` | Offer open seats on trips you already make. Travellers can see them before booking. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.ways.cargo.title` | Carry parcels and cargo | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.ways.cargo.body` | Use spare cargo space along your route for parcels and goods. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.ways.business.title` | Get business and corporate jobs | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.ways.business.body` | Receive work from teams that need regular transport and logistics. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.earn.plannedNote` | These earning options are planned. They are not live yet. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.title` | Founding Partner Programme | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.lead` | We are considering a founding group to help shape the first routes. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.benefits.commission.title` | Reduced commission | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.benefits.commission.body` | A lower platform fee is being considered for founding partners. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.benefits.early.title` | Early access to features | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.benefits.early.body` | Try new operator tools before they reach everyone else. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.benefits.promotion.title` | Free promotion in the app | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.benefits.promotion.body` | Highlight your routes to future customers at no cost. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.benefits.badge.title` | Verified Partner badge | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.benefits.badge.body` | Show a clear verification mark on your profile. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.firstHundred` | We are considering a place for the first 100 operators who register. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.partners.plannedNote` | Every benefit and the first 100 places need owner confirmation before they are promised. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.title` | How joining works | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.lead` | Nine steps are planned. We will confirm the final requirements list before launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.profile.title` | Personal profile | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.profile.body` | Tell us who you are and how to reach you. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.driver.title` | Driver verification | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.driver.body` | Licence, identity, selfie with liveness check and a background check. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.vehicle.title` | Vehicle details | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.vehicle.body` | Add the vehicle you plan to use and the routes you run. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.documents.title` | Vehicle documents | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.documents.body` | Registration, vehicle licence, roadworthiness, insurance, hackney permit and other applicable permits. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.inspection.title` | Vehicle inspection | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.inspection.body` | Check that the vehicle is safe and suitable for the work. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.payment.title` | Payment details | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.payment.body` | Add the details needed to pay operators. Timing is not yet confirmed. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.safety.title` | Safety training and emergency contact | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.safety.body` | Complete short training and add a person to contact in an emergency. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.agreement.title` | Agreement and consent | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.agreement.body` | Read and accept the terms. Legal review is still pending. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.review.title` | Final admin review | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.steps.review.body` | Our team reviews everything before approval. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.ready.title` | What to have ready | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.ready.items.identity` | A valid identity document | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.ready.items.licence` | A valid driver licence | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.ready.items.vehicleDocs` | Your vehicle registration and permits | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.ready.items.phone` | A phone that can take a clear selfie | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.ready.items.bank` | Your payment details | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.finalNote` | The final requirements list is confirmed before launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.title` | Status words you will see | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.lead` | Each status will have an icon and a text label, never colour alone. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.verified.title` | Verified | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.verified.body` | All required checks are complete and approved. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.pending.title` | Pending | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.pending.body` | A check is still being reviewed. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.expiring.title` | Expiring | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.expiring.body` | A document will expire soon and needs renewal. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.expired.title` | Expired | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.expired.body` | A document is no longer valid. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.rejected.title` | Rejected | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.rejected.body` | A check did not pass and needs attention. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.join.statuses.note` | A driver with an expired or unverified licence cannot go online. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.title` | Your operator dashboard | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.lead` | A planned place to keep the daily work together. The preview below shows layout only, with no numbers or real data. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.labels.earnings` | Earnings tracking | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.labels.routes` | Route performance | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.labels.bookings` | Booking history | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.labels.reviews` | Passenger reviews | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.labels.fuel` | Fuel expense records | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.previewLabel` | Decorative operator dashboard preview | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.dashboard.plannedNote` | The dashboard is planned. No figures are shown in this preview. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.title` | Operator questions | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.lead` | Plain answers for drivers and operators before launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.free.question` | Is it free to join? | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.free.answer` | We have not confirmed a joining fee. The owner must decide the fee model before launch. Pre-register and we will share the final terms. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.paid.question` | How do I get paid? | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.paid.answer` | Payout timing and methods are still being decided. We will publish them before anyone goes online. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.documents.question` | What documents do I need? | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.documents.answer` | The planned list includes identity, driver licence, vehicle registration, vehicle licence, roadworthiness, insurance and applicable permits. The final list is confirmed before launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.duration.question` | How long does verification take? | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.duration.answer` | We cannot promise a time yet. We will explain the steps and expected timing before launch. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.list.question` | Can I list seats and cargo space? | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.operators.faq.items.list.answer` | Yes, that is planned. You will be able to offer seats and spare cargo space on routes you already run when the platform opens. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.title` | Move your business with confidence. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.lead` | Pryvo for Business is planned to bring staff transport, goods movement and records into one account. Talk to us about what your team needs. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.hero.primaryCta` | Talk to us | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.hero.secondaryCta` | How it works | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.title` | Who it is for | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.lead` | We plan to support teams across these sectors. No client claims are made here. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.items.schools` | Schools | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.items.banks` | Banks | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.items.factories` | Factories | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.items.hotels` | Hotels | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.items.oilGas` | Oil and gas companies | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.items.onlineSellers` | Online sellers | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.sectors.items.smallBusinesses` | Small businesses | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.transport.title` | Corporate transport and recurring routes | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.transport.lead` | Plan repeat journeys instead of arranging each one again. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.transport.items.staff` | Staff travel | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.transport.items.shuttle` | Recurring shuttle routes | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.transport.items.events` | Business trips and events | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.transport.note` | These services are planned. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.logistics.title` | Logistics support | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.logistics.lead` | Move goods and documents alongside people. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.logistics.items.parcels` | Parcel delivery | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.logistics.items.stock` | Stock movement | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.logistics.items.cargo` | Bulk cargo | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.account.title` | One account for your team | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.account.lead` | Planned tools to make business travel easier to manage. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.account.items.budget` | Preloaded logistics budgets | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.account.items.invoicing` | Invoicing | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.account.items.management` | Account management | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.account.note` | Invoicing, budgets and account management are planned and need owner confirmation. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.records.title` | Trust and records | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.records.lead` | Planned records for every move. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.records.items.receipts` | Digital receipts | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.records.items.trips` | Trip records | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
| `pages.businesses.records.note` | Record formats and retention need owner and legal review. | Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims. |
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
