import { ArrowRight, BadgeCheck, CheckCheck, LayoutDashboard, Wallet } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const benefitIcons = [Wallet, CheckCheck, LayoutDashboard] as const;
const operatorTypes = [
  "busOperators",
  "shuttleVans",
  "keke",
  "taxi",
  "dispatch",
  "truckOwners",
  "smallLogistics",
] as const;
const stepKeys = ["register", "verify", "start"] as const;

export async function HomeOperators() {
  const t = await getTranslations("home.operators");

  const benefits = ["earn", "control", "onePlace"] as const;

  return (
    <Section id="operators" variant="alt" aria-labelledby="operators-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeading id="operators-title" title={t("title")} lead={t("lead")} />
          </Reveal>
          <Reveal className="lg:col-span-5" delayMs={80}>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button href="/operator-preregistration" variant="accent">
                {t("primaryCta")}
                <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
              </Button>
              <Button href="/safety" variant="outline">
                {t("secondaryCta")}
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-3">
              {benefits.map((key, index) => {
                const Icon = benefitIcons[index] ?? Wallet;
                return (
                  <div key={key} className="tile-card h-full p-5">
                    <IconTile icon={Icon} tone={index === 0 ? "accent" : "default"} />
                    <h3 className="type-h3 text-text mt-4">{t(`benefits.${key}.title`)}</h3>
                    <p className="type-body text-muted mt-2 text-sm">{t(`benefits.${key}.body`)}</p>
                  </div>
                );
              })}
            </div>

            <div className="tile-card mt-6 p-6 md:p-7">
              <h3 className="type-h3 text-text">{t("stepsLabel")}</h3>
              <ol className="relative mt-6 space-y-6">
                <span
                  aria-hidden="true"
                  className="bg-border absolute start-[5px] top-2 bottom-2 w-px"
                />
                {stepKeys.map((key, index) => (
                  <li key={key} className="relative flex gap-4">
                    <span className="relative z-10 mt-1">
                      <RouteNode live={index === 0} />
                    </span>
                    <div>
                      <h4 className="type-h3 text-text">{t(`steps.${key}.title`)}</h4>
                      <p className="type-body text-muted mt-1 text-sm">{t(`steps.${key}.body`)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delayMs={120}>
            <div className="tile-card h-full p-5 md:p-6">
              <div role="img" aria-label={t("dashboardLabel")} className="h-full">
                <div
                  aria-hidden="true"
                  className="border-border bg-surface flex h-full min-h-[320px] flex-col rounded-[18px] border p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-text/15 h-2.5 w-24 rounded-full" />
                    <span className="border-border size-8 rounded-full border" />
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {(["earnings", "bookings", "reviews"] as const).map((key) => (
                      <div key={key} className="border-border bg-bg rounded-xl border p-2.5">
                        <p className="type-body text-muted text-[11px]">{t(`dashboard.${key}`)}</p>
                        <span className="bg-accent/35 mt-2 block h-2 w-10 rounded-full" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-2">
                    {[0, 1, 2].map((item) => (
                      <div
                        key={item}
                        className="border-border bg-bg flex items-center gap-3 rounded-xl border p-3"
                      >
                        <span className="bg-raised size-8 rounded-full" />
                        <span className="flex-1 space-y-1.5">
                          <span className="bg-text/15 block h-2 w-3/4 rounded-full" />
                          <span className="bg-text/10 block h-2 w-1/2 rounded-full" />
                        </span>
                        <span className="bg-accent/40 h-2 w-8 rounded-full" />
                      </div>
                    ))}
                  </div>
                  <div className="border-border mt-auto flex items-end gap-1.5 border-t pt-4">
                    {[40, 62, 45, 80, 55, 72, 90].map((height, index) => (
                      <span
                        key={index}
                        className="bg-brand-secondary/35 w-full rounded-t-sm"
                        style={{ height: `${height * 0.42}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="type-body text-muted mt-4 flex gap-2 text-sm">
                <BadgeCheck className="text-success mt-0.5 size-5 shrink-0" aria-hidden="true" />
                {t("planned")}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10">
          <h3 className="type-h3 text-text">{t("typesTitle")}</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {operatorTypes.map((key) => (
              <li
                key={key}
                className="border-border bg-bg type-body text-muted rounded-full border px-4 py-2 text-sm"
              >
                {t(`types.${key}`)}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
