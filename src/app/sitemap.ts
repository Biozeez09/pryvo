import type { MetadataRoute } from "next";

import { locales } from "@/config/locales";
import { sitemapRoutes } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { allowIndexing } from "@/lib/indexing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) {
    return [];
  }

  const buildDate = new Date();

  return sitemapRoutes.flatMap((route) => {
    const suffix = route.length > 0 ? `${route}/` : "";
    const languages = Object.fromEntries(
      locales.map((locale) => [locale, `${siteConfig.url}/${locale}/${suffix}`]),
    );

    return locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}/${suffix}`,
      lastModified: buildDate,
      changeFrequency: route.length === 0 ? "weekly" : "monthly",
      priority: route.length === 0 ? 1 : 0.7,
      alternates: {
        languages: {
          ...languages,
          "x-default": `${siteConfig.url}/en/${suffix}`,
        },
      },
    }));
  });
}
