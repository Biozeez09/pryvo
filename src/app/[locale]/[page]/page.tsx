import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { BusinessesPage } from "@/components/pages/businesses-page";
import { OperatorsPage } from "@/components/pages/operators-page";
import { PlaceholderPage } from "@/components/pages/placeholder-page";
import { SendGoodsPage } from "@/components/pages/send-goods-page";
import { TravelPage } from "@/components/pages/travel-page";
import { isLocale, openGraphLocales } from "@/config/locales";
import { contentPages } from "@/config/nav";
import { routing } from "@/i18n/routing";
import { indexingRobots } from "@/lib/indexing";
import { canonicalPath, languageAlternates } from "@/lib/metadata";

type ContentPageProps = {
  params: Promise<{ locale: string; page: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return contentPages.map((page) => ({ page: page.slug }));
}

export async function generateMetadata({ params }: ContentPageProps): Promise<Metadata> {
  const { locale, page } = await params;
  const entry = contentPages.find((item) => item.slug === page);

  if (!isLocale(locale) || !entry) {
    return {};
  }

  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const tPages = await getTranslations({ locale, namespace: "pages" });
  const title = tPages(`${entry.key}.title`);
  const description = tPages(`${entry.key}.lead`);
  const canonical = canonicalPath(locale, page);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(page),
    },
    openGraph: {
      type: "website",
      siteName: tMeta("siteName"),
      title,
      description,
      url: canonical,
      locale: openGraphLocales[locale],
      alternateLocale: routing.locales
        .filter((item) => item !== locale)
        .map((item) => openGraphLocales[item]),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: indexingRobots,
  };
}

export default async function ContentPage({ params }: ContentPageProps) {
  const { locale, page } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const entry = contentPages.find((item) => item.slug === page);

  if (!entry) {
    notFound();
  }

  setRequestLocale(locale);

  switch (page) {
    case "operators":
      return <OperatorsPage />;
    case "travel":
      return <TravelPage />;
    case "send-goods":
      return <SendGoodsPage />;
    case "businesses":
      return <BusinessesPage />;
    default:
      return <PlaceholderPage titleKey={entry.key} />;
  }
}
