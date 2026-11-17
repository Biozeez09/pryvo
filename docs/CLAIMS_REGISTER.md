# Claims register

This register lists every public claim in the hero, home sections and film. It is generated from `messages/en.json` by `npm run docs:claims-register`.

`npm run check:claims` and `src/lib/home-claims.test.ts` fail when a home claim is missing. When copy changes, update the message catalogue, regenerate this file and review the status.

## Status meanings

- Published: visible on the pre-launch site today, including interface labels and pre-launch facts.
- Planned: a product commitment that is not live yet.
- Needs owner decision: a fee, commission, payout, verification step, launch location, invoice feature or founding partner benefit that the owner has not confirmed.
- Draft translation: the English source is registered, but the Hausa or Arabic copy still needs native review.

## Stage 2B owner decisions

- Launch city, corridor and sequence.
- Fare, fee, commission and payout model.
- Verification evidence and approval steps.
- Refund, cancellation and dispute rules.
- Founding Partner Programme benefits and duration.
- Business invoicing and account management scope.
- Hero and advert media licence, source URL, contributor and model release.
- Legal review of privacy, terms and marketplace obligations.

## Summary

- Published: 37
- Planned: 124
- Needs owner decision: 23
- Draft translation: 3

Generated on 2026-11-16.

| Key | English copy | Status | Note |
| --- | --- | --- | --- |
| `hero.title` | <accent>Move</accent> anything, anywhere in <accent>Nigeria</accent>. | Planned | Describes a product feature that is not live yet. |
| `hero.description` | Book a seat, send a parcel or hire a truck. Compare options, pay safely and track every journey. | Planned | Describes a product feature that is not live yet. |
| `hero.primaryCta` | Book or send | Planned | Describes a product feature that is not live yet. |
| `hero.secondaryCta` | Earn with Pryvo | Planned | Describes a product feature that is not live yet. |
| `home.about.title` | The trusted bridge for every move. | Planned | Describes a product feature that is not live yet. |
| `home.about.lead` | Pryvo connects people and businesses with verified operators, so moving something is simple, clear and safe. | Planned | Describes a product feature that is not live yet. |
| `home.about.everyMove.title` | One place for everything that moves | Planned | Describes a product feature that is not live yet. |
| `home.about.everyMove.body` | People, parcels, business stock and cargo. Start in one place and compare your options. | Planned | Describes a product feature that is not live yet. |
| `home.about.clearPrices.title` | Clear prices to compare | Needs owner decision | Owner must confirm before launch. |
| `home.about.clearPrices.body` | See what each option costs before you choose. No surprises at the end. | Needs owner decision | Owner must confirm before launch. |
| `home.about.verified.title` | Verified operators and tracked trips | Planned | Describes a product feature that is not live yet. |
| `home.about.verified.body` | We check operators before they join. You can follow the trip and share it with someone you trust. | Planned | Describes a product feature that is not live yet. |
| `home.about.missionLabel` | Our mission | Planned | Describes a product feature that is not live yet. |
| `home.about.mission` | We are not a transport company. We are the trusted bridge that gets Nigeria moving. | Planned | Describes a product feature that is not live yet. |
| `home.process.title` | Built so you can trust every trip. | Planned | Describes a product feature that is not live yet. |
| `home.process.lead` | Four clear steps, from the first check to the final payment. | Planned | Describes a product feature that is not live yet. |
| `home.process.link` | Read how we protect every trip | Planned | Describes a product feature that is not live yet. |
| `home.process.steps.verify.title` | Verify | Needs owner decision | Verification evidence and steps need owner approval. |
| `home.process.steps.verify.body` | We check identity, documents and vehicles before an operator joins. | Needs owner decision | Verification evidence and steps need owner approval. |
| `home.process.steps.match.title` | Match | Planned | Describes a product feature that is not live yet. |
| `home.process.steps.match.body` | You see suitable options, prices and times, then choose what works for you. | Planned | Describes a product feature that is not live yet. |
| `home.process.steps.track.title` | Track | Planned | Describes a product feature that is not live yet. |
| `home.process.steps.track.body` | Follow the trip as it happens and share the journey with someone you trust. | Planned | Describes a product feature that is not live yet. |
| `home.process.steps.settle.title` | Settle | Planned | Describes a product feature that is not live yet. |
| `home.process.steps.settle.body` | Payment and receipts stay in one place, so both sides know where they stand. | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.reliable.title` | Reliable | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.reliable.one` | Operators confirm before a trip starts. | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.reliable.two` | You get clear pickup and arrival details. | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.reliable.three` | Support is there when plans change. | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.confident.title` | Confident | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.confident.one` | Prices are shown before you pay. | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.confident.two` | Trip details are easy to find. | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.confident.three` | Receipts are saved for you. | Planned | Describes a product feature that is not live yet. |
| `home.process.pillars.trustworthy.title` | Trustworthy | Needs owner decision | Owner must confirm before launch. |
| `home.process.pillars.trustworthy.one` | Verification happens before approval. | Needs owner decision | Owner must confirm before launch. |
| `home.process.pillars.trustworthy.two` | Trips can be shared with family. | Needs owner decision | Owner must confirm before launch. |
| `home.process.pillars.trustworthy.three` | Problems can be reported in the app. | Needs owner decision | Owner must confirm before launch. |
| `home.offer.title` | One platform. More ways to move. | Planned | Describes a product feature that is not live yet. |
| `home.offer.lead` | Choose what fits today. More options are being built. | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.people.title` | People | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.people.body` | Book a seat for daily travel or a journey across states. | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.people.cta` | Explore travel | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.goods.title` | Goods | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.goods.body` | Send a parcel, business stock or something larger. | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.goods.cta` | Send goods | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.services.title` | Services | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.services.body` | Find help with deliveries, errands and business logistics. | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.services.cta` | See services | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.emptySeats.title` | Empty seats and spare cargo space | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.emptySeats.body` | Operators earn more from trips they already make. | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.emptySeats.cta` | Become a partner | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.corporate.title` | Corporate contracts | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.corporate.body` | Set up regular transport and logistics for your team. | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.corporate.cta` | Talk to us | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.wallet.title` | Wallet and rewards | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.wallet.body` | Save, pay and track rewards in one place. | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.wallet.cta` | Get updates | Planned | Describes a product feature that is not live yet. |
| `home.offer.tiles.wallet.comingSoon` | Coming soon | Planned | Describes a product feature that is not live yet. |
| `home.offer.roadmap.title` | Where we are going | Planned | Describes a product feature that is not live yet. |
| `home.offer.roadmap.lead` | Three clear stops. No dates until each one is ready. | Planned | Describes a product feature that is not live yet. |
| `home.offer.roadmap.now.title` | Now | Planned | Describes a product feature that is not live yet. |
| `home.offer.roadmap.now.body` | Build the core booking, tracking and payment experience. | Planned | Describes a product feature that is not live yet. |
| `home.offer.roadmap.next.title` | Next | Planned | Describes a product feature that is not live yet. |
| `home.offer.roadmap.next.body` | Add more routes, more operators and business tools. | Planned | Describes a product feature that is not live yet. |
| `home.offer.roadmap.then.title` | Then | Planned | Describes a product feature that is not live yet. |
| `home.offer.roadmap.then.body` | Grow across Nigeria with rewards and new services. | Planned | Describes a product feature that is not live yet. |
| `home.offer.waitlistCta` | Join the waitlist | Planned | Describes a product feature that is not live yet. |
| `home.offer.partnerCta` | Become a founding partner | Planned | Describes a product feature that is not live yet. |
| `home.seats.title` | Every empty seat can carry someone. | Planned | Describes a product feature that is not live yet. |
| `home.seats.lead` | Travellers get a clear way to book. Operators get more from trips they already make. | Planned | Describes a product feature that is not live yet. |
| `home.seats.travellersTitle` | For travellers | Planned | Describes a product feature that is not live yet. |
| `home.seats.travellers.one` | Compare open seats and times before you choose. | Planned | Describes a product feature that is not live yet. |
| `home.seats.travellers.two` | See the price before you pay. | Planned | Describes a product feature that is not live yet. |
| `home.seats.travellers.three` | Follow your trip and share it with someone you trust. | Planned | Describes a product feature that is not live yet. |
| `home.seats.operatorsTitle` | For operators | Planned | Describes a product feature that is not live yet. |
| `home.seats.operators.one` | List seats and cargo space that would otherwise stay empty. | Planned | Describes a product feature that is not live yet. |
| `home.seats.operators.two` | Confirm each booking before the trip starts. | Planned | Describes a product feature that is not live yet. |
| `home.seats.operators.three` | Keep trip and payment details in one place. | Planned | Describes a product feature that is not live yet. |
| `home.seats.primaryCta` | Become a founding partner | Planned | Describes a product feature that is not live yet. |
| `home.seats.secondaryCta` | Join the waitlist | Planned | Describes a product feature that is not live yet. |
| `home.seats.seatLegendAvailable` | Open seat | Planned | Describes a product feature that is not live yet. |
| `home.seats.seatLegendTaken` | Reserved seat | Planned | Describes a product feature that is not live yet. |
| `home.seats.routeStart` | Start | Planned | Describes a product feature that is not live yet. |
| `home.seats.routeEnd` | Destination | Planned | Describes a product feature that is not live yet. |
| `home.seats.previewLabel` | Decorative seat map preview | Planned | Describes a product feature that is not live yet. |
| `home.operators.title` | Built around the work operators already do. | Planned | Describes a product feature that is not live yet. |
| `home.operators.lead` | Pryvo is planned as a marketplace for verified operators, not another transport company. | Planned | Describes a product feature that is not live yet. |
| `home.operators.benefits.earn.title` | More from every trip | Planned | Describes a product feature that is not live yet. |
| `home.operators.benefits.earn.body` | Fill seats and spare cargo space that you already have. | Planned | Describes a product feature that is not live yet. |
| `home.operators.benefits.control.title` | Choose what you accept | Planned | Describes a product feature that is not live yet. |
| `home.operators.benefits.control.body` | See the booking details before you confirm. | Planned | Describes a product feature that is not live yet. |
| `home.operators.benefits.onePlace.title` | One place to manage trips | Planned | Describes a product feature that is not live yet. |
| `home.operators.benefits.onePlace.body` | Keep bookings, trip status and payment records together. | Planned | Describes a product feature that is not live yet. |
| `home.operators.stepsLabel` | From interest to a first booking | Planned | Describes a product feature that is not live yet. |
| `home.operators.steps.register.title` | Register interest | Planned | Describes a product feature that is not live yet. |
| `home.operators.steps.register.body` | Tell us about your vehicle and the routes you run. | Planned | Describes a product feature that is not live yet. |
| `home.operators.steps.verify.title` | Complete checks | Needs owner decision | Verification evidence and steps need owner approval. |
| `home.operators.steps.verify.body` | We will confirm identity, documents and vehicle details before approval. | Needs owner decision | Verification evidence and steps need owner approval. |
| `home.operators.steps.start.title` | Start taking bookings | Planned | Describes a product feature that is not live yet. |
| `home.operators.steps.start.body` | Accept work that fits your route when the platform opens. | Planned | Describes a product feature that is not live yet. |
| `home.operators.dashboardLabel` | Decorative operator dashboard preview | Planned | Describes a product feature that is not live yet. |
| `home.operators.dashboard.earnings` | Earnings | Planned | Describes a product feature that is not live yet. |
| `home.operators.dashboard.bookings` | Bookings | Planned | Describes a product feature that is not live yet. |
| `home.operators.dashboard.reviews` | Ratings | Planned | Describes a product feature that is not live yet. |
| `home.operators.typesTitle` | Operator types we plan to support | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.drivers` | Bus, car and shuttle drivers | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.couriers` | Parcel and dispatch riders | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.haulage` | Truck and haulage owners | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.fleet` | Small fleet operators | Planned | Describes a product feature that is not live yet. |
| `home.operators.planned` | Commission, payout timing and founding partner benefits still need owner confirmation. | Needs owner decision | Commission, payout timing and founding partner benefits need owner approval. |
| `home.operators.primaryCta` | Pre-register as an operator | Planned | Describes a product feature that is not live yet. |
| `home.operators.secondaryCta` | See how safety works | Planned | Describes a product feature that is not live yet. |
| `home.business.title` | Moving your business should not be a side job. | Planned | Describes a product feature that is not live yet. |
| `home.business.lead` | Pryvo for Business is planned to give teams one place to arrange transport and logistics. | Planned | Describes a product feature that is not live yet. |
| `home.business.checklistLabel` | Business checklist | Planned | Describes a product feature that is not live yet. |
| `home.business.checklist.one` | Arrange staff travel and business trips. | Planned | Describes a product feature that is not live yet. |
| `home.business.checklist.two` | Send stock, parcels and larger cargo. | Planned | Describes a product feature that is not live yet. |
| `home.business.checklist.three` | Keep every booking in one account. | Planned | Describes a product feature that is not live yet. |
| `home.business.checklist.four` | Use clear prices before you confirm. | Planned | Describes a product feature that is not live yet. |
| `home.business.planned` | Invoicing and dedicated account management are planned, with details still to be confirmed. | Planned | Describes a product feature that is not live yet. |
| `home.business.primaryCta` | Talk to us | Planned | Describes a product feature that is not live yet. |
| `home.business.secondaryCta` | See how it works | Planned | Describes a product feature that is not live yet. |
| `home.languages.title` | Built for the languages people actually use. | Published | Visible on the pre-launch site today. |
| `home.languages.lead` | Pryvo is being designed in English, Hausa and Arabic from the start, not added later. | Published | Visible on the pre-launch site today. |
| `home.languages.samplesTitle` | Example home page headlines | Published | Visible on the pre-launch site today. |
| `home.languages.samples.en` | Move anything, anywhere in Nigeria. | Draft translation | Native review is required before launch. |
| `home.languages.samples.ha` | Aika ko ɗaukar komai, a ko'ina a Najeriya. | Draft translation | Native review is required before launch. |
| `home.languages.samples.ar` | انقل أي شيء إلى أي مكان في نيجيريا. | Draft translation | Native review is required before launch. |
| `home.languages.open` | Open this language | Published | Visible on the pre-launch site today. |
| `home.languages.directionLtr` | Left to right | Published | Visible on the pre-launch site today. |
| `home.languages.directionRtl` | Right to left | Published | Visible on the pre-launch site today. |
| `home.languages.commitments.plain.title` | Plain language first | Published | Visible on the pre-launch site today. |
| `home.languages.commitments.plain.body` | Short sentences and clear actions, even on a small screen. | Published | Visible on the pre-launch site today. |
| `home.languages.commitments.direction.title` | Right to left is a first class layout | Published | Visible on the pre-launch site today. |
| `home.languages.commitments.direction.body` | Arabic pages mirror the layout, not just the words. | Published | Visible on the pre-launch site today. |
| `home.languages.commitments.access.title` | Keyboard and screen reader support | Published | Visible on the pre-launch site today. |
| `home.languages.commitments.access.body` | Every control works without a mouse. | Published | Visible on the pre-launch site today. |
| `home.languages.reviewNote` | Hausa and Arabic copy is in draft until native speakers review it. | Published | Visible on the pre-launch site today. |
| `home.app.title` | The whole journey, in your hand. | Planned | Describes a product feature that is not live yet. |
| `home.app.lead` | A customer app and an operator app are planned. Both are being designed for low end phones and slow networks. | Planned | Describes a product feature that is not live yet. |
| `home.app.customerTitle` | For customers | Planned | Describes a product feature that is not live yet. |
| `home.app.customerBody` | Book, pay and follow a trip or parcel from one place. | Planned | Describes a product feature that is not live yet. |
| `home.app.operatorTitle` | For operators | Planned | Describes a product feature that is not live yet. |
| `home.app.operatorBody` | See bookings, confirm trips and keep records in one place. | Planned | Describes a product feature that is not live yet. |
| `home.app.customerPreview` | Decorative customer app phone outline | Planned | Describes a product feature that is not live yet. |
| `home.app.operatorPreview` | Decorative operator app phone outline | Planned | Describes a product feature that is not live yet. |
| `home.app.status` | The app is not available yet. No download links until it is ready. | Planned | Describes a product feature that is not live yet. |
| `home.app.primaryCta` | Join the waitlist | Planned | Describes a product feature that is not live yet. |
| `home.app.accentCta` | Pre-register as an operator | Planned | Describes a product feature that is not live yet. |
| `home.faq.title` | Questions people ask before launch. | Published | Visible on the pre-launch site today. |
| `home.faq.lead` | Straight answers about where Pryvo is today. | Published | Visible on the pre-launch site today. |
| `home.faq.items.launch.question` | When will Pryvo launch? | Published | Visible on the pre-launch site today. |
| `home.faq.items.launch.answer` | We have not set a public launch date. Join the waitlist and we will tell you when booking opens. | Published | Visible on the pre-launch site today. |
| `home.faq.items.where.question` | Where will Pryvo operate first? | Needs owner decision | First city and corridor are not confirmed. |
| `home.faq.items.where.answer` | The first city and corridor have not been confirmed. We will publish them when the decision is final. | Needs owner decision | First city and corridor are not confirmed. |
| `home.faq.items.cost.question` | How much will a trip or delivery cost? | Needs owner decision | Fares, fees and commission are not final. |
| `home.faq.items.cost.answer` | Fares, fees and commission are not final. You will see the price before you confirm anything. | Needs owner decision | Fares, fees and commission are not final. |
| `home.faq.items.payments.question` | How will payments work? | Needs owner decision | Payment methods, receipts and refunds are not final. |
| `home.faq.items.payments.answer` | Payments are being planned. We will explain the available methods, receipts and refund rules before launch. | Needs owner decision | Payment methods, receipts and refunds are not final. |
| `home.faq.items.verification.question` | How are operators checked? | Needs owner decision | Verification evidence and steps need owner approval. |
| `home.faq.items.verification.answer` | We plan to check identity, documents and vehicle details before approval. The final steps still need owner confirmation. | Needs owner decision | Verification evidence and steps need owner approval. |
| `home.faq.items.tracking.question` | Can I track a trip or parcel? | Planned | Describes a product feature that is not live yet. |
| `home.faq.items.tracking.answer` | Trip and parcel tracking is planned. Sharing a journey with someone you trust is also planned. | Planned | Describes a product feature that is not live yet. |
| `home.faq.items.business.question` | Can my business get invoices? | Needs owner decision | Invoicing and account management scope need owner approval. |
| `home.faq.items.business.answer` | Invoicing and dedicated account management are planned for business accounts. The details are not final. | Needs owner decision | Invoicing and account management scope need owner approval. |
| `home.faq.items.join.question` | How do I join as an operator? | Needs owner decision | Commission, payout timing and founding partner benefits need owner approval. |
| `home.faq.items.join.answer` | Use the operator pre-registration page to register interest. Commission, payout timing and founding partner benefits still need owner confirmation. | Needs owner decision | Commission, payout timing and founding partner benefits need owner approval. |
| `home.cta.title` | Be ready for the first route. | Published | Visible on the pre-launch site today. |
| `home.cta.lead` | Join the waitlist for launch updates, or pre-register as a founding operator. | Published | Visible on the pre-launch site today. |
| `home.cta.primaryCta` | Join the waitlist | Published | Visible on the pre-launch site today. |
| `home.cta.secondaryCta` | Become a founding partner | Published | Visible on the pre-launch site today. |
| `home.cta.note` | Pryvo is preparing to launch. No booking or payment is live yet. | Published | Visible on the pre-launch site today. |
| `film.title` | See Pryvo in motion. | Published | Visible on the pre-launch site today. |
| `film.lead` | A short look at how moving with Pryvo will feel. | Published | Visible on the pre-launch site today. |
| `film.transcriptTitle` | Video description | Published | Visible on the pre-launch site today. |
| `film.transcript` | Pryvo connects people who need to move something with verified operators. This short film shows the journey from booking to arrival. The final film will include captions in English, Hausa and Arabic. | Published | Visible on the pre-launch site today. |
| `film.play` | Play video | Published | Visible on the pre-launch site today. |
| `film.pause` | Pause video | Published | Visible on the pre-launch site today. |
| `film.mute` | Mute video | Published | Visible on the pre-launch site today. |
| `film.unmute` | Unmute video | Published | Visible on the pre-launch site today. |
| `film.fullscreen` | Enter fullscreen | Published | Visible on the pre-launch site today. |
| `film.exitFullscreen` | Exit fullscreen | Published | Visible on the pre-launch site today. |
| `film.progress` | Video progress | Published | Visible on the pre-launch site today. |
| `film.captions` | Captions | Published | Visible on the pre-launch site today. |
| `film.transcriptShow` | Read the transcript | Published | Visible on the pre-launch site today. |
| `film.transcriptHide` | Hide the transcript | Published | Visible on the pre-launch site today. |
| `film.error` | The video could not play. Please try again. | Published | Visible on the pre-launch site today. |
