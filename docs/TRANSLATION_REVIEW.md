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

## Every key (100 keys)

| Key                                | English draft                                                                                                          | Review focus                                                        |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `meta.siteName`                    | Pryvo Logistics                                                                                                        | Search and social wording. Check length, accuracy and proper nouns. |
| `meta.home.title`                  | Pryvo Logistics: move anything, anywhere in Nigeria                                                                    | Search and social wording. Check length, accuracy and proper nouns. |
| `meta.home.description`            | Book a seat, send a parcel or hire a truck. Compare options, pay safely and track every journey. Pryvo is coming soon. | Search and social wording. Check length, accuracy and proper nouns. |
| `meta.notFound.title`              | Page not found                                                                                                         | Search and social wording. Check length, accuracy and proper nouns. |
| `meta.notFound.description`        | The page you are looking for does not exist.                                                                           | Search and social wording. Check length, accuracy and proper nouns. |
| `common.skipToContent`             | Skip to main content                                                                                                   | Interface label. Check native UI convention, tone and length.       |
| `common.home`                      | Home                                                                                                                   | Interface label. Check native UI convention, tone and length.       |
| `common.menu`                      | Menu                                                                                                                   | Interface label. Check native UI convention, tone and length.       |
| `common.openMenu`                  | Open menu                                                                                                              | Interface label. Check native UI convention, tone and length.       |
| `common.closeMenu`                 | Close menu                                                                                                             | Interface label. Check native UI convention, tone and length.       |
| `common.close`                     | Close                                                                                                                  | Interface label. Check native UI convention, tone and length.       |
| `common.language`                  | Language                                                                                                               | Interface label. Check native UI convention, tone and length.       |
| `common.selectLanguage`            | Select language                                                                                                        | Interface label. Check native UI convention, tone and length.       |
| `common.theme`                     | Theme                                                                                                                  | Interface label. Check native UI convention, tone and length.       |
| `common.toggleTheme`               | Switch between light and dark mode                                                                                     | Interface label. Check native UI convention, tone and length.       |
| `common.light`                     | Light                                                                                                                  | Interface label. Check native UI convention, tone and length.       |
| `common.dark`                      | Dark                                                                                                                   | Interface label. Check native UI convention, tone and length.       |
| `common.system`                    | Device setting                                                                                                         | Interface label. Check native UI convention, tone and length.       |
| `common.pauseVideo`                | Pause background video                                                                                                 | Interface label. Check native UI convention, tone and length.       |
| `common.playVideo`                 | Play background video                                                                                                  | Interface label. Check native UI convention, tone and length.       |
| `common.joinWaitlist`              | Join the waitlist                                                                                                      | Interface label. Check native UI convention, tone and length.       |
| `common.comingSoon`                | Coming soon                                                                                                            | Interface label. Check native UI convention, tone and length.       |
| `common.preLaunch`                 | Pryvo is preparing to launch                                                                                           | Interface label. Check native UI convention, tone and length.       |
| `common.backHome`                  | Back to home                                                                                                           | Interface label. Check native UI convention, tone and length.       |
| `common.loading`                   | Loading                                                                                                                | Interface label. Check native UI convention, tone and length.       |
| `common.externalLink`              | Opens in a new tab                                                                                                     | Interface label. Check native UI convention, tone and length.       |
| `nav.travel`                       | Travel                                                                                                                 | Navigation label. Keep it short and consistent with the page title. |
| `nav.sendGoods`                    | Send goods                                                                                                             | Navigation label. Keep it short and consistent with the page title. |
| `nav.operators`                    | Operators                                                                                                              | Navigation label. Keep it short and consistent with the page title. |
| `nav.businesses`                   | Businesses                                                                                                             | Navigation label. Keep it short and consistent with the page title. |
| `nav.howItWorks`                   | How it works                                                                                                           | Navigation label. Keep it short and consistent with the page title. |
| `nav.safety`                       | Safety and trust                                                                                                       | Navigation label. Keep it short and consistent with the page title. |
| `nav.about`                        | About                                                                                                                  | Navigation label. Keep it short and consistent with the page title. |
| `nav.faq`                          | FAQ                                                                                                                    | Navigation label. Keep it short and consistent with the page title. |
| `nav.contact`                      | Contact                                                                                                                | Navigation label. Keep it short and consistent with the page title. |
| `nav.waitlist`                     | Waitlist                                                                                                               | Navigation label. Keep it short and consistent with the page title. |
| `nav.operatorRegistration`         | Operator pre-registration                                                                                              | Navigation label. Keep it short and consistent with the page title. |
| `nav.privacy`                      | Privacy                                                                                                                | Navigation label. Keep it short and consistent with the page title. |
| `nav.terms`                        | Terms                                                                                                                  | Navigation label. Keep it short and consistent with the page title. |
| `nav.move`                         | Move                                                                                                                   | Navigation label. Keep it short and consistent with the page title. |
| `nav.company`                      | Company                                                                                                                | Navigation label. Keep it short and consistent with the page title. |
| `nav.legal`                        | Legal                                                                                                                  | Navigation label. Keep it short and consistent with the page title. |
| `hero.title`                       | Move anything, anywhere in Nigeria.                                                                                    | Primary message. Must stay honest while Pryvo is pre-launch.        |
| `hero.description`                 | Book a seat, send a parcel or hire a truck. Compare options, pay safely and track every journey.                       | Primary message. Must stay honest while Pryvo is pre-launch.        |
| `hero.primaryCta`                  | Book or send                                                                                                           | Primary message. Must stay honest while Pryvo is pre-launch.        |
| `hero.secondaryCta`                | Earn with Pryvo                                                                                                        | Primary message. Must stay honest while Pryvo is pre-launch.        |
| `media.heroPoster`                 | People and goods moving through a busy Nigerian city                                                                   | Alternative text. Describe the intended photo, not a live feature.  |
| `media.homeEmptySeats`             | A passenger settling into a shared bus seat in Nigeria                                                                 | Alternative text. Describe the intended photo, not a live feature.  |
| `media.homeOperators`              | A Nigerian transport operator checking bookings on a phone beside a van                                                | Alternative text. Describe the intended photo, not a live feature.  |
| `media.homeBusinesses`             | A Nigerian business owner preparing parcels for delivery                                                               | Alternative text. Describe the intended photo, not a live feature.  |
| `media.homeSafety`                 | A passenger sharing trip details from a phone                                                                          | Alternative text. Describe the intended photo, not a live feature.  |
| `media.travelHero`                 | Commuters boarding a bus in Lagos                                                                                      | Alternative text. Describe the intended photo, not a live feature.  |
| `media.goodsHero`                  | A market trader handing over a parcel in Nigeria                                                                       | Alternative text. Describe the intended photo, not a live feature.  |
| `media.operatorsHero`              | A Nigerian driver standing beside a clean bus                                                                          | Alternative text. Describe the intended photo, not a live feature.  |
| `media.businessesHero`             | A Nigerian business team planning deliveries                                                                           | Alternative text. Describe the intended photo, not a live feature.  |
| `media.safetyHero`                 | A passenger checking a journey on a phone                                                                              | Alternative text. Describe the intended photo, not a live feature.  |
| `media.aboutHero`                  | A busy Nigerian street with people and vehicles                                                                        | Alternative text. Describe the intended photo, not a live feature.  |
| `media.ogDefault`                  | Pryvo Logistics, move anything, anywhere in Nigeria                                                                    | Alternative text. Describe the intended photo, not a live feature.  |
| `footer.tagline`                   | One trusted place for people, goods and services across Nigeria.                                                       | Footer wording. Check legal and contact accuracy.                   |
| `footer.status`                    | Pryvo is preparing to launch. Join the waitlist for updates.                                                           | Footer wording. Check legal and contact accuracy.                   |
| `footer.contact`                   | Contact                                                                                                                | Footer wording. Check legal and contact accuracy.                   |
| `footer.email`                     | Email                                                                                                                  | Footer wording. Check legal and contact accuracy.                   |
| `footer.phone`                     | Phone                                                                                                                  | Footer wording. Check legal and contact accuracy.                   |
| `footer.address`                   | Address                                                                                                                | Footer wording. Check legal and contact accuracy.                   |
| `footer.follow`                    | Follow Pryvo                                                                                                           | Footer wording. Check legal and contact accuracy.                   |
| `footer.rights`                    | All rights reserved.                                                                                                   | Footer wording. Check legal and contact accuracy.                   |
| `footer.builtFor`                  | Built for Nigeria.                                                                                                     | Footer wording. Check legal and contact accuracy.                   |
| `pages.travel.title`               | Travel                                                                                                                 | Page heading and lead. Must not imply the feature is live.          |
| `pages.travel.lead`                | Daily commutes, inter-state journeys, group travel and corporate transport will live here.                             | Page heading and lead. Must not imply the feature is live.          |
| `pages.sendGoods.title`            | Send goods                                                                                                             | Page heading and lead. Must not imply the feature is live.          |
| `pages.sendGoods.lead`             | Parcels, business inventory, furniture and bulk cargo will live here.                                                  | Page heading and lead. Must not imply the feature is live.          |
| `pages.operators.title`            | Operators                                                                                                              | Page heading and lead. Must not imply the feature is live.          |
| `pages.operators.lead`             | Turn empty seats and spare cargo space into extra income. Pre-register for the Founding Partner Programme.             | Page heading and lead. Must not imply the feature is live.          |
| `pages.businesses.title`           | Businesses                                                                                                             | Page heading and lead. Must not imply the feature is live.          |
| `pages.businesses.lead`            | Corporate transport, logistics support and bulk cargo for teams and markets.                                           | Page heading and lead. Must not imply the feature is live.          |
| `pages.howItWorks.title`           | How it works                                                                                                           | Page heading and lead. Must not imply the feature is live.          |
| `pages.howItWorks.lead`            | Choose what you want to move, compare options, pay safely and track the journey.                                       | Page heading and lead. Must not imply the feature is live.          |
| `pages.safety.title`               | Safety and trust                                                                                                       | Page heading and lead. Must not imply the feature is live.          |
| `pages.safety.lead`                | Verified operators, tracked journeys, trip sharing and digital receipts.                                               | Page heading and lead. Must not imply the feature is live.          |
| `pages.about.title`                | About                                                                                                                  | Page heading and lead. Must not imply the feature is live.          |
| `pages.about.lead`                 | Pryvo is a trusted digital bridge between people who need to move something and verified operators who can move it.    | Page heading and lead. Must not imply the feature is live.          |
| `pages.faq.title`                  | FAQ                                                                                                                    | Page heading and lead. Must not imply the feature is live.          |
| `pages.faq.lead`                   | Answers to common questions before launch.                                                                             | Page heading and lead. Must not imply the feature is live.          |
| `pages.contact.title`              | Contact                                                                                                                | Page heading and lead. Must not imply the feature is live.          |
| `pages.contact.lead`               | Have a question? Send us a message and we will reply as soon as we can.                                                | Page heading and lead. Must not imply the feature is live.          |
| `pages.operatorRegistration.title` | Operator pre-registration                                                                                              | Page heading and lead. Must not imply the feature is live.          |
| `pages.operatorRegistration.lead`  | Register your interest in the Founding Partner Programme.                                                              | Page heading and lead. Must not imply the feature is live.          |
| `pages.waitlist.title`             | Waitlist                                                                                                               | Page heading and lead. Must not imply the feature is live.          |
| `pages.waitlist.lead`              | Join the waitlist and we will tell you when booking opens.                                                             | Page heading and lead. Must not imply the feature is live.          |
| `pages.privacy.title`              | Privacy                                                                                                                | Page heading and lead. Must not imply the feature is live.          |
| `pages.privacy.lead`               | Our privacy notice is being prepared and will be reviewed by a lawyer before launch.                                   | Page heading and lead. Must not imply the feature is live.          |
| `pages.terms.title`                | Terms                                                                                                                  | Page heading and lead. Must not imply the feature is live.          |
| `pages.terms.lead`                 | Our terms of use are being prepared and will be reviewed by a lawyer before launch.                                    | Page heading and lead. Must not imply the feature is live.          |
| `notFound.title`                   | We could not find that page.                                                                                           | Error and recovery wording. Keep it calm and plain.                 |
| `notFound.description`             | The link may be old, or the page may have moved. You can go back home or join the waitlist.                            | Error and recovery wording. Keep it calm and plain.                 |
| `notFound.ctaHome`                 | Go to home                                                                                                             | Error and recovery wording. Keep it calm and plain.                 |
| `notFound.ctaWaitlist`             | Join the waitlist                                                                                                      | Error and recovery wording. Keep it calm and plain.                 |
| `placeholder.notice`               | This page is being prepared for launch.                                                                                | Pre-launch notice. Must not promise a launch date.                  |
| `placeholder.body`                 | Pryvo is pre-launch. Join the waitlist and we will tell you when booking opens.                                        | Pre-launch notice. Must not promise a launch date.                  |
| `placeholder.cta`                  | Join the waitlist                                                                                                      | Pre-launch notice. Must not promise a launch date.                  |
