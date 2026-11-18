# Pull request

## Stage

<!-- Example: Stage 2B home sections 6 to 13 -->

## Summary

<!-- What changed and why. Keep it short. -->

## Screenshots

<!-- Required for visual changes. Use JPEG quality 60 or lower where size matters. -->

## Checks

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run test`
- [ ] `npm run check:i18n`
- [ ] `npm run check:dashes`
- [ ] `npm run check:rules`
- [ ] `npm run check:claims`
- [ ] `npm run check:contrast`
- [ ] `npm run build`
- [ ] Relevant Playwright suites
- [ ] Claude Code security review passed or owner reviewed the failure
- [ ] gitleaks secret scan passed
- [ ] `npm audit --audit-level=high`
- [ ] No paid tool or service added, or it is recorded in TOOLING_COSTS.md with my approval

## Locked rules

- [ ] No `.env*`, secret, `media-source/` or `review/` file is committed
- [ ] No em dash or en dash was added
- [ ] No invented fact, number, date, price, partner or testimonial was added
- [ ] New home claims are in `docs/CLAIMS_REGISTER.md`
- [ ] New copy is in English, Hausa and Arabic
- [ ] Light and dark mode both pass
- [ ] 390px and 1440px both pass
- [ ] Arabic right to left layout was checked
- [ ] Keyboard, screen reader and reduced motion were checked

## Risks and open decisions

<!-- List anything that needs the owner: media licence, fee, commission, payout, launch city, verification step, invoice feature, founding partner benefit, or legal wording. -->
