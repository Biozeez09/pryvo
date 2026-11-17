# Stage 2B home sections review

Stage 2B adds home sections 6 to 13, repository governance, claims tooling, ad tiering and bundle measurement. It is an additive pass on the approved Stage 2A correction baseline commit `7c5aae0` and stays within the static export and frontend-only scope.

The work is on branch `stage/2b-home-sections`. Stage 3 does not start until the owner replies `approved`.

Status: ready for design, engineering and owner review. The automated checks in section 1 pass. Media licences, advert captions, native translation review and legal review remain production blockers, not review blockers.

## 1. Checks

| Check              | Command                        | Result | Evidence                                                                 |
| ------------------ | ------------------------------ | ------ | ------------------------------------------------------------------------ |
| Lint               | `npm run lint`                 | PASS   | ESLint completed with no errors or warnings                              |
| Typecheck          | `npm run typecheck`            | PASS   | `tsc --noEmit` completed with no errors                                  |
| Unit tests         | `npm test`                     | PASS   | 4 files, 11 tests, including the claims coverage test                    |
| Translation parity | `npm run check:i18n`           | PASS   | 304 keys in each of en, ha and ar                                        |
| Dash rule          | `npm run check:dashes`         | PASS   | No en or em dashes in project copy. One vendor managed block is skipped. |
| Locked rules       | `npm run check:rules`          | PASS   | 19 security rules and 7 design and process rules found in `AGENTS.md`    |
| Claims register    | `npm run check:claims`         | PASS   | 168 home claims are registered                                           |
| Contrast           | `npm run check:contrast`       | PASS   | 79 token pairs plus the 3 hero accent tiers                              |
| Production build   | `npm run build`                | PASS   | Complete static export: 49 HTML files, 50 routes in the Next.js report     |
| Dependency audit   | `npm audit --audit-level=high` | PASS   | 0 vulnerabilities                                                        |
| Accessibility      | `npm run test:a11y-smoke`      | PASS   | 28 of 28 axe WCAG AA runs                                                |
| Hero behaviour     | `npm run test:hero`            | PASS   | 3 of 3 Playwright Chromium cases                                         |
| Pointer and FAQ    | `npm run test:interaction`     | PASS   | 9 of 9 Playwright Chromium cases                                         |
| Local secret scan  | `gitleaks detect`              | N/A    | CLI is not installed locally. The GitHub workflow runs the scan.         |

The Playwright configs start the built static export with `serve` when `PLAYWRIGHT_BASE_URL` is not set. Build before running them. The earlier flaky runs came from a shared background server that stopped between tests; each suite now owns its server.

The accessibility run covers 12 locale, theme and viewport combinations, plus the Stage 2B sections and the film and footer. There was no axe violation.

## 2. PART 0 repository governance

| Item                    | File                                     | State                                                                                   |
| ----------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| Pull request template   | `.github/pull_request_template.md`       | Includes the Stage checklist, security review, test evidence and claims review           |
| Code owners             | `.github/CODEOWNERS`                     | Provisional `@biozeez`; owner must confirm the handle                                   |
| Dependabot              | `.github/dependabot.yml`                 | Grouped weekly npm and GitHub Actions updates                                           |
| Issue templates         | `.github/ISSUE_TEMPLATE/`                | Bug and feature request forms                                                            |
| Line endings            | `.gitattributes`                         | Normalizes text to LF and marks common binary media                                     |
| Contributing guide      | `CONTRIBUTING.md`                        | Branch, commit, test and review process                                                 |
| Package metadata        | `package.json`                           | `private: true`, `UNLICENSED`; the MIT `LICENSE` file was removed                       |
| Secret scan             | `.github/workflows/secret-scan.yml`      | Open source gitleaks action on pull requests, main pushes and manual runs               |
| Security review         | `.github/workflows/security-review.yml`  | `anthropics/claude-code-security-review` on every pull request                          |
| Product direction       | `PRODUCT_VISION.md`                      | Product, audience, trust model and non-goals                                            |
| Delivery plan           | `ROADMAP.md`                             | Stage sequence and launch gates                                                         |
| Decisions               | `docs/decisions/0001` to `0005`          | Static frontend first, claims discipline, media slots, accessible disclosures, ad tiers  |
| Claims register         | `docs/CLAIMS_REGISTER.md`                | Generated inventory with owner status for every public claim                            |
| Claims generator        | `scripts/build-claims-register.mjs`      | Regenerates the register from `messages/en.json`                                        |
| Claims check            | `scripts/check-claims.mjs`               | Fails when a home claim has no register entry                                           |
| Claims unit test        | `src/lib/home-claims.test.ts`            | Asserts every home marketing claim has a claims register entry                          |
| CI                      | `.github/workflows/ci.yml`               | Runs rules, lint, typecheck, unit tests, i18n, dashes, claims, contrast, build and audit |

