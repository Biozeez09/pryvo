# 0006: Free tooling policy

## Status

Accepted on 2026-11-17.

## Context

Pryvo is a starting company. The only planned spending is marketing and hosting the product live and reliably. New dependencies, services and workflows can quietly add monthly cost or a licence restriction that blocks commercial use. The team must know the cost and licence before a tool enters the repository.

## Decision

Use free and open source tools and services only until the team explicitly approves a paid tool. Before adding a dependency, service or workflow, record its cost today, licence and the trigger for paying in `docs/TOOLING_COSTS.md`. If a tool costs money, or its free tier restricts commercial use, use a free alternative or stop and ask the owner.

Paid hosting at Namecheap is already budgeted. Cloudflare free plan is planned and allowed because it permits commercial use. The paid Claude security review stays manual until budget allows, as recorded in `0007-rule-11-deferred.md`.

Every pull request carries a checkbox that confirms no paid tool was added without approval.

## Consequences

Cost and licence decisions stay visible in one file. Reviews are faster because the checklist is explicit. Some paid conveniences are unavailable, so the project uses the open source gitleaks CLI, Semgrep CLI, Lighthouse CI local reports and free GitHub Actions minutes. The cost table must be updated in the same pull request that adds a tool.

## Links

`docs/TOOLING_COSTS.md`, `docs/decisions/0007-rule-11-deferred.md`, `.github/pull_request_template.md`
