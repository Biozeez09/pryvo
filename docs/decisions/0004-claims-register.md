# 0004: Claims register and pre-launch honesty

## Status

Accepted on 2026-11-16.

## Context

The product is not live. Public copy can easily imply that booking, payments, tracking, verification, launch routes, fees or business tools already exist. The owner has required honest pre-launch answers and no invented numbers.

## Decision

Every public home claim must appear in `docs/CLAIMS_REGISTER.md` with a status:

- Published: true on the site today, including interface labels and pre-launch facts.
- Planned: a product commitment that is not live.
- Needs owner decision: fees, commission, payouts, verification steps, launch city or corridor, invoicing, account management or founding partner benefits that the owner has not confirmed.
- Draft translation: copy that still needs native review.

`npm run check:claims` and a unit test fail when a home key is missing from the register. The FAQ and new sections use plain answers that say what is not yet decided.

## Consequences

Copy changes need a register update in the same commit. Some marketing language becomes more cautious. Unknown facts can be published only after an owner decision is recorded.

## Links

`docs/CLAIMS_REGISTER.md`, `scripts/check-claims.mjs`, `src/lib/home-claims.test.ts`, `PRODUCT_VISION.md`
