import { ArrowRight, Check } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { MediaImage } from "@/components/media/media-image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/config/media";

export async function HomeSeats() {
  const t = await getTranslations("home.seats");
  const tMedia = await getTranslations("media");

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
            <div className="overflow-hidden rounded-[16px] border border-border bg-brand">
              <MediaImage
                item={media.home.emptySeats}
                alt={tMedia("homeEmptySeats")}
                className="aspect-[3/2] w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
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
