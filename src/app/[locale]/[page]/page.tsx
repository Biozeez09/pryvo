import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { AboutPage } from "@/components/pages/about-page";
import { BusinessesPage } from "@/components/pages/businesses-page";
import { ContactPage } from "@/components/pages/contact-page";
import { FaqPage } from "@/components/pages/faq-page";
import { HowItWorksPage } from "@/components/pages/how-it-works-page";
import { LegalPage } from "@/components/pages/legal-page";
import { OperatorsPage } from "@/components/pages/operators-page";
import { PlaceholderPage } from "@/components/pages/placeholder-page";
import { SafetyPage } from "@/components/pages/safety-page";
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

const pagesWithUniqueMeta = [
  "howItWorks",
  "safety",
  "about",
  "faq",
  "contact",
  "privacy",
  "terms",
] as const;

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
  const hasUniqueMeta = (pagesWithUniqueMeta as readonly string[]).includes(entry.key);
  const title = hasUniqueMeta ? tMeta(`pages.${entry.key}.title`) : tPages(`${entry.key}.title`);
  const description = hasUniqueMeta
    ? tMeta(`pages.${entry.key}.description`)
    : tPages(`${entry.key}.lead`);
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
    case "how-it-works":
      return <HowItWorksPage />;
    case "safety":
      return <SafetyPage />;
    case "about":
      return <AboutPage />;
    case "faq":
      return <FaqPage />;
    case "contact":
      return <ContactPage />;
    case "privacy":
      return <LegalPage page="privacy" />;
    case "terms":
      return <LegalPage page="terms" />;
    default:
      return <PlaceholderPage titleKey={entry.key} />;
  }
}
