# 0001: Static export for the pre-launch public site

## Status

Accepted on 2026-11-16.

## Context

The public site is marketing and information only. Real booking, payment and verification features need a backend, database and security controls that do not exist yet. The target production host is Apache shared hosting.

## Decision

Use Next.js with the App Router and static export. The production artifact is the `out` directory. Apache serves the files and handles redirects, security headers, compression and caching through `.htaccess`.

Do not add server actions, route handlers that require a running Node server, or server-only secrets to the public site in this phase.

## Consequences

The site is cheap to host, fast to serve and has no server attack surface for application code. Client side features are limited to progressive enhancement. Forms will need a separately reviewed API in a later stage. Static export also constrains image and dynamic route behaviour, so those limits are tested on every build.

## Links

`next.config.ts`, `public/.htaccess`, `DEPLOYMENT.md`, `ROADMAP.md`
