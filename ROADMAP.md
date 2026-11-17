# Roadmap

This is a sequence of gates, not a promise of dates. A stage starts only after the owner approves the previous one. Each stage must update `docs/CLAIMS_REGISTER.md`, `docs/TRANSLATION_REVIEW.md` and the relevant review record.

## PART 0: Repository foundation

Status: in progress with Stage 2B.

- Pull request template, code owners, grouped Dependabot and issue templates.
- Secret scanning with the open source gitleaks CLI.
- Claude Code security review on every pull request.
- Product vision, roadmap, decision records and claims register.
- Line ending and generated file rules.

Gate: all repository checks pass and the owner has the security workflow secret configured.

## Stage 1: Foundation

Status: approved.

- Next.js static export, TypeScript, Tailwind tokens and Apache deployment files.
- English, Hausa and Arabic routing, right to left support and theme handling.
- Header, footer, metadata, redirects and first accessibility checks.

Gate: structure, routing, theme and deployment basics approved.

## Stage 2A: Home page and page shell

Status: approved.

- Hero with licensed or temporary video, poster and overlay.
- About, process, offer and film sections.
- Shared page shell, button system, dark mode correction and footer brand treatment.
- Hero, contrast and interaction checks.

Gate: visual direction and shared components approved.

## Stage 2B: Home sections 6 to 13

Status: in progress.

- Empty seats for travellers and operators.
- Operator value, steps and a planned dashboard preview.
- Business value and planned account features.
- Language samples and access commitments.
- Planned customer and operator app sections without fake screens.
- Honest pre-launch FAQ.
- Closing call to action and footer navigation.
- Three tier advert encoding and connection aware selection.
- Claims register, translation review, bundle report and review package.

Gate: home page complete at 390px and 1440px, in all three languages and both themes, with every check passing and no invented claims.

## Stage 3: Content pages

Planned.

- Replace localized stubs with real travel, goods, operator, business, safety, about, contact, waitlist and legal pages.
- Add page specific media, metadata and structured data where it is truthful.
- Keep claims within the register and route unconfirmed items to the owner.

Gate: every public page is useful, localized, accessible and honest.

## Stage 4: Forms and frontend data boundaries

Planned.

- Waitlist, contact and operator pre-registration forms with server validation.
- Anti-spam, rate limits and privacy safe logging.
- API contract with mock data before backend integration.
- Clear consent and data minimization.

Gate: no sensitive data is collected without storage, retention and legal controls.

## Stage 5: Backend and marketplace controls

Planned.

- Authentication with verified email and secure cookies.
- Postgres with Row Level Security and server enforced permissions.
- Operator verification, bookings, payments, receipts and support.
- Webhook signature checks, audit logs and admin roles.

Gate: security review, threat model, payment and KYC review complete.

## Stage 6: Launch readiness

Planned.

- Launch city and corridor confirmed.
- Fees, commission, payouts, refunds and disputes published.
- Legal review and production monitoring.
- Performance, accessibility and support readiness on low-end devices.

Gate: owner and legal sign off, with every public claim Confirmed or clearly Planned.

## Decisions that can change the sequence

- A launch partner requirement.
- Payment provider availability.
- KYC provider and data residency.
- App store timing.
- Media licence delays.

Any change to the sequence is recorded in `docs/decisions/`.
