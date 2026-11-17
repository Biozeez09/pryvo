# 0002: English, Hausa and Arabic from the start

## Status

Accepted on 2026-11-16.

## Context

Pryvo serves Nigerian users who read English, Hausa and Arabic. Translating a finished English product later usually produces awkward layouts and missing strings. Arabic also needs right to left layout, not only translated words.

## Decision

Every public route is built under `/en`, `/ha` and `/ar` from the first stage. Message catalogues must have identical key structure. Arabic uses `dir="rtl"` and logical CSS properties. The language switcher preserves the current page and remembers a non-sensitive language preference.

Draft Hausa and Arabic copy is logged in `docs/TRANSLATION_REVIEW.md`. Native review is required before launch.

## Consequences

Layout problems, font gaps and key drift are visible early. Every new string costs three reviews. Hausa and Arabic copy cannot be treated as final until native speakers approve it.

## Links

`src/i18n/`, `messages/`, `docs/TRANSLATION_REVIEW.md`, `ROADMAP.md`
