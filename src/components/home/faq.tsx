import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { FaqHub, type FaqCategory, type FaqEntry } from "@/components/home/faq-hub";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";

const faqKeys = [
  "what",
  "live",
  "languages",
  "launch",
  "where",
  "cost",
  "fee",
  "payments",
  "verification",
  "tracking",
  "business",
  "join",
] as const;

const categoriesByKey: Record<(typeof faqKeys)[number], FaqCategory> = {
  what: "general",
  live: "general",
  languages: "general",
  launch: "general",
  where: "general",
  cost: "travellers",
  fee: "operators",
  payments: "travellers",
  verification: "operators",
  tracking: "travellers",
  business: "travellers",
  join: "operators",
};

export async function HomeFaq() {
  const t = await getTranslations("home.faq");

  const entries: FaqEntry[] = faqKeys.map((key, index) => ({
    id: key,
    index: String(index + 1).padStart(2, "0"),
    question: t(`items.${key}.question`),
    answer: t(`items.${key}.answer`),
    category: categoriesByKey[key],
  }));

  const categories = [
    { id: "all", label: t("categories.all") },
    { id: "general", label: t("categories.general") },
    { id: "travellers", label: t("categories.travellers") },
    { id: "operators", label: t("categories.operators") },
  ] as const;

  return (
    <Section id="faq" variant="alt" aria-labelledby="faq-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeading id="faq-title" title={t("title")} lead={t("lead")} />

            <div className="tile-card mt-8 rounded-[16px] p-5">
              <div className="flex items-center gap-2" aria-hidden="true">
                <RouteNode />
                <RouteLine className="flex-1" />
                <RouteNode live className="size-3" />
              </div>
              <h3 className="type-h3 text-text mt-5">{t("trust.title")}</h3>
              <p className="type-body text-muted mt-2 text-sm">{t("trust.body")}</p>

              <div className="mt-5 flex flex-col gap-2">
                <Link
                  href="/safety"
                  prefetch={false}
                  className="text-link type-body inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-medium hover:underline"
                >
                  {t("trust.safety")}
                  <ArrowUpRight className="rtl-flip size-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  prefetch={false}
                  className="text-link type-body inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-medium hover:underline"
                >
                  {t("trust.contact")}
                  <ArrowUpRight className="rtl-flip size-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <p className="type-body text-muted mt-5 border-t border-border pt-4 text-xs">
                {t("trust.routeNote")}
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delayMs={80}>
            <FaqHub
              entries={entries}
              categoryLabel={t("categoryLabel")}
              categories={categories}
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
