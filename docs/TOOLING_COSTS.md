# Tooling costs and licences

This table records every tool and service used by the repository. It is maintained under `docs/decisions/0006-free-tooling-policy.md`. Add a row in the same pull request that adds a tool. Costs are checked on 2026-11-17.

| Tool or service            | Purpose                                  | Cost today                                   | Licence                                      | Trigger for paying                                         |
| -------------------------- | ---------------------------------------- | -------------------------------------------- | -------------------------------------------- | ---------------------------------------------------------- |
| Node.js                    | Build and test runtime                   | Free                                         | MIT                                          | None                                                       |
| npm                        | Package manager and scripts              | Free                                         | Artistic License 2.0                         | None                                                       |
| Next.js                    | React framework and static export        | Free                                         | MIT                                          | None for this project                                      |
| React and React DOM        | UI runtime                               | Free                                         | MIT                                          | None                                                       |
| TypeScript                 | Strict type checking                     | Free                                         | Apache 2.0                                   | None                                                       |
| Tailwind CSS               | Styling                                  | Free                                         | MIT                                          | None                                                       |
| next-intl                  | English, Hausa and Arabic routing        | Free                                         | MIT                                          | None                                                       |
| next-themes                | Light and dark mode                      | Free                                         | MIT                                          | None                                                       |
| lucide-react               | Icons                                    | Free                                         | ISC                                          | None                                                       |
| React Hook Form and Zod    | Forms and validation in Stage 4          | Free                                         | MIT                                          | None                                                       |
| Vitest and Testing Library | Unit and component tests                 | Free                                         | MIT                                          | None                                                       |
| Playwright                 | Browser tests and review screenshots     | Free                                         | Apache 2.0                                   | None for local and GitHub hosted browsers                  |
| axe core Playwright        | Accessibility checks                     | Free                                         | Apache 2.0                                   | None                                                       |
| ESLint                     | Linting                                  | Free                                         | MIT                                          | None                                                       |
| Prettier                   | Formatting                               | Free                                         | MIT                                          | None                                                       |
| serve                      | Local static preview and review server   | Free                                         | MIT                                          | None                                                       |
| ffmpeg                     | Local image and video optimisation       | Free                                         | LGPL 2.1 or later build used locally         | None for this project                                      |
| sharp                      | Local JPEG resize and metadata stripping | Free                                         | Apache 2.0                                   | None for this project                                      |
| GitHub Free                | Source control, issues and pull requests | Free, commercial use allowed                 | GitHub Terms of Service                      | More minutes or private repo seats beyond the free allowance |
| GitHub Actions             | CI checks                                | Free within GitHub Free minutes              | GitHub Terms of Service                      | Extra minutes after the free allowance                     |
| Dependabot                 | Weekly grouped dependency updates        | Free                                         | GitHub Terms of Service                      | None                                                       |
| gitleaks CLI               | Secret scanning in CI and locally        | Free                                         | MIT                                          | None                                                       |
| Semgrep CLI, open source   | Static analysis on PRs and main pushes   | Free open source engine, no platform account | LGPL 3.0 for Semgrep OSS                     | Paid platform features are not used                        |
| Lighthouse CI CLI          | Local mobile performance reports         | Free                                         | Apache 2.0                                   | None, reports stay local with no public upload             |
| Cloudflare free plan       | CDN and HTTPS in front of hosting        | Free, commercial use allowed, planned       | Cloudflare Terms of Service                  | Paid plan only if advanced features become necessary       |
| Namecheap shared hosting   | Domain and live static site              | Paid, already budgeted                       | Namecheap Terms of Service                   | Already in the hosting budget                              |
| Claude Code security review| Locked rule 11 review                    | Paid API credits, manual only               | Vendor terms                                 | When the owner approves credits and adds `CLAUDE_API_KEY`  |

## Notes

- The Semgrep CLI rulesets are `p/security-audit`, `p/owasp-top-ten`, `p/javascript`, `p/typescript`, `p/react` and `p/nextjs`. Only the free registry rulesets are used. No Semgrep platform account or token is required.
- gitleaks is downloaded as a pinned CLI binary in the workflow. The wrapper action is not used, so no licence gate is added.
- Lighthouse CI writes reports to `review/lighthouse/`. It does not upload to temporary public storage.
- Stage 3B reused the installed `sharp` and `ffmpeg` tools through `scripts/optimize-page-images.mjs`. No paid service and no new package was added for page hero images.
- No analytics, tracking, font CDN, image CDN or paid app service is used.
- Composer and Laravel tools belong to the backend phase and are not added here. Rule 19 requires `composer audit` when that phase starts.