Rule 11 is automated by `.github/workflows/security-review.yml`. The repository owner must add the `CLAUDE_API_KEY` repository secret before that workflow can pass. The secret is not stored in the repository or the review package.

The earlier Stage 2A reviews were corrected so they no longer say rule 11 is manual.

## 3. Sections 6 to 13

All section ids are unique and every footer section link resolves to an existing id. Each section has one `h2` through `SectionHeading` and an `aria-labelledby` pointing at it. The hero keeps the only `h1`.

| Stage | Id          | Surface         | Content and actions                                                                                       |
| ----- | ----------- | --------------- | --------------------------------------------------------------------------------------------------------- |
| 6     | `seats`     | Default         | Traveller and operator columns, decorative seat grid, route line and legend. Accent and Outline buttons. |
| 7     | `operators` | Alternate       | Planned operator benefits, three-step route with a live dot, dashboard preview and operator type list.    |
| 8     | `business`  | Default         | Business checklist, Planned note for invoicing and account management, Primary and Outline buttons.       |
| 9     | `languages` | Surface         | English, Hausa and Arabic cards with native scripts, sample headlines, direction labels and access notes. |
| 10    | `app`       | Default, glow   | Customer and operator CSS phone outlines. No fake screens, store badges or numbers.                       |
| 11    | `faq`       | Alternate       | Eight questions in a closed-by-default accessible accordion. No FAQ structured data.                      |
| 12    | `cta`       | Brand           | Dark navy band, corridor texture and a faint route line. Primary and Accent buttons.                      |
| 13    | Footer      | Dark footer     | Section navigation for all home sections, legal and company links. The smaller logo is kept.              |

### Section 6, seats

The left column has the heading, lead and two actions. The right column is a decorative seat preview with a route line and a live end node. The seat grid is `aria-hidden` and the preview has one text description through `role="img"`. The two columns below cover travellers and operators. There are no prices and no invented seat counts.

Actions: Accent to `/operator-preregistration`, Outline to `/waitlist`.

### Section 7, operators

The section describes planned operator benefits rather than live earnings. The dashboard is a CSS outline without figures. The route has three steps and a live dot on the first step. The operator types are drivers, couriers, haulage and small fleet operators. The Planned note makes clear that the dashboard is not live.

Actions: Accent to `/operator-preregistration`, Outline to `/safety`.

### Section 8, business

The checklist covers staff travel, business trips and moving stock. Invoicing and dedicated account management are marked Planned. The section does not promise a feature that is already live.

Actions: Primary to `/contact`, Outline to `/how-it-works`.

### Section 9, languages

The cards use the native names `English`, `Hausa` and `العربية`, with `lang` and `dir` set per card. Arabic runs right to left. Each card is a link to the matching locale home. The section also states three access commitments: plain language, correct direction and keyboard access. Draft sample headlines are recorded in `docs/TRANSLATION_REVIEW.md`.

The Hausa review note keeps the point that `aika` means send. Reviewers must choose the best verb for `Move`.

### Section 10, app

The two phone outlines are built from CSS primitives, not screenshots or invented app screens. The section has no store badges and no numbers. The status line says the app is planned.

Actions: Primary to `/waitlist`, Accent to `/operator-preregistration`.

### Section 11, FAQ

The accordion is closed by default. Each question is a native button with `aria-expanded` and `aria-controls`. Each panel is a labelled region. Arrow keys, Home, End, Enter and Space work. Hover and focus change the question surface. Reduced motion removes the open and close transition. The eight questions cover launch, first location, cost, payments, verification, tracking, business invoicing and joining as an operator. Answers are honest about what is not decided. There is no FAQ structured data because the answers contain plans and open owner decisions.

### Section 12, CTA

The band uses the brand navy, corridor texture and a faint route line behind the content. Text and button contrast pass in both themes.

Actions: Primary to `/waitlist`, Accent to `/operator-preregistration`.

### Section 13, footer and reachability

`homeSectionLinks` in `src/config/nav.ts` lists all 11 home sections. A built HTML check found all 11 ids and all 11 footer links. The footer logo stays at 116px on desktop and 104px on mobile.

## 4. Accessibility, responsive and motion

- One `h1` on the home page. Every major section has one `h2` and `aria-labelledby`.
- Landmarks and list semantics are preserved. Decorative art is `aria-hidden` or grouped behind a single labelled `role="img"`.
- The accordion is usable with a mouse, touch and keyboard. Focus is visible. Panels are labelled regions.
- Arabic uses RTL layout, logical spacing and mirrored arrows. Language cards set `lang` and `dir` on their own text.
- Light and dark themes are covered at 390px and 1440px by axe and by screenshots.
- `motion-reduce` removes the accordion transition and other non-essential motion. The reduced motion hero shows the poster and a Play button.
- Header and button hover states keep their focus-visible equivalents.
- Contrast checks cover 79 token pairs across both themes plus the hero accent words.

