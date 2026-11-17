import { ArrowRight, Info } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

type PhoneOutlineProps = {
  label: string;
  title: string;
  body: string;
  operator?: boolean;
};

function PhoneOutline({ label, title, body, operator = false }: PhoneOutlineProps) {
  return (
    <div className="mx-auto w-full max-w-[270px]">
      <div
        role="img"
        aria-label={label}
        className="tile-card rounded-[2.4rem] p-2.5 shadow-[0_18px_40px_-24px_rgb(11_31_58/0.45)]"
      >
        <div
          aria-hidden="true"
          className="border-border bg-surface flex min-h-[390px] flex-col rounded-[1.95rem] border p-4"
        >
          <span className="bg-text/15 mx-auto h-1.5 w-16 rounded-full" />
          <div className="mt-6 flex items-center justify-between">
            <span className="bg-text/15 h-2.5 w-24 rounded-full" />
            <span className="bg-accent/30 size-7 rounded-full" />
          </div>
          <div className="border-border bg-bg mt-4 rounded-2xl border p-3">
            <span className="bg-text/10 block h-2 w-1/2 rounded-full" />
            <span className="bg-text/20 mt-3 block h-2.5 w-3/4 rounded-full" />
            <span className="bg-text/10 mt-2 block h-2 w-2/3 rounded-full" />
          </div>
          <div className="mt-3 space-y-2">
            {[0, 1, 2].map((item) => (
              <div key={item} className="border-border bg-bg flex items-center gap-2.5 rounded-xl border p-2.5">
                <span className={cn("size-7 rounded-full", operator ? "bg-accent/25" : "bg-raised")} />
                <span className="flex-1 space-y-1.5">
                  <span className="bg-text/15 block h-2 w-2/3 rounded-full" />
                  <span className="bg-text/10 block h-1.5 w-1/2 rounded-full" />
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-5">
            <div className="flex items-center gap-2">
              <RouteNode live={operator} />
              <RouteLine className="flex-1" />
            </div>
            <span className="bg-accent/30 mt-4 block h-10 w-full rounded-full" />
          </div>
        </div>
      </div>
      <h3 className="type-h3 text-text mt-6">{title}</h3>
      <p className="type-body text-muted mt-2 text-sm">{body}</p>
    </div>
  );
}

export async function HomeApp() {
  const t = await getTranslations("home.app");

  return (
    <Section id="app" aria-labelledby="app-title" className="section-glow-blue overflow-hidden">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Reveal className="lg:col-span-8">
            <SectionHeading id="app-title" title={t("title")} lead={t("lead")} />
          </Reveal>
          <Reveal className="lg:col-span-4" delayMs={80}>
            <p className="type-body text-muted flex gap-2 text-sm lg:justify-end">
              <Info className="text-link mt-0.5 size-5 shrink-0" aria-hidden="true" />
              {t("status")}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-start gap-10 md:grid-cols-2 md:gap-8">
          <Reveal>
            <PhoneOutline
              label={t("customerPreview")}
              title={t("customerTitle")}
              body={t("customerBody")}
            />
          </Reveal>
          <Reveal delayMs={80}>
            <PhoneOutline
              label={t("operatorPreview")}
              title={t("operatorTitle")}
              body={t("operatorBody")}
              operator
            />
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/waitlist">
            {t("primaryCta")}
            <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
          </Button>
          <Button href="/operator-preregistration" variant="accent">
            {t("accentCta")}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
