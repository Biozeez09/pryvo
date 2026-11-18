# 0007: Rule 11 is manual until budget allows

## Status

Accepted on 2026-11-17.

## Context

Locked rule 11 says to run the claude-code-security-review check on every pull request. That action needs paid API credits read from the `CLAUDE_API_KEY` repository secret. Pryvo currently spends only on marketing and live hosting, so an automated paid security review on every pull request conflicts with the free tooling policy in `0006-free-tooling-policy.md`.

The wording of rule 11 in `AGENTS.md` and `docs/LOCKED_RULES.md` is locked and must not change. This decision changes only how the team satisfies it today.

## Decision

`.github/workflows/security-review.yml` runs only on `workflow_dispatch`. The owner triggers it when budget and the `CLAUDE_API_KEY` secret are available. Until then, every pull request runs free scanners (`npm audit`, Semgrep CLI, gitleaks CLI and Dependabot) and a human review. The manual trigger remains ready, so no code change is needed when credits are approved.

## Consequences

Rule 11 is not automated on every pull request today. This is an accepted exception and must be listed in every stage report until it is closed. The free scanners and human review reduce risk, but they do not replace the paid review. The repository owner must add `CLAUDE_API_KEY` before the manual workflow can run.

## Links

`AGENTS.md`, `docs/LOCKED_RULES.md`, `.github/workflows/security-review.yml`, `.github/workflows/semgrep.yml`, `.github/workflows/secret-scan.yml`