## 5. Internationalization

- `messages/en.json`, `messages/ha.json` and `messages/ar.json` have 304 keys each.
- Stage 2B copy is translated for all three locales. No English fallback is used in the new sections.
- Arabic text is marked RTL and is not forced into left aligned layouts.
- `docs/TRANSLATION_REVIEW.md` records draft headlines and review notes for native speakers.
- Native Hausa and Arabic review is still required before launch. Legal review of public claims is also required.

## 6. Claims

`docs/CLAIMS_REGISTER.md` has 187 registered claims. `check:claims` verifies the 168 home claims, and `src/lib/home-claims.test.ts` fails when a home marketing claim has no entry.

| Status                | Count |
| --------------------- | ----- |
| Published             | 37    |
| Planned               | 124   |
| Needs owner decision  | 23    |
| Draft translation     | 3     |

The register marks every fee, commission, payout, verification, launch location, invoicing, account management and founding partner claim that the owner has not confirmed.

Owner decisions still needed:

- Launch city, corridor and sequence.
- Fare, fee, commission and payout model.
- Verification evidence and approval steps.
- Refund, cancellation and dispute rules.
- Founding Partner Programme benefits and duration.
- Business invoicing and account management scope.
- Hero and advert media licence, source URL, contributor and model release.
- Legal review of privacy, terms and marketplace obligations.

## 7. Bundle analysis

The analyzer reads the JavaScript referenced by the built home page, not the whole static export.

| Measure            | Before Stage 2B | After Stage 2B |
| ------------------ | --------------- | -------------- |
| Home JS gzip       | 212,299 B       | 210,582 B      |
| Home JS raw        | not recorded    | 660.5 KB       |
| Chunks             | 11              | 11             |
| Budget             | 150 KB          | 150 KB         |
| Budget result      | Over            | Over           |

The home first load fell by 1,717 B gzip, about 0.8 percent. It is 205.6 KiB, or 56,982 B above a 150 KiB target, about 37 percent over.

Top five gzip contributors:

| Chunk                 | Gzip    | Share | Raw     |
| --------------------- | ------- | ----- | ------- |
| `092r-mewpaf3q.js`    | 69.8 KB | 34.0% | 223.7 KB |
| `3hcg696yt7n09.js`    | 44.2 KB | 21.5% | 161.0 KB |
| `0cz1d0mv5g_q7.js`    | 38.6 KB | 18.8% | 110.0 KB |
| `40g4l7e50gedl.js`    | 13.2 KB | 6.4%  | 42.5 KB  |
| `0ksciq39tk7i7.js`    | 9.8 KB  | 4.8%  | 26.1 KB  |

Work done:

- Brand only media left the client catalogue so the home client bundle no longer carries unused page media.
- `VideoPlayer` is loaded through a client-only dynamic boundary, so the film controls are not part of the first home load.
- Media query values moved into a small module that both the server and client can use.

The remaining large chunks are framework and polyfill code. Reaching 150 KB would require removing a framework capability or a required interaction. That is not reasonable in this stage, so the target is reported as missed rather than hidden.

Run `npm run analyze:bundle` after a build to reproduce the table.

## 8. Advert tiers

The advert optimizer writes three tiers in MP4 and WebM. Every output is below its target. The source is never upscaled: each tier uses `fitWithin` against the source dimensions.

| Tier | Dimensions | MP4 bytes | WebM bytes | Target bytes | Result |
| ---- | ---------- | --------- | ---------- | ------------ | ------ |
| 1080 | 1920x1080  | 5,433,461 | 6,089,235  | 6,291,456    | PASS   |
| 720  | 1280x720   | 3,084,336 | 3,435,274  | 3,670,016    | PASS   |
| 540  | 960x540    | 1,876,098 | 2,074,367  | 2,306,867    | PASS   |
| Poster | 1920x1080 | 293,626  | n/a        | 307,200      | PASS   |

Encode settings:

- MP4 uses H.264, `slow` preset, CRF 23, a capped max rate derived from the tier target, `+faststart`, and AAC audio at 96 kbps when audio exists.
- WebM uses VP9, CRF 34, a capped max rate, row multi-threading and Opus audio at 80 kbps when audio exists.
- The bitrate ceiling leaves room for the audio track and container overhead under each target.

Selection logic in `VideoPlayer`:

