
PRYVO LOCKED RULES. Apply to every task. Do not skip any rule. Do not make mistakes.
If a rule conflicts with the task, stop and flag it. Do not work around it.
SECURITY
1. Enable RLS (Row Level Security) on every Postgres table holding user data, in addition to Laravel policies.
2. Tighten CORS: allow only the exact Pryvo web origins. No wildcard.
3. Use parameterized SQL queries only. No string-built queries.
4. Verify email addresses before an account becomes active.
5. Keep tokens out of localStorage and sessionStorage. Use httpOnly, Secure, SameSite cookies.
6. Hide .env files from Git. Commit only .env.example.
7. Validate all form inputs on the client and on the server. The server is the authority.
8. Protect admin routes with authentication and a role check, enforced on the server.
9. Disable debugging in production (APP_DEBUG=false, no stack traces shown to users).
10. Keep API secrets on the server only. Never in frontend code or public env variables.
11. Run the claude-code-security-review check on every pull request.
12. Rate limit requests, with stricter limits on login, OTP and upload endpoints.
13. Validate file uploads: check type by content, enforce size limits, use private storage and random filenames.
14. Keep sensitive data (NIN, passwords, tokens, documents) out of logs.
15. Hash passwords securely (Argon2id or bcrypt through Laravel Hash).
16. Verify webhook signatures (payments, KYC) before processing any webhook.
17. Enforce permissions on the server for every action. Hiding a button is never security.
18. Block cross-site scripting: escape output, sanitize any raw HTML, set a Content Security Policy.
19. Keep dependencies updated and run npm audit and composer audit.
DESIGN AND CONTENT
- No em dashes or en dashes anywhere (UI copy, content, comments, commit messages).
- No badge or label on the hero section.
- Restrained color: a neutral base with one primary accent. Extra colors only where they carry meaning, such as status.
- Unique, modern, attractive, clear and easy to navigate for every user, including first-time and low-literacy users: plain language, strong hierarchy, large tap targets, WCAG AA contrast, fast on low-end phones and slow networks.
- Use the supplied reference images and links for direction. Do not copy them.
PROCESS
- Frontend first, against mock data that follows the API contract. One stage at a time.
- Finish by listing files changed, how to run and test them, and any rule that could not be fully applied at this stage.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
