"use client";

import { useEffect } from "react";

/* The static host redirects "/" to "/en/" through .htaccess as well. This page
   covers npm run dev and static hosts that do not read .htaccess. A meta refresh
   works before JavaScript runs, and the effect handles the same redirect. */
export default function RootPage() {
  useEffect(() => {
    window.location.replace("/en/");
  }, []);

  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content="0; url=/en/" />
        <title>Pryvo Logistics</title>
      </head>
      <body>
        <main style={{ fontFamily: "system-ui, sans-serif", padding: "48px 24px" }}>
          <p>
            {/* This fallback must work before the Next.js router loads. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/en/">Continue to Pryvo Logistics</a>
          </p>
        </main>
      </body>
    </html>
  );
}