- Data Saver, `slow-2g` or `2g` uses the 540 tier.
- `3g` uses 540 below 768px and 720 above it.
- Otherwise the viewport selects 540 below 640px, 720 below 1024px, and 1080 above that.
- The choice updates on resize and connection change.

`src/config/media.generated.json` records the exact files and bytes. `scripts/optimize-hero-media.mjs` regenerates the media after the source file is placed in `media-source/`.

## 9. Media and translation blockers

- Hero source licence, source URL, contributor and model release are not recorded. `docs/LICENSES.md` must be complete before production approval.
- Advert source licence, source URL, contributor and model release are not recorded.
- English, Hausa and Arabic advert captions are not supplied. The player keeps captions unavailable rather than inventing them.
- The hero and advert remain TEMP slots where `docs/MEDIA_TODO.md` says so. They use existing motion clips and no fake people or photos were added.
- Native Hausa and Arabic review is outstanding.
- Legal review of privacy, terms and marketplace claims is outstanding.
- The header logo subtitle is soft at 1x. Vector artwork or a simplified lockup is recommended.

## 10. Security and locked rules

- No secrets, `.env` files, `media-source/` or `review/` content are committed.
- The static site has no application server, so RLS, API CORS, login rate limits, upload validation, webhook signature checks, password hashing and admin route guards do not exist yet. They remain required in the server stages where those surfaces are added.
- Rule 11 is automated by `.github/workflows/security-review.yml`. The owner must add `CLAUDE_API_KEY` as a GitHub repository secret.
- `.github/workflows/secret-scan.yml` runs gitleaks with full history on pull requests and main pushes. Local gitleaks was not available, so the workflow is the automated control.
- No third party scripts, analytics or remote fonts were added to the home page.
- The film keeps private, local media, captions, controls, keyboard access, `preload="none"`, a poster and a transcript.

## 11. How to run and test

```bash
npm ci
npm run build
npm run test:a11y-smoke
npm run test:hero
npm run test:interaction
npm run check:rules
npm run check:dashes
npm run check:i18n
npm run check:contrast
npm run check:claims
npm test
npm run analyze:bundle
npm run review:pack -- 2b
```

The Playwright suites use the static export in `out`. Run `npm run build` first. They start `serve` on port 3000 unless `PLAYWRIGHT_BASE_URL` points at another server.

The review package writes `review/stage-2b-review.zip` with this report, the file tree, the changed file list, key files, raw check logs, the bundle summary and JPEG quality 60 screenshots. Videos, secrets, `media-source/` and the review folder itself are excluded.

## 12. Files changed

The full list is in `changed-files.txt` inside the review package. The main groups are:

- Governance: `.github`, `.gitattributes`, `CONTRIBUTING.md`, `PRODUCT_VISION.md`, `ROADMAP.md`, `docs/decisions`, `package.json`, `README.md`, `SECURITY.md`.
- Home UI: `src/app/[locale]/page.tsx`, `src/components/home/*`, `src/components/ui/accordion.tsx`, `src/components/layout/*`, `src/config/nav.ts`, `src/config/media.ts`, `src/config/brand-media.ts`, `src/config/hero-media-query.ts`.
- Content: `messages/en.json`, `messages/ha.json`, `messages/ar.json`, `docs/TRANSLATION_REVIEW.md`, `docs/CLAIMS_REGISTER.md`.
- Media: `scripts/optimize-hero-media.mjs`, `src/config/media.generated.json`, advert 1080, 720 and 540 files.
- Tests and tools: `e2e/a11y-smoke.spec.ts`, `e2e/hero.spec.ts`, `e2e/interaction.spec.ts`, `src/lib/home-claims.test.ts`, `scripts/analyze-bundle.mjs`, `scripts/check-claims.mjs`, `scripts/build-claims-register.mjs`, `scripts/review-pack.mjs`.

## 13. Rules that could not be fully applied

- The 150 KB home JavaScript target is not met. The remaining weight is framework and polyfill code. Removing it would remove required capability.
- `CLAUDE_API_KEY` is not configured in this environment. The security review workflow is automated, but the repository owner must add the secret.
- Local gitleaks was not available. The GitHub secret scan workflow is configured and runs in CI.
- The Next.js managed block in `AGENTS.md` still contains em dashes because `next dev` rewrites it. `check:dashes` skips that block and prints the exception.
- Hero and advert licence records, source URLs, contributors and model releases are outstanding.
- Advert captions in English, Hausa and Arabic are outstanding.
- Native Hausa and Arabic review and legal review are outstanding.
- The header logo subtitle is soft at 1x.
- JPEG screenshots were captured, but this environment cannot inspect images visually. A human reviewer should confirm spacing, crop and direction.
- CODEOWNERS uses `@biozeez` provisionally. The owner should confirm or replace the handle.
