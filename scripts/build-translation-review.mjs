#!/usr/bin/env node
// Regenerates docs/TRANSLATION_REVIEW.md from messages/en.json.
// Run with: npm run docs:translation-review

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = JSON.parse(readFileSync(join(root, "messages", "en.json"), "utf8"));

function flatten(value, prefix = "") {
  const rows = [];
  for (const [key, entry] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (entry !== null && typeof entry === "object" && !Array.isArray(entry)) {
      rows.push(...flatten(entry, path));
    } else {
      rows.push({ key: path, value: String(entry) });
    }
  }
  return rows;
}

function focusFor(key) {
  if (key.startsWith("meta."))
    return "Search and social wording. Check length, accuracy and proper nouns.";
  if (key.startsWith("common."))
    return "Interface label. Check native UI convention, tone and length.";
  if (key.startsWith("nav."))
    return "Navigation label. Keep it short and consistent with the page title.";
  if (key.startsWith("hero."))
    return "Primary message. Must stay honest while Pryvo is pre-launch. Hero accent words need native review.";
  if (key === "media.heroPoster")
    return "Alternative text. Hausa draft now reads 'Hoto maras motsi'. Native review needed for 'maras motsi' and 'bidiyon baya'.";
  if (key === "media.heroVideo")
    return "Alternative text. Native review needed for 'bidiyon baya' in the Hausa draft.";
  if (
    key === "media.sendGoodsBg1" ||
    key === "media.sendGoodsBg2" ||
    key === "media.sendGoodsBg3" ||
    key === "media.movingAlong" ||
    key === "media.howADeliveryWorks" ||
    key === "media.operatorBg1" ||
    key === "media.operatorBg2" ||
    key === "media.operatorBg3" ||
    key === "media.businessesBg1" ||
    key === "media.businessesBg2" ||
    key === "media.corporateTransport"
  )
    return "Alternative text. Factual fallback written without inspecting photo contents. Owner and native reviewers must confirm the description before launch.";
  if (key.startsWith("media."))
    return "Alternative text. Describe only what is visible. Do not add an unconfirmed place or person type.";
  if (key === "home.languages.samples.ha")
    return "Native Hausa headline sample. The verb 'aika' means send. Reviewers must choose the best verb for Move that covers both travelling and sending goods.";
  if (key === "home.languages.samples.ar")
    return "Native Arabic headline sample. Confirm the imperative, the direction and the Nigeria wording.";
  if (key.startsWith("home.languages."))
    return "Language and access copy. Confirm native language names, direction labels and the promise of right to left support.";
  if (key.startsWith("home.faq."))
    return "Pre-launch answer. Every fee, commission, payout, verification step, launch location, invoice feature and founding partner benefit needs owner approval.";
  if (key.startsWith("home."))
    return "Home section copy. Plain language, benefit first. No invented numbers, dates, testimonials or partner logos.";
  if (key.startsWith("film."))
    return "Video player label or description. Keep controls short, clear and easy to translate.";
  if (key.startsWith("pageShell."))
    return "Inner page shell copy. Must not imply the feature is live.";
  if (key.startsWith("footer.")) return "Footer wording. Check legal and contact accuracy.";
  if (/^pages\.sendGoods\.process\.(summary|steps\.[a-z]+\.checkpoint)\./.test(key))
    return "Stage 3B dispatch journey copy. Native review needed. Checkpoint lines must stay planned, with no fake tracking codes, prices or live delivery claims.";
  if (/^meta\.pages\./.test(key))
    return "Stage 3B page metadata. Check title length, accuracy and the pre-launch wording. Each page needs a unique localized title and description.";
  if (/^pages\.(howItWorks|safety|about|faq|contact)\./.test(key))
    return "Stage 3B content copy. Native review needed. Keep every step, label and answer honest about the pre-launch state. No prices, dates, statistics, testimonials or live claims.";
  if (/^pages\.(privacy|terms)\./.test(key))
    return "Stage 3B legal draft. A Nigerian lawyer and a native speaker must review it before launch. Keep the last updated placeholder and the draft notice.";
  if (/^media\.(howItWorksBg|safetyAndTrustBg)/.test(key))
    return "Stage 3B decorative hero alt text. The owner must confirm each description and release status. Native reviewers must check wording before launch.";
  if (/^common\.(pauseSlides|playSlides)$/.test(key))
    return "Stage 3B hero control label. Keep it short and clear for a large tap target.";
  if (/^pages\.(operators|travel|sendGoods|businesses)\./.test(key))
    return "Stage 3A core page copy. Native review needed. Keep Planned and Needs owner decision wording. No prices, dates, partner names, testimonials or live claims.";
  if (key.startsWith("pages.")) return "Page heading and lead. Must not imply the feature is live.";
  if (key.startsWith("notFound.")) return "Error and recovery wording. Keep it calm and plain.";
  if (key.startsWith("placeholder.")) return "Pre-launch notice. Must not promise a launch date.";
  return "General tone, grammar and spelling.";
}

