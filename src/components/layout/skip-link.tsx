"use client";

import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("common");

  return (
    <a
      href="#main-content"
      className="focus:rounded-control focus:bg-bg focus:font-heading focus:text-text focus:shadow-raised sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:px-4 focus:py-3 focus:text-base focus:font-medium"
    >
      {t("skipToContent")}
    </a>
  );
}
