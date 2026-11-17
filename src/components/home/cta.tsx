import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

export async function HomeCta() {
  const t = await getTranslations("home.cta");

  return (
    <Section
      id="cta"
      aria-labelledby="cta-title"
      className="bg-brand corridor-texture text-on-dark relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 flex items-center gap-3 px-4 opacity-30"
      >
        <RouteNode />
        <RouteLine className="flex-1" />
        <RouteNode live />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute end-[-8rem] top-[-8rem] -z-10 size-72 rounded-full bg-[radial-gradient(circle,rgb(16_185_129/0.18),transparent_65%)]"
      />
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              id="cta-title"
              title={t("title")}
              lead={t("lead")}
              tone="onDark"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button href="/waitlist">
              {t("primaryCta")}
              <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
            </Button>
            <Button href="/operator-preregistration" variant="accent">
              {t("secondaryCta")}
            </Button>
          </div>
        </div>
        <p className="type-body text-on-dark/70 mt-8 text-sm">{t("note")}</p>
      </Container>
    </Section>
  );
}
