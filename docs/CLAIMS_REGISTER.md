# Claims register

This register lists every public claim in the hero, home sections, film and the four Stage 3A core pages. It is generated from `messages/en.json` by `npm run docs:claims-register`.

`npm run check:claims` and `src/lib/home-claims.test.ts` fail when a registered claim is missing. When copy changes, update the message catalogue, regenerate this file, then run `npm run docs:owner-decisions` and `npm run docs:translation-review`.

## Status meanings

- Published: visible on the pre-launch site today, including interface labels and pre-launch facts.
- Planned: a product commitment that is not live yet.
- Needs owner decision: a fee, commission, payout, verification step, launch location, invoice feature or founding partner benefit that the owner has not confirmed.
- Draft translation: the English source is registered, but the Hausa or Arabic copy still needs native review.

## Owner decision topics

- Launch city, corridor and sequence.
- Fare, fee, commission and payout model.
- Verification evidence and approval steps.
- Refund, cancellation and dispute rules.
- Founding Partner Programme benefits and duration.
- Business invoicing and account management scope.
- Hero and advert media licence, source URL, contributor and model release.
- Legal review of privacy, terms and marketplace obligations.

The grouped worksheet with empty decision and date columns is `docs/OWNER_DECISIONS.md`.

## Summary

- Published: 58
- Planned: 312
- Needs owner decision: 72
- Draft translation: 0

