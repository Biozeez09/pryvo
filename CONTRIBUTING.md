# Contributing

Pryvo is a private, pre-launch project. Keep every change small, reviewable and consistent with the locked rules in `AGENTS.md`.

## Before you start

1. Read `AGENTS.md`, `docs/LOCKED_RULES.md`, `PRODUCT_VISION.md` and `ROADMAP.md`.
2. Check the current stage and stop at the agreed gate. Do not start the next stage without approval.
3. Work on a short branch from `main`, for example `stage/2b-home-sections` or `fix/faq-keyboard`.
4. Never commit `.env*` files, `media-source/`, `review/`, credentials, tokens or private keys.
5. Never rewrite or delete approved work without asking the owner.

## Commit style

Use Conventional Commits in the imperative mood:

```text
feat: add home operator section
fix: correct Arabic hero direction
docs: record media licence decision
test: cover FAQ keyboard controls
chore: group Dependabot updates
```

Keep each commit focused on one concern. Do not mix unrelated formatting with feature work.

## Pull requests

Open a pull request against `main`. The PR template asks for the stage, a summary, test evidence, screenshots for visual changes, and a check against the locked rules.

Before requesting review:

```bash
npm run lint
npm run typecheck
npm run test
npm run check:i18n
npm run check:dashes
npm run check:rules
npm run check:claims
npm run check:contrast
npm run build
npm run analyze:bundle
```

Run the Playwright suites that match the change:

```bash
npm run test:a11y-smoke
npm run test:hero
npm run test:interaction
```

The Claude Code security review workflow runs on every pull request. The repository must have the `CLAUDE_API_KEY` secret configured. If the workflow cannot run, do not merge until the owner has reviewed the security impact. The gitleaks workflow also runs on every pull request and on pushes to `main`.

## Copy and content

- Use plain language that a first-time or low-literacy visitor can follow.
- Do not invent statistics, dates, testimonials, partners, prices, fees, commission or launch locations.
- Add every new public home claim to `docs/CLAIMS_REGISTER.md` and run `npm run check:claims`.
- Mark unconfirmed product commitments as Planned or Needs owner decision.
- Do not use em dashes or en dashes in copy, comments, commits or documents.
- Do not use a badge or label on the hero.
- Use the supplied media or a clearly marked temporary asset. Never add fake people, fake app screens or unlicensed files.

## Accessibility

- Every interactive control must work with a keyboard and a screen reader.
- Preserve the visible focus ring and reduced motion behaviour.
- Meet WCAG AA contrast in light and dark mode.
- Test at 390px and 1440px, in English, Hausa and Arabic.

## Security

- Validate all input on the client and on the server when server features arrive.
- Keep secrets on the server. Never place them in `NEXT_PUBLIC_*` variables.
- Use parameterized SQL only. No string-built queries.
- Apply Row Level Security to every Postgres table that holds user data.
- Use httpOnly, Secure, SameSite cookies for tokens. Never use local storage or session storage for tokens.
- Verify webhook signatures before processing payment or KYC events.
- Report a suspected secret leak to the owner immediately. Do not copy the secret into an issue or pull request.

## Review package

Visual stages use:

```bash
npm run review:pack -- 2b
```

Attach or hand over the generated zip. Do not commit it. The pack must stay below 15 MB, exclude videos and secrets, and contain the stage report, file tree, check logs and screenshots.
