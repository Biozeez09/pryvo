# Deployment

The site is a static Next.js export. It is designed for Apache shared hosting with cPanel and a domain managed at Namecheap. There is no Node server in production.

## 1. Preflight

1. Set `NEXT_PUBLIC_SITE_URL` to the live URL, including the scheme and without a trailing slash. Example: `https://www.pryvo.com`.
2. Set `NEXT_PUBLIC_USE_MOCK_API=true` until the backend is ready.
3. Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` for every pre-launch build. It defaults to false when unset. With false, every page emits `noindex`, `robots.txt` disallows all paths and `sitemap.xml` is empty. Set it to `true` only at public launch, after the owner approves the copy, legal review and final media.
4. Confirm the domain DNS points to the hosting account.
5. Confirm AutoSSL or the purchased SSL certificate is active.
6. Confirm the Apache modules `mod_rewrite`, `mod_headers`, `mod_deflate`, `mod_mime` and, where available, `mod_brotli` are enabled.

## 2. Build

```bash
npm ci
npm run check:i18n
npm run check:dashes
npm run lint
npm run typecheck
npm run test
npm run build
```

The static site is written to `out`.

Verify locally:

```bash
npm run preview
```

Open `http://localhost:3000/en/` or the URL printed by the preview server. The preview server does not apply `.htaccess` headers, so test headers on the real host.

## 3. What to upload

Upload the contents of `out` to `public_html`. This includes:

- `index.html`
- `.htaccess`
- `en/`, `ha/`, `ar/`
- `_next/`
- `images/`
- `media/` when media slots are filled
- `locale-redirect.js`
- `robots.txt`
- `sitemap.xml`

Do not upload the `out` folder itself as a nested directory. The files must sit directly in `public_html`.

## 4. Namecheap cPanel upload

1. Sign in to cPanel.
2. Open File Manager.
3. Enter `public_html`.
4. Remove the default `index.html` or placeholder page if one exists, but keep any mail or system folders that the host created.
5. Zip the contents of `out` locally and upload the zip. Extract it in `public_html`.
6. Enable hidden files in File Manager and confirm `.htaccess` is present.
7. Check file permissions. Files should be `644`, directories `755`. Do not use `777`.
8. Visit `https://your-domain.example/`. It must redirect to `/en/` over HTTPS.
9. Visit `/en/`, `/ha/`, `/ar/`, a nested page such as `/en/travel/`, and a deliberate missing path. The last should show the custom 404.
10. Test with the browser developer tools: HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and compression must be present on HTML and assets.

## 5. Updates

Hashed files under `_next/static` are immutable and cached for a year. HTML is not cached.

Safe update sequence:

1. Build and verify locally.
2. Upload the new `en`, `ha`, `ar`, `_next`, `images`, `media`, `robots.txt` and `sitemap.xml` content.
3. Upload the new `.htaccess` if it changed.
4. Remove old `_next/static` folders that are no longer referenced if disk space matters. Keep the current deployment until the new one is verified.
5. Purge Cloudflare cache for HTML if Cloudflare caching is enabled.

Never reuse an old media filename for new content without changing the path. Static media is cached for 30 days. Add a version suffix when replacing a file.

## 6. Apache requirements

If the site returns a 500 error after upload:

- Some hosts disallow `Options` in `.htaccess`. Remove `Options -Indexes -MultiViews` and use the cPanel setting to disable directory listing instead.
- Confirm `mod_headers` and `mod_rewrite` are enabled.
- Confirm the host allows `Header` and `RewriteRule` directives in `.htaccess`.
- Check the cPanel error log. Do not disable HTTPS or security headers to work around a module problem.

The custom 404 points to `/en/404/index.html`. Confirm that file exists in the upload.

## 7. Cloudflare

Cloudflare can front the shared host, but configure it carefully:

- SSL mode: Full (strict).
- Always Use HTTPS: on.
- Automatic HTTPS Rewrites: on.
- Brotli: on.
- Rocket Loader: off. It rewrites and delays scripts and can break hydration or the CSP.
- Email Address Obfuscation: off. It injects scripts and conflicts with the strict policy.
- Web Analytics and any script injection feature: off in this phase. The project has no analytics by design.
- Cache rule: bypass cache for HTML, cache `_next/static` and media for a long time.
- Do not enable Development Mode for normal use.
- If a proxy adds a CSP or rewrites headers, verify the final response headers.

When the backend is connected, update `connect-src` in `.htaccess` to the exact API origin. Do not use a wildcard.

## 8. Portability

The export in `out` can be served by any static host. Moving to Vercel or a Node host later does not require a rewrite:

- Keep the same `NEXT_PUBLIC_SITE_URL`.
- Keep trailing slash routes.
- Move the security header rules to the new host if it does not read `.htaccess`.
- Recreate the root redirect and 404 handling on the new host.

## 9. Rollback

Keep the previous build zip. To roll back:

1. Restore the previous `_next` folder and locale folders.
2. Restore the previous `.htaccess` if it changed.
3. Keep the previous media files.
4. Purge HTML cache at Cloudflare if it is in use.
