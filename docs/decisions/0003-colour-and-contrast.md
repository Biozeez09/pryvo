# 0003: Neutral base, one primary accent and meaning only colour

## Status

Accepted on 2026-11-16.

## Context

The site must feel current and trustworthy without becoming loud or hard to read. Colour also carries accessibility risk on low quality screens and in dark mode.

## Decision

Use a neutral navy and white base with blue as the primary action colour. Emerald is the single accent for select confirmations and emphasis. Green, amber and red may appear only for status meaning. Keep the hero text overlay strong enough for WCAG AA, and test every important text and control pair in light and dark mode.

Do not add decorative colours, gradient text, or a second accent for visual variety.

## Consequences

The interface is calmer and easier to scan. Some designs that rely on many colours are out of scope. Contrast checks must be updated when tokens change. The emerald hero accent remains a deliberate exception and keeps its measured overlay.

## Links

`src/app/globals.css`, `scripts/check-contrast.mjs`, `docs/reviews/STAGE_2A_FIX_REVIEW.md`
