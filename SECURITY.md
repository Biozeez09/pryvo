# Security

Pryvo is pre-launch. This document covers the static public website in this repository and states clearly which controls belong to later backend phases.

## Report a vulnerability

There is no public security email configured yet. Before launch, set a monitored security contact in `src/config/site.ts` and add it here. Do not open a public issue for a vulnerability.

TODO: add the security contact address.

## Controls applied in this phase

### Static export and secrets

- The production build is a static export. There is no Node process, no API route and no server action.
- No API secrets are present in this repository or in client code. Only `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_BASE_URL` and `NEXT_PUBLIC_USE_MOCK_API` may reach the browser. They are not secrets.
- `.env`, `.env.local` and every other `.env.*` file are ignored by Git. Only `.env.example` is committed.
- Production browser source maps are disabled and console calls are removed from the production build.

### Content Security Policy

`.htaccess` sets the policy below on Apache shared hosting:

```text
default-src 'self';
base-uri 'self';
form-action 'self';
frame-ancestors 'none';
object-src 'none';
img-src 'self' data:;
media-src 'self';
font-src 'self';
style-src 'self' 'unsafe-inline';
script-src 'self' 'unsafe-inline';
connect-src 'self';
frame-src https://www.youtube-nocookie.com;
manifest-src 'self';
worker-src 'self';
upgrade-insecure-requests
```

`frame-src` allows only the YouTube privacy enhanced player origin, which is needed when the advert media config is set to type `youtube`. The default advert type is `file`, so no frame loads until a visitor clicks the facade.

`connect-src 'self'` must include the API origin in Stage 4 when the public site starts calling authenticated endpoints. Keep that origin explicit, with no wildcard.

`unsafe-inline` is allowed for scripts and styles for these reasons:

1. Next.js emits inline bootstrap and streaming data scripts for hydration. A static export cannot set a fresh nonce per response because there is no server.
2. next-themes writes a small blocking inline script that sets the theme class before paint. This is what prevents a flash of the wrong theme.
3. The Organization JSON-LD block is an inline script. Its content is generated from static configuration and escaped with `safeJsonLd` in `src/lib/metadata.ts`.
4. Inline style attributes are used by the framework and by the reveal and theme setup. Tailwind CSS and next/font output is served from the same origin.

There is no `unsafe-eval`. Once the site moves to a host with a server, replace `unsafe-inline` with nonces or hashes. Before launch, replace the inline `script-src` allowance with hashes for the theme bootstrap and the JSON-LD block, and keep style hashes or a nonce for the framework output.

`connect-src` must be widened to the exact API origin when the backend is connected. Do not add a wildcard. Update the value in `.htaccess` and document it in the deployment checklist.

Cloudflare features that inject scripts, such as Rocket Loader, must stay off so the policy continues to work. See `DEPLOYMENT.md`.

### Transport and browser headers

`.htaccess` sets:

- Strict-Transport-Security with a one year max age and includeSubDomains
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy denying camera, microphone, geolocation, payment, USB, browsing topics and interest cohorts
- X-Frame-Options: DENY in addition to frame-ancestors
- X-Permitted-Cross-Domain-Policies: none
- HTTPS redirect, with a proxy header check for Cloudflare and cPanel SSL
- Directory listing disabled
- Dotfile access denied, except `/.well-known/` for AutoSSL
- Long lived immutable caching only for hashed `_next/static` assets
- HTML set to no-cache so a new deployment is picked up

HSTS with includeSubDomains is a commitment. Confirm that every Pryvo subdomain will use HTTPS before enabling preload, and remove includeSubDomains if that is not true.

### Browser storage

- No authentication token, session token or personal data is stored in `localStorage` or `sessionStorage`.
- The only stored values are the non-sensitive theme preference managed by next-themes and the language preference managed by the language switcher under the key `pryvo-locale`.
- Future authentication must use httpOnly, Secure, SameSite cookies set by the backend. This is not implemented in a static frontend and must not be faked.

