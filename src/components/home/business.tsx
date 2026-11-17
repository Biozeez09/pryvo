import { ArrowRight, Check, ReceiptText } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const checklist = ["one", "two", "three", "four"] as const;

export async function HomeBusiness() {
  const t = await getTranslations("home.business");

  return (
    <Section id="business" aria-labelledby="business-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading id="business-title" title={t("title")} lead={t("lead")} />
            <p className="type-body text-muted mt-6 flex gap-2 text-sm">
              <ReceiptText className="text-link mt-0.5 size-5 shrink-0" aria-hidden="true" />
              {t("planned")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">
                {t("primaryCta")}
                <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
              </Button>
              <Button href="/how-it-works" variant="outline">
                {t("secondaryCta")}
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="tile-card p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="type-h3 text-text" id="business-checklist-title">
                  {t("checklistLabel")}
                </h3>
                <span aria-hidden="true" className="text-accent">
                  <RouteNode live />
                </span>
              </div>
              <ul aria-labelledby="business-checklist-title" className="mt-6 space-y-4">
                {checklist.map((key) => (
                  <li key={key} className="type-body text-muted flex gap-3">
                    <span className="bg-accent/15 mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full">
                      <Check className="text-success size-4" aria-hidden="true" />
                    </span>
                    <span>{t(`checklist.${key}`)}</span>
                  </li>
                ))}
              </ul>
              <div aria-hidden="true" className="mt-8 flex items-center gap-3">
                <span className="bg-border h-1.5 w-1.5 rounded-full" />
                <RouteLine className="flex-1" />
                <span className="bg-accent h-2.5 w-2.5 rounded-full" />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
