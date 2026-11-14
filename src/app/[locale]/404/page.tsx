import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { NotFoundContent } from "@/components/pages/not-found-content";

type NotFoundPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: NotFoundPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: t("notFound.title"),
    description: t("notFound.description"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function NotFoundPage({ params }: NotFoundPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <NotFoundContent />;
}