const rows = flatten(source);
if (rows.length === 0) {
  throw new Error("messages/en.json produced no keys");
}

const lines = [
  "# Translation review",
  "",
  "Status: all English, Hausa and Arabic copy in this repository is a draft. Native speakers and a lawyer must review it before launch. This file is generated from `messages/en.json`. Run `npm run docs:translation-review` after changing any catalogue.",
  "",
  "## How to review",
  "",
  "1. Open `messages/en.json` first. It is the source copy.",
  "2. Compare `messages/ha.json` and `messages/ar.json` key by key. The `npm run check:i18n` script proves parity, not quality.",
  "3. Check meaning, tone, grammar, punctuation and length in the interface.",
  "4. Check Arabic right to left rendering, joining letters and the absence of letter spacing.",
  "5. Check Hausa hooked letters ɓ, ɗ, ƙ and ƴ. They must not fall back to a mismatched font.",
  "6. Use Western digits 0 to 9 in every locale, including Arabic. Format naira with `Intl.NumberFormat` and the ₦ symbol.",
  "7. Never mix two languages on one page.",
  "",
  "## High risk areas",
  "",
  "- Legal text: `pages.privacy.lead` and `pages.terms.lead` are placeholders. The full policies must be written and reviewed by a lawyer before launch.",
  "- Safety and trust: any claim about verification, tracking, emergency tools, trip sharing, receipts or payment protection must match what the product actually does.",
  '- Payments: the hero says "pay safely". Confirm that wording is acceptable before any payment feature is live. Do not promise escrow, refunds or insurance unless the legal and product teams approve the exact wording.',
  "- Operators: the Founding Partner Programme and the promise of extra income must be checked for accuracy and for local regulatory wording.",
  "- Pre-launch status: no copy may imply that the website, mobile apps, bookings, payouts or tracking are live.",
  '- Hausa alt text: `media.heroPoster` now reads "Hoto maras motsi daga bidiyon baya a saman shafin gida". A native reviewer must confirm "maras motsi" and "bidiyon baya". The same reviewer should check every use of "bidiyon baya".',
  "- Home commitments: `home.process` and `home.offer` describe what is being built. Confirm each commitment against the product before launch.",
  "- Roadmap: `home.offer.roadmap` must stay free of dates, statistics and invented numbers.",
  '- Hero accent words: the English title highlights "Move" and "Nigeria". The Hausa draft highlights "aika" and "Najeriya". The Arabic draft highlights "انقل" and "نيجيريا". Native reviewers must confirm that these are the words that carry the same emphasis and that highlighting them reads naturally.',
  "- Hausa Move verb: `aika` means send. Reviewers must choose the best Hausa verb for Move that covers both travelling and sending goods. The same decision applies to `home.languages.samples.ha` and the hero.",
  "- Section 6 seats: the English, Hausa and Arabic drafts describe booking, payment and trip sharing that are not live. They must stay consistent with the planned product.",
  "- Section 7 operators: the dashboard is a decorative preview. The copy must not imply that earnings, bookings or ratings are live. Commission, payout timing and founding partner benefits need owner approval.",
  "- Section 8 business: invoicing and dedicated account management are planned only. The Arabic and Hausa drafts must not use wording that suggests these features exist.",
  "- Section 9 languages: the English, Hausa and Arabic sample headlines are drafts. Native reviewers must check all three samples and the direction labels. The Arabic sample uses the Arabic script inside a left to right page, and the Arabic card itself must render right to left.",
  "- Section 10 app: the phone outlines are decorative. No copy may imply that an app can be downloaded or that a store listing exists.",
  "- Section 11 FAQ: all twelve answers are pre-launch statements. The launch date, first city, fares, commission, payment methods, verification steps, invoicing, languages and founding partner benefits are not confirmed. The owner and a native reviewer must check every answer.",
  "- Section 12 call to action: no launch date or booking promise may be added.",
  "- Stage 3A operator types: `home.operators.types.*` and `pages.operators.who.types.*` now use the approved list: bus operators, shuttle and van companies, keke riders and associations, taxi drivers and unions, dispatch riders, truck owners and small logistics businesses. Check the Hausa and Arabic terms with a native reviewer.",
  "- Stage 3A verification: the nine steps, document list and five status labels in `pages.operators.join.*` are drafts. The owner must confirm them and legal must review the agreement and consent wording.",
  "- Stage 3A founding partners: reduced commission, early access, free promotion, Verified Partner badge and first 100 places are Needs owner decision. Do not promote them as benefits until confirmed.",
  "- Stage 3A comparison skeleton: `pages.travel.compare.*` has labelled bars and no prices or numbers. Native reviewers must confirm the caption says prices appear at launch.",
  "- Stage 3A media slots: `pages.*` image slots use translated alt text that describes only the visible placeholder surface. Native reviewers must recheck alt text if real photos replace the gradients.",
  "- Stage 3B Send Goods photos: `media.sendGoodsBg1`, `media.sendGoodsBg2`, `media.sendGoodsBg3` and `media.movingAlong` use factual fallback alt text written without inspecting the supplied photo contents. The owner must confirm each description and the native reviewers must check the Hausa and Arabic wording.",
  "- Phase 1 Send Goods and Operators photos: `media.howADeliveryWorks`, `media.operatorBg1`, `media.operatorBg2` and `media.operatorBg3` use factual fallback alt text written without inspecting the supplied photo contents. The owner must confirm each description and the native reviewers must check the Hausa and Arabic wording.",
  "- Phase 1 Businesses photos: `media.businessesBg1`, `media.businessesBg2` and `media.corporateTransport` use factual fallback alt text written without inspecting the supplied photo contents. The owner must confirm each description and the native reviewers must check the Hausa and Arabic wording.",
  "- Stage 3B dispatch journey: `pages.sendGoods.process.steps.*.checkpoint` and `pages.sendGoods.process.summary.*` are planned checkpoint labels. Native reviewers must confirm that no wording implies live tracking, a live receipt or a confirmed payment rule.",
  "- Stage 3B new pages: the How it works, Safety, About, FAQ, Contact, Privacy and Terms copy is a draft in all three locales. Every step, status, answer and roadmap line must stay Planned or Needs owner decision. No price, date, statistic, testimonial, partner logo or launch promise may be added.",
  "- Stage 3B safety: the nine checks and five status pairs are drafts. The owner must confirm the evidence and rules, and a native reviewer must check that no wording says any operator is verified today.",
  "- Stage 3B FAQ: the twelve answers are reused across topic groups. Each answer appears once in the source catalogue and must stay consistent wherever it is shown.",
  "- Stage 3B legal drafts: `pages.privacy.*` and `pages.terms.*` describe only this pre-launch website and must be reviewed by a Nigerian lawyer before launch. Keep the last updated placeholder.",
  "- Stage 3B hero images: `media.howItWorksBg*` and `media.safetyAndTrustBg*` are decorative. The owner must confirm each factual description and image release before launch.",
  "- Stage 3B Arabic layout: route timelines, status lists and document tables of contents must mirror in RTL. Logical properties and the `rtl-flip` helper are used, but a native reviewer must check the rendered result.",
  "- Stage 3A Arabic layout: route timelines, comparison bars and status lists must mirror in RTL. Logical properties and the `rtl-flip` helper are used, but a native reviewer must check the rendered result.",
  "",
  `## Every key (${rows.length} keys)`,
  "",
  "| Key | English draft | Review focus |",
  "| --- | --- | --- |",
];

for (const row of rows) {
  const value = row.value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
  lines.push(`| \`${row.key}\` | ${value} | ${focusFor(row.key)} |`);
}

lines.push("");

mkdirSync(join(root, "docs"), { recursive: true });
writeFileSync(join(root, "docs", "TRANSLATION_REVIEW.md"), lines.join("\n"), "utf8");
console.log(`Wrote docs/TRANSLATION_REVIEW.md with ${rows.length} keys.`);