### Cross-site scripting

- React escapes text by default. No raw HTML is rendered except the Organization JSON-LD block, which is built from static config and has angle brackets escaped.
- No user content is rendered in this phase. Forms are handled in Stage 4 against the API contract, and the backend must validate and escape again.
- The CSP restricts script and style sources as described above.

### Dependencies and review

- `npm audit --audit-level=high` runs in CI after the build.
- Dependabot checks npm and GitHub Actions weekly, with grouped minor and patch updates and a separate security group.
- `.github/workflows/security-review.yml` runs `anthropics/claude-code-security-review` only on `workflow_dispatch`. It needs paid API credits and reads `CLAUDE_API_KEY` from GitHub secrets only. The owner must add that secret before the manual check can run. See `docs/decisions/0007-rule-11-deferred.md`.
- Every pull request runs free scanners: `npm audit`, Semgrep CLI with six registry rulesets, gitleaks CLI with full history and redacted output, and Dependabot grouped updates. A human reviews every change. `.github/workflows/semgrep.yml` and `.github/workflows/secret-scan.yml` record these checks.
- The security review action is not hardened against prompt injection. Require approval for external contributors before workflows run on their pull requests.

## Backend rules for later phases

The following locked rules cannot be applied in a static frontend. They must be implemented and verified when the backend and admin exist.

| Rule                                                                    | Status and owner                                                                                                     |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 1. Row Level Security on every table with user data                     | Not applicable now. Backend and database phase. Must be enabled in addition to Laravel policies.                     |
| 2. Exact origin CORS, no wildcard                                       | Not applicable now. No API. The future API must allow only the exact Pryvo web origins.                              |
| 3. Parameterized SQL only                                               | Not applicable now. No database access.                                                                              |
| 4. Verify email before account activation                               | Not applicable now. No accounts.                                                                                     |
| 5. Tokens only in httpOnly, Secure, SameSite cookies                    | No tokens exist. Future auth must follow this rule.                                                                  |
| 6. Hide env files from Git                                              | Applied. `.gitignore` excludes all env files except `.env.example`.                                                  |
| 7. Validate inputs on client and server                                 | Client validation arrives in Stage 4. Server validation is a backend requirement and the server is the authority.    |
| 8. Protect admin routes with server auth and role checks                | No admin in this phase.                                                                                              |
| 9. Disable debugging in production                                      | Applied for the frontend. No production source maps and console calls are removed. Backend must set APP_DEBUG=false. |
| 10. Keep API secrets on the server                                      | Applied. No secrets in the frontend.                                                                                 |
| 11. Run the security review on every pull request                       | Accepted exception: manual `workflow_dispatch` only until credits are approved. Free scanners and human review run on every PR. See `docs/decisions/0007-rule-11-deferred.md`. |
| 12. Rate limit requests                                                 | Not applicable now. The backend must rate limit, with stricter limits on login, OTP and uploads.                     |
| 13. Validate uploads by content, size, private storage and random names | No uploads in this phase.                                                                                            |
| 14. Keep sensitive data out of logs                                     | No sensitive data is handled. Future logging must exclude NIN, passwords, tokens and documents.                      |
| 15. Hash passwords with Argon2id or bcrypt                              | No passwords in this phase.                                                                                          |
| 16. Verify webhook signatures                                           | No webhooks in this phase.                                                                                           |
| 17. Enforce permissions on the server                                   | No server permissions in this phase. Hiding a button is never security.                                              |
| 18. Block XSS, escape output, sanitize HTML, set CSP                    | Applied for the static site as described above. Backend rendering must also follow it.                               |
| 19. Keep dependencies updated and run audits                            | Applied through npm audit, Dependabot and CI. Composer audit will be added with the backend.                         |

## Hosting caveat

`.htaccess` is enforced by Apache. `npm run dev` and `npm run preview` do not apply these headers. Test the production headers against the real host before launch.