Generated on 2026-11-21.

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
| `home.operators.types.busOperators` | Bus operators | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.shuttleVans` | Shuttle and van companies | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.keke` | Keke riders and associations | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.taxi` | Taxi drivers and unions | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.dispatch` | Dispatch riders | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.truckOwners` | Truck owners | Planned | Describes a product feature that is not live yet. |
| `home.operators.types.smallLogistics` | Small logistics businesses | Planned | Describes a product feature that is not live yet. |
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
| `home.app.viewToggleLabel` | Choose a preview | Planned | Describes a product feature that is not live yet. |
| `home.app.sampleLabel` | Sample preview | Planned | Describes a product feature that is not live yet. |
| `home.app.sampleCorridor` | Lagos to Ibadan | Planned | Describes a product feature that is not live yet. |
| `home.app.verifiedOperator` | Verified Operator | Planned | Describes a product feature that is not live yet. |
| `home.app.tripStepsLabel` | Trip check-in | Planned | Describes a product feature that is not live yet. |
| `home.app.customerQuickLabel` | Choose what you are moving | Planned | Describes a product feature that is not live yet. |
| `home.app.quickPeople` | People | Planned | Describes a product feature that is not live yet. |
| `home.app.quickGoods` | Goods | Planned | Describes a product feature that is not live yet. |
| `home.app.quickServices` | Services | Planned | Describes a product feature that is not live yet. |
| `home.app.routeHint` | Route details stay on screen | Planned | Describes a product feature that is not live yet. |
| `home.app.operatorVerifiedPartner` | Verified Partner | Planned | Describes a product feature that is not live yet. |
| `home.app.capacitySeats` | Empty seats | Planned | Describes a product feature that is not live yet. |
| `home.app.capacityCargo` | Spare cargo | Planned | Describes a product feature that is not live yet. |
| `home.app.capacityNote` | Capacity preview, no live availability | Planned | Describes a product feature that is not live yet. |
| `home.app.stepsTitle` | How the app is being designed | Planned | Describes a product feature that is not live yet. |
| `home.app.mediaSlotNote` | Photo slot. Licensed photography to be added. | Planned | Describes a product feature that is not live yet. |
| `home.app.steps.offline.title` | Trip details stay with you | Planned | Describes a product feature that is not live yet. |
| `home.app.steps.offline.body` | Read saved trip details when the network drops. | Planned | Describes a product feature that is not live yet. |
| `home.app.steps.share.title` | Share the journey | Planned | Describes a product feature that is not live yet. |
| `home.app.steps.share.body` | Send your route to someone you trust. | Planned | Describes a product feature that is not live yet. |
| `home.app.steps.lowData.title` | Built for low data | Planned | Describes a product feature that is not live yet. |
| `home.app.steps.lowData.body` | Clear screens and small downloads for slow networks. | Planned | Describes a product feature that is not live yet. |
| `home.faq.title` | Questions people ask before launch. | Published | Visible on the pre-launch site today. |
| `home.faq.lead` | Straight answers about where Pryvo is today. | Published | Visible on the pre-launch site today. |
| `home.faq.items.launch.question` | When will Pryvo launch? | Published | Visible on the pre-launch site today. |
| `home.faq.items.launch.answer` | We have not set a public launch date. Join the waitlist and we will tell you when booking opens. | Published | Visible on the pre-launch site today. |
| `home.faq.items.where.question` | Where will Pryvo launch first? | Needs owner decision | First city and corridor are not confirmed. |
| `home.faq.items.where.answer` | The first city and corridor have not been confirmed. We will publish them when the decision is final. | Needs owner decision | First city and corridor are not confirmed. |
| `home.faq.items.cost.question` | How much will a trip or delivery cost? | Needs owner decision | Fares, fees and commission are not final. |
| `home.faq.items.cost.answer` | Fares, fees and commission are not final. You will see the price before you confirm anything. | Needs owner decision | Fares, fees and commission are not final. |
| `home.faq.items.payments.question` | How will payments work? | Needs owner decision | Payment methods, receipts and refunds are not final. |
| `home.faq.items.payments.answer` | Payments are being planned. We will explain the available methods, receipts and refund rules before launch. | Needs owner decision | Payment methods, receipts and refunds are not final. |
| `home.faq.items.verification.question` | How are operators verified? | Needs owner decision | Verification evidence and steps need owner approval. |
| `home.faq.items.verification.answer` | We plan to check identity, documents and vehicle details before approval. The final steps still need owner confirmation. | Needs owner decision | Verification evidence and steps need owner approval. |
| `home.faq.items.tracking.question` | Can I track a trip or parcel? | Planned | Describes a product feature that is not live yet. |
| `home.faq.items.tracking.answer` | Trip and parcel tracking is planned. Sharing a journey with someone you trust is also planned. | Planned | Describes a product feature that is not live yet. |
| `home.faq.items.business.question` | Can my business get invoices? | Needs owner decision | Invoicing and account management scope need owner approval. |
| `home.faq.items.business.answer` | Invoicing and dedicated account management are planned for business accounts. The details are not final. | Needs owner decision | Invoicing and account management scope need owner approval. |
| `home.faq.items.join.question` | How do I join as an operator? | Needs owner decision | Commission, payout timing and founding partner benefits need owner approval. |
| `home.faq.items.join.answer` | Use the operator pre-registration page to register interest. Commission, payout timing and founding partner benefits still need owner confirmation. | Needs owner decision | Commission, payout timing and founding partner benefits need owner approval. |
| `home.faq.items.what.question` | What is Pryvo? | Published | Visible on the pre-launch site today. |
| `home.faq.items.what.answer` | Pryvo is being built as a trusted digital bridge between people who need to move something and the verified operators who can move it. We are not a transport company. | Published | Visible on the pre-launch site today. |
| `home.faq.items.live.question` | Is Pryvo live yet? | Published | Visible on the pre-launch site today. |
| `home.faq.items.live.answer` | No. Pryvo is preparing to launch. Booking, tracking and payments are not live. Join the waitlist for updates. | Published | Visible on the pre-launch site today. |
| `home.faq.items.languages.question` | Which languages are supported? | Published | Visible on the pre-launch site today. |
| `home.faq.items.languages.answer` | The website is being built in English, Hausa and Arabic. Arabic pages use a right to left layout. Hausa and Arabic copy is still in draft review. | Published | Visible on the pre-launch site today. |
| `home.faq.items.fee.question` | Is there a fee for operators? | Needs owner decision | Fee and commission model need owner approval. |
| `home.faq.items.fee.answer` | The joining fee and commission model are not confirmed. The owner must decide them before launch. Pre-register and we will share the final terms. | Needs owner decision | Fee and commission model need owner approval. |
| `home.faq.categoryLabel` | Filter questions | Published | Visible on the pre-launch site today. |
| `home.faq.categories.all` | All | Published | Visible on the pre-launch site today. |
| `home.faq.categories.general` | General and launch | Published | Visible on the pre-launch site today. |
| `home.faq.categories.travellers` | Travellers and goods | Published | Visible on the pre-launch site today. |
| `home.faq.categories.operators` | Operators and businesses | Published | Visible on the pre-launch site today. |
| `home.faq.trust.title` | Clear answers before you commit | Published | Visible on the pre-launch site today. |
| `home.faq.trust.body` | Pryvo is preparing to launch. These answers explain what is planned, what is not live and what still needs a decision. | Published | Visible on the pre-launch site today. |
| `home.faq.trust.safety` | Read safety and trust | Published | Visible on the pre-launch site today. |
| `home.faq.trust.contact` | Contact the team | Published | Visible on the pre-launch site today. |
| `home.faq.trust.routeNote` | No booking, payment or tracking is live yet. | Published | Visible on the pre-launch site today. |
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
| `pages.travel.title` | Every journey, one place. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.lead` | Daily commutes, inter state travel, group trips and corporate transport will be planned in one place. Pryvo is not live yet. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.hero.primaryCta` | Join the waitlist | Planned | Describes a product feature that is not live yet. |
| `pages.travel.hero.secondaryCta` | See how it works | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.title` | Journey types | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.lead` | One place for the trips people make most. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.types.commute.title` | Daily commute | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.types.commute.body` | Plan a regular trip to work or school. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.types.interstate.title` | Inter state travel | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.types.interstate.body` | Compare options for a journey between states. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.types.group.title` | Group travel | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.types.group.body` | Arrange seats for a family or a group. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.types.corporate.title` | Corporate transport | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.types.corporate.body` | Organise repeat travel for a team. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.journeys.note` | These journey types are planned for launch. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.compare.title` | Compare before you book | Planned | Describes a product feature that is not live yet. |
| `pages.travel.compare.lead` | A simple skeleton of the comparison we plan to show. No prices are available before launch. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.compare.rows.shared` | Shared ride | Planned | Describes a product feature that is not live yet. |
| `pages.travel.compare.rows.bus` | Bus | Planned | Describes a product feature that is not live yet. |
| `pages.travel.compare.rows.taxi` | Taxi | Planned | Describes a product feature that is not live yet. |
| `pages.travel.compare.rows.shuttle` | Corporate shuttle | Planned | Describes a product feature that is not live yet. |
| `pages.travel.compare.caption` | Prices will appear at launch. This preview uses no numbers. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.confidence.title` | Travel with confidence | Planned | Describes a product feature that is not live yet. |
| `pages.travel.confidence.lead` | Planned commitments for every journey. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.confidence.items.driver` | Verified drivers | Planned | Describes a product feature that is not live yet. |
| `pages.travel.confidence.items.tracking` | Live tracking | Planned | Describes a product feature that is not live yet. |
| `pages.travel.confidence.items.emergency` | Emergency button | Planned | Describes a product feature that is not live yet. |
| `pages.travel.confidence.items.sharing` | Trip sharing | Planned | Describes a product feature that is not live yet. |
| `pages.travel.confidence.link` | Read more about safety | Planned | Describes a product feature that is not live yet. |
| `pages.travel.pay.title` | Pay your way | Needs owner decision | Wallet, rewards and payment options need owner approval. |
| `pages.travel.pay.lead` | Payment options will be explained before launch. | Needs owner decision | Wallet, rewards and payment options need owner approval. |
| `pages.travel.pay.wallet` | Wallet and rewards | Needs owner decision | Wallet, rewards and payment options need owner approval. |
| `pages.travel.pay.walletBody` | A wallet and rewards are planned for later. | Needs owner decision | Wallet, rewards and payment options need owner approval. |
| `pages.travel.pay.note` | No wallet or rewards are live today. | Needs owner decision | Wallet, rewards and payment options need owner approval. |
| `pages.travel.seats.title` | Cheaper seats on trips already happening | Planned | Describes a product feature that is not live yet. |
| `pages.travel.seats.lead` | Empty seats can help travellers pay less and operators earn more. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.seats.body` | See how spare seats on planned journeys could work. | Planned | Describes a product feature that is not live yet. |
| `pages.travel.seats.link` | Explore empty seats | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.title` | Send anything. Track every step. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.lead` | Parcels, business stock, furniture and bulk cargo will have one place to be arranged and followed. Pryvo is not live yet. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.hero.primaryCta` | Join the waitlist | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.hero.secondaryCta` | Ship in bulk | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.title` | What you can send | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.lead` | Different sizes, different routes, one clear way to ask. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.items.parcels.title` | Parcels | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.items.parcels.body` | Small packages and documents. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.items.inventory.title` | Business inventory | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.items.inventory.body` | Stock for shops and online sellers. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.items.furniture.title` | Furniture | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.items.furniture.body` | Larger household and office items. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.items.bulk.title` | Bulk cargo | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.items.bulk.body` | Goods that need a truck or a larger vehicle. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.what.note` | The accepted item list is still being confirmed. | Needs owner decision | Owner must confirm before launch. |
| `pages.sendGoods.process.title` | How a delivery works | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.lead` | Five planned steps from request to payment. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.request.title` | Request | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.request.body` | Describe what you want to send and where it needs to go. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.match.title` | Match | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.match.body` | See operators with space along the route. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.pickup.title` | Pickup | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.pickup.body` | Hand over the item at the agreed place. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.track.title` | Track | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.track.body` | Follow the delivery as it moves. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.delivered.title` | Delivered and paid | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.process.steps.delivered.body` | Confirm delivery and settle payment. Timing rules are not final. | Needs owner decision | Bulk pricing, payment and timing rules need owner approval. |
| `pages.sendGoods.routes.title` | Moving along routes already running | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.routes.lead` | Spare space is already on the road. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.routes.body` | Trucks and riders with free capacity can be matched with parcels moving the same way. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.routes.link` | See how operators earn | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.sellers.title` | For online sellers and small businesses | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.sellers.lead` | Planned support for people who send goods often. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.sellers.items.orders` | Send customer orders | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.sellers.items.stock` | Move stock between locations | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.sellers.items.records` | Keep delivery records together | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.sellers.note` | These tools are planned and are not live. | Planned | Describes a product feature that is not live yet. |
| `pages.sendGoods.bulk.title` | Bulk cargo bidding | Needs owner decision | Bulk pricing, payment and timing rules need owner approval. |
| `pages.sendGoods.bulk.lead` | A planned way to ask for larger loads. | Needs owner decision | Bulk pricing, payment and timing rules need owner approval. |
| `pages.sendGoods.bulk.body` | Describe the load and review offers from operators. Pricing and rules need owner confirmation. | Needs owner decision | Bulk pricing, payment and timing rules need owner approval. |
| `pages.sendGoods.bulk.badge` | Planned | Needs owner decision | Bulk pricing, payment and timing rules need owner approval. |
| `pages.operators.title` | Earn more from every trip. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.lead` | Pryvo is being built to help verified operators fill empty seats, carry goods and find business work on routes they already run. Pre-register to join the first group. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.hero.primaryCta` | Pre-register as an operator | Planned | Describes a product feature that is not live yet. |
| `pages.operators.hero.secondaryCta` | How verification works | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.title` | Who can join | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.lead` | We plan to work with the people and companies that already move Nigeria every day. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.types.busOperators` | Bus operators | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.types.shuttleVans` | Shuttle and van companies | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.types.keke` | Keke riders and associations | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.types.taxi` | Taxi drivers and unions | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.types.dispatch` | Dispatch riders | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.types.truckOwners` | Truck owners | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.types.smallLogistics` | Small logistics businesses | Planned | Describes a product feature that is not live yet. |
| `pages.operators.who.note` | This is the planned list. The final operator categories will be confirmed before launch. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.earn.title` | How you earn | Planned | Describes a product feature that is not live yet. |
| `pages.operators.earn.lead` | Three ways to make more from a journey you already plan to make. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.earn.ways.seats.title` | Fill empty seats | Planned | Describes a product feature that is not live yet. |
| `pages.operators.earn.ways.seats.body` | Offer open seats on trips you already make. Travellers can see them before booking. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.earn.ways.cargo.title` | Carry parcels and cargo | Planned | Describes a product feature that is not live yet. |
| `pages.operators.earn.ways.cargo.body` | Use spare cargo space along your route for parcels and goods. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.earn.ways.business.title` | Get business and corporate jobs | Planned | Describes a product feature that is not live yet. |
| `pages.operators.earn.ways.business.body` | Receive work from teams that need regular transport and logistics. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.earn.plannedNote` | These earning options are planned. They are not live yet. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.partners.title` | Founding Partner Programme | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.lead` | We are considering a founding group to help shape the first routes. | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.benefits.commission.title` | Reduced commission | Needs owner decision | Fee and commission model need owner approval. |
| `pages.operators.partners.benefits.commission.body` | A lower platform fee is being considered for founding partners. | Needs owner decision | Fee and commission model need owner approval. |
| `pages.operators.partners.benefits.early.title` | Early access to features | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.benefits.early.body` | Try new operator tools before they reach everyone else. | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.benefits.promotion.title` | Free promotion in the app | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.benefits.promotion.body` | Highlight your routes to future customers at no cost. | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.benefits.badge.title` | Verified Partner badge | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.benefits.badge.body` | Show a clear verification mark on your profile. | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.firstHundred` | We are considering a place for the first 100 operators who register. | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.partners.plannedNote` | Every benefit and the first 100 places need owner confirmation before they are promised. | Needs owner decision | Founding Partner benefits and first 100 places need owner approval. |
| `pages.operators.join.title` | How joining works | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.lead` | Nine steps are planned. We will confirm the final requirements list before launch. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.profile.title` | Personal profile | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.profile.body` | Tell us who you are and how to reach you. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.driver.title` | Driver verification | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.driver.body` | Licence, identity, selfie with liveness check and a background check. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.vehicle.title` | Vehicle details | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.vehicle.body` | Add the vehicle you plan to use and the routes you run. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.documents.title` | Vehicle documents | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.documents.body` | Registration, vehicle licence, roadworthiness, insurance, hackney permit and other applicable permits. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.inspection.title` | Vehicle inspection | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.inspection.body` | Check that the vehicle is safe and suitable for the work. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.payment.title` | Payment details | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.payment.body` | Add the details needed to pay operators. Timing is not yet confirmed. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.safety.title` | Safety training and emergency contact | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.safety.body` | Complete short training and add a person to contact in an emergency. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.steps.agreement.title` | Agreement and consent | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.agreement.body` | Read and accept the terms. Legal review is still pending. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.review.title` | Final admin review | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.steps.review.body` | Our team reviews everything before approval. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.ready.title` | What to have ready | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.ready.items.identity` | A valid identity document | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.ready.items.licence` | A valid driver licence | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.ready.items.vehicleDocs` | Your vehicle registration and permits | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.ready.items.phone` | A phone that can take a clear selfie | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.ready.items.bank` | Your payment details | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.finalNote` | The final requirements list is confirmed before launch. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.join.statuses.title` | Status words you will see | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.lead` | Each status will have an icon and a text label, never colour alone. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.verified.title` | Verified | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.verified.body` | All required checks are complete and approved. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.pending.title` | Pending | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.pending.body` | A check is still being reviewed. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.expiring.title` | Expiring | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.expiring.body` | A document will expire soon and needs renewal. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.expired.title` | Expired | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.expired.body` | A document is no longer valid. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.rejected.title` | Rejected | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.rejected.body` | A check did not pass and needs attention. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.join.statuses.note` | A driver with an expired or unverified licence cannot go online. | Needs owner decision | Owner must confirm before launch. |
| `pages.operators.dashboard.title` | Your operator dashboard | Planned | Describes a product feature that is not live yet. |
| `pages.operators.dashboard.lead` | A planned place to keep the daily work together. The preview below shows layout only, with no numbers or real data. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.dashboard.labels.earnings` | Earnings tracking | Planned | Describes a product feature that is not live yet. |
| `pages.operators.dashboard.labels.routes` | Route performance | Planned | Describes a product feature that is not live yet. |
| `pages.operators.dashboard.labels.bookings` | Booking history | Planned | Describes a product feature that is not live yet. |
| `pages.operators.dashboard.labels.reviews` | Passenger reviews | Planned | Describes a product feature that is not live yet. |
| `pages.operators.dashboard.labels.fuel` | Fuel expense records | Planned | Describes a product feature that is not live yet. |
| `pages.operators.dashboard.previewLabel` | Decorative operator dashboard preview | Planned | Describes a product feature that is not live yet. |
| `pages.operators.dashboard.plannedNote` | The dashboard is planned. No figures are shown in this preview. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.title` | Operator questions | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.lead` | Plain answers for drivers and operators before launch. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.items.free.question` | Is it free to join? | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.items.free.answer` | We have not confirmed a joining fee. The owner must decide the fee model before launch. Pre-register and we will share the final terms. | Needs owner decision | Pricing, payout timing and verification duration need owner approval. |
| `pages.operators.faq.items.paid.question` | How do I get paid? | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.items.paid.answer` | Payout timing and methods are still being decided. We will publish them before anyone goes online. | Needs owner decision | Pricing, payout timing and verification duration need owner approval. |
| `pages.operators.faq.items.documents.question` | What documents do I need? | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.items.documents.answer` | The planned list includes identity, driver licence, vehicle registration, vehicle licence, roadworthiness, insurance and applicable permits. The final list is confirmed before launch. | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.items.duration.question` | How long does verification take? | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.items.duration.answer` | We cannot promise a time yet. We will explain the steps and expected timing before launch. | Needs owner decision | Pricing, payout timing and verification duration need owner approval. |
| `pages.operators.faq.items.list.question` | Can I list seats and cargo space? | Planned | Describes a product feature that is not live yet. |
| `pages.operators.faq.items.list.answer` | Yes, that is planned. You will be able to offer seats and spare cargo space on routes you already run when the platform opens. | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.title` | Move your business with confidence. | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.lead` | Pryvo for Business is planned to bring staff transport, goods movement and records into one account. Talk to us about what your team needs. | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.hero.primaryCta` | Talk to us | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.hero.secondaryCta` | How it works | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.title` | Who it is for | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.lead` | We plan to support teams across these sectors. No client claims are made here. | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.items.schools` | Schools | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.items.banks` | Banks | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.items.factories` | Factories | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.items.hotels` | Hotels | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.items.oilGas` | Oil and gas companies | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.items.onlineSellers` | Online sellers | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.sectors.items.smallBusinesses` | Small businesses | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.transport.title` | Corporate transport and recurring routes | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.transport.lead` | Plan repeat journeys instead of arranging each one again. | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.transport.items.staff` | Staff travel | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.transport.items.shuttle` | Recurring shuttle routes | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.transport.items.events` | Business trips and events | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.transport.note` | These services are planned. | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.logistics.title` | Logistics support | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.logistics.lead` | Move goods and documents alongside people. | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.logistics.items.parcels` | Parcel delivery | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.logistics.items.stock` | Stock movement | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.logistics.items.cargo` | Bulk cargo | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.account.title` | One account for your team | Needs owner decision | Invoicing, budgets, account management and record retention need owner and legal approval. |
| `pages.businesses.account.lead` | Planned tools to make business travel easier to manage. | Needs owner decision | Invoicing, budgets, account management and record retention need owner and legal approval. |
| `pages.businesses.account.items.budget` | Preloaded logistics budgets | Needs owner decision | Invoicing, budgets, account management and record retention need owner and legal approval. |
| `pages.businesses.account.items.invoicing` | Invoicing | Needs owner decision | Invoicing, budgets, account management and record retention need owner and legal approval. |
| `pages.businesses.account.items.management` | Account management | Needs owner decision | Invoicing, budgets, account management and record retention need owner and legal approval. |
| `pages.businesses.account.note` | Invoicing, budgets and account management are planned and need owner confirmation. | Needs owner decision | Invoicing, budgets, account management and record retention need owner and legal approval. |
| `pages.businesses.records.title` | Trust and records | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.records.lead` | Planned records for every move. | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.records.items.receipts` | Digital receipts | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.records.items.trips` | Trip records | Planned | Describes a product feature that is not live yet. |
| `pages.businesses.records.note` | Record formats and retention need owner and legal review. | Needs owner decision | Invoicing, budgets, account management and record retention need owner and legal approval. |
| `pages.howItWorks.title` | How it works | Published | Visible on the pre-launch site today. |
| `pages.howItWorks.lead` | Choose what you want to move, compare options, pay safely and track the journey. | Published | Visible on the pre-launch site today. |
| `pages.safety.title` | Safety and trust | Published | Visible on the pre-launch site today. |
| `pages.safety.lead` | Verified operators, tracked journeys, trip sharing and digital receipts. | Published | Visible on the pre-launch site today. |
| `pages.about.title` | About | Published | Visible on the pre-launch site today. |
| `pages.about.lead` | Pryvo is a trusted digital bridge between people who need to move something and verified operators who can move it. | Published | Visible on the pre-launch site today. |
| `pages.faq.title` | FAQ | Published | Visible on the pre-launch site today. |
| `pages.faq.lead` | Answers to common questions before launch. | Published | Visible on the pre-launch site today. |
| `pages.contact.title` | Contact | Published | Visible on the pre-launch site today. |
| `pages.contact.lead` | Have a question? Send us a message and we will reply as soon as we can. | Published | Visible on the pre-launch site today. |
| `pages.operatorRegistration.title` | Operator pre-registration | Published | Visible on the pre-launch site today. |
| `pages.operatorRegistration.lead` | Register your interest in the Founding Partner Programme. | Published | Visible on the pre-launch site today. |
| `pages.waitlist.title` | Waitlist | Published | Visible on the pre-launch site today. |
| `pages.waitlist.lead` | Join the waitlist and we will tell you when booking opens. | Published | Visible on the pre-launch site today. |
| `pages.privacy.title` | Privacy | Published | Visible on the pre-launch site today. |
| `pages.privacy.lead` | Our privacy notice is being prepared and will be reviewed by a lawyer before launch. | Published | Visible on the pre-launch site today. |
| `pages.terms.title` | Terms | Published | Visible on the pre-launch site today. |
| `pages.terms.lead` | Our terms of use are being prepared and will be reviewed by a lawyer before launch. | Published | Visible on the pre-launch site today. |
