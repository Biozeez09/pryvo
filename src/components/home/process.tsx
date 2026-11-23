import { ArrowRight, BadgeCheck, Check, HeartHandshake, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";

export async function HomeProcess() {
  const t = await getTranslations("home.process");

  const steps = ["verify", "match", "track", "settle"] as const;
  const pillars = [
    { key: "reliable", icon: BadgeCheck },
    { key: "confident", icon: HeartHandshake },
    { key: "trustworthy", icon: ShieldCheck },
  ] as const;

  return (
    <Section
      id="process"
      variant="alt"
      aria-labelledby="process-title"
      className="section-glow-blue overflow-hidden"
    >
      <Container>
        <Reveal>
          <SectionHeading id="process-title" title={t("title")} lead={t("lead")} />
        </Reveal>

        <Reveal className="mt-12" delayMs={60}>
          <div className="relative">
            <RouteLine
              orientation="vertical"
              className="absolute start-[5px] top-0 h-full md:hidden"
            />
            <RouteLine className="absolute inset-x-0 top-[5px] hidden md:block" />

            <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
              {steps.map((step, index) => (
                <li key={step} className="relative ps-9 md:ps-0 md:pt-10">
                  <RouteNode live={index === 0} className="absolute start-0 top-0 z-10" />
                  <h3 className="type-h3 text-text">{t(`steps.${step}.title`)}</h3>
                  <p className="type-body text-muted mt-2">{t(`steps.${step}.body`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {pillars.map(({ key, icon }, index) => (
            <Reveal key={key} delayMs={index * 60}>
              <div className="tile-card h-full p-6">
                <IconTile icon={icon} />
                <h3 className="type-h3 text-text mt-5">{t(`pillars.${key}.title`)}</h3>
                <ul className="mt-4 space-y-3">
                  {(["one", "two", "three"] as const).map((line) => (
                    <li key={line} className="text-muted flex gap-2.5">
                      <Check className="text-accent mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span className="text-sm leading-6">{t(`pillars.${key}.${line}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/safety"
            className="text-link type-body inline-flex min-h-11 items-center gap-2 whitespace-nowrap font-medium hover:underline"
          >
            {t("link")}
            <ArrowRight className="rtl-flip size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
