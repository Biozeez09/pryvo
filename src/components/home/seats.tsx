import { ArrowRight, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

const seatStates = [
  true,
  false,
  false,
  true,
  false,
  false,
  false,
  true,
  true,
  false,
  false,
  false,
  false,
  true,
  false,
  false,
  true,
  false,
  false,
  false,
  false,
  true,
  true,
  false,
];

function SeatMap() {
  return (
    <div className="grid grid-cols-6 gap-2" aria-hidden="true">
      {seatStates.map((taken, index) => (
        <span
          key={index}
          className={cn(
            "aspect-square rounded-[7px] border",
            taken
              ? "bg-text/10 border-text/15"
              : "bg-accent/15 border-accent/45 shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]",
          )}
        />
      ))}
    </div>
  );
}

export async function HomeSeats() {
  const t = await getTranslations("home.seats");

  const travellerPoints = [t("travellers.one"), t("travellers.two"), t("travellers.three")];
  const operatorPoints = [t("operators.one"), t("operators.two"), t("operators.three")];

  return (
    <Section id="seats" aria-labelledby="seats-title" className="overflow-hidden">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading id="seats-title" title={t("title")} lead={t("lead")} />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/operator-preregistration" variant="accent">
                {t("primaryCta")}
                <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
              </Button>
              <Button href="/waitlist" variant="outline">
                {t("secondaryCta")}
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="tile-card p-5 md:p-7">
              <div role="img" aria-label={t("previewLabel")}>
                <SeatMap />
                <div aria-hidden="true" className="mt-6 flex items-center gap-3">
                  <span className="type-body text-muted shrink-0 text-xs font-medium tracking-wide uppercase">
                    {t("routeStart")}
                  </span>
                  <RouteNode />
                  <RouteLine className="min-w-6 flex-1" />
                  <RouteNode live />
                  <span className="type-body text-muted shrink-0 text-xs font-medium tracking-wide uppercase">
                    {t("routeEnd")}
                  </span>
                </div>
              </div>
              <div className="border-border mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4">
                <span className="type-body text-muted inline-flex items-center gap-2 text-sm">
                  <span aria-hidden="true" className="bg-accent/20 border-accent size-3 rounded-sm border" />
                  {t("seatLegendAvailable")}
                </span>
                <span className="type-body text-muted inline-flex items-center gap-2 text-sm">
                  <span aria-hidden="true" className="bg-text/10 border-text/20 size-3 rounded-sm border" />
                  {t("seatLegendTaken")}
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
          {[
            { title: t("travellersTitle"), points: travellerPoints },
            { title: t("operatorsTitle"), points: operatorPoints },
          ].map((column) => (
            <div key={column.title} className="tile-card p-6">
              <h3 className="type-h3 text-text">{column.title}</h3>
              <ul className="mt-4 space-y-3">
                {column.points.map((point) => (
                  <li key={point} className="type-body text-muted flex gap-3">
                    <Check className="text-success mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
