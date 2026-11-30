import type { AbstractIntlMessages } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

import "../globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { RouteProgress } from "@/components/layout/route-progress";
import { SkipLink } from "@/components/layout/skip-link";
import { cairo, notoSans, poppins, spaceGrotesk } from "@/config/fonts";
import { isLocale, localeDirections, openGraphLocales } from "@/config/locales";
import { media } from "@/config/media";
import { hasValue, siteConfig } from "@/config/site";
import { routing } from "@/i18n/routing";
import { indexingRobots } from "@/lib/indexing";
import { languageAlternates, safeJsonLd } from "@/lib/metadata";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#071427" },
  ],
};

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("home.title");
  const description = t("home.description");
  const canonical = `/${locale}/`;
  const alternateLocales = routing.locales
    .filter((item) => item !== locale)
    .map((item) => openGraphLocales[item]);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${t("siteName")}`,
    },
    description,
    applicationName: t("siteName"),
    category: "transportation",
    alternates: {
      canonical,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      title,
      description,
      url: canonical,
      locale: openGraphLocales[locale],
      alternateLocale: alternateLocales,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: indexingRobots,
    manifest: "/site.webmanifest",
    icons: {
      icon: [
        {
          url: media.logos.favicon.src,
          type: "image/x-icon",
          sizes: "16x16 32x32 48x48",
        },
        {
          url: media.logos.icon192.src,
          type: "image/png",
          sizes: "192x192",
        },
        {
          url: media.logos.icon512.src,
          type: "image/png",
          sizes: "512x512",
        },
      ],
      shortcut: media.logos.favicon.src,
      apple: [
        {
          url: media.logos.appleTouch.src,
          type: "image/png",
          sizes: "180x180",
        },
      ],
    },
    formatDetection: {
      telephone: false,
      address: false,
      email: false,
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "meta" });
  const clientMessages: AbstractIntlMessages = {
    common: messages.common ?? {},
    nav: messages.nav ?? {},
    hero: messages.hero ?? {},
    media: messages.media ?? {},
    film: messages.film ?? {},
  };

  const sameAs = Object.values(siteConfig.social).filter(hasValue);
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${media.logos.icon512.src}`,
    description: t("home.description"),
    areaServed: "Nigeria",
    knowsLanguage: ["en", "ha", "ar"],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <html
      lang={locale}
      dir={localeDirections[locale]}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${poppins.variable} ${spaceGrotesk.variable} ${cairo.variable} ${notoSans.variable}`}
    >
      <head>
        <script src="/locale-redirect.js" defer />
      </head>
      <body
        suppressHydrationWarning
        className="bg-bg font-body text-text min-h-svh antialiased"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider locale={locale} messages={clientMessages} timeZone="Africa/Lagos">
            <SkipLink />
            <RouteProgress />
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
        {/* safeJsonLd escapes "<" so this JSON cannot close the script tag. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // nosemgrep: typescript.react.security.audit.react-dangerouslysetinnerhtml.react-dangerouslysetinnerhtml
            __html: safeJsonLd(organization),
          }}
        />
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </body>
    </html>
  );
}
