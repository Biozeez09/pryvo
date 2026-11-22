import { BadgeCheck, Briefcase, Bus, Car, Users, Wallet } from "lucide-react";
import { getTranslations } from "next-intl/server";

import {
  BentoSection,
  ComparisonSkeleton,
  CtaBand,
  type BentoItem,
} from "@/components/pages/core-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { MediaImage } from "@/components/media/media-image";
import { media } from "@/config/media";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

const journeyTypes = [
  { key: "commute", icon: Car },
  { key: "interstate", icon: Bus },
  { key: "group", icon: Users },
  { key: "corporate", icon: Briefcase },
] as const;

const confidenceItems = ["driver", "tracking", "emergency", "sharing"] as const;

export async function TravelPage() {
  const t = await getTranslations("pages.travel");
  const tMedia = await getTranslations("media");

  const journeyItems: BentoItem[] = journeyTypes.map(({ key, icon }) => ({
    title: t(`journeys.types.${key}.title`),
    body: t(`journeys.types.${key}.body`),
    icon,
  }));

  const heroBackdrop = (
    <>
      <MediaImage
        item={media.pages.travel}
        alt={tMedia("travelPageBg1")}
        className="travel-hero-slide travel-hero-slide-one"
        sizes="100vw"
        preload
        fetchPriority="high"
      />
      <MediaImage
        item={media.pages.travelBg2}
        alt={tMedia("travelPageBg2")}
        className="travel-hero-slide travel-hero-slide-two"
        sizes="100vw"
      />
      <MediaImage
        item={media.pages.travelBg3}
        alt={tMedia("travelPageBg3")}
        className="travel-hero-slide travel-hero-slide-three"
        sizes="100vw"
      />
    </>
  );

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroBackdrop={heroBackdrop}
      heroActions={[
        { label: t("hero.primaryCta"), href: "/waitlist", variant: "accent" },
        { label: t("hero.secondaryCta"), href: "#journeys", variant: "inverseOutline" },
      ]}
    >
      <BentoSection
        id="journeys"
        title={t("journeys.title")}
        lead={t("journeys.lead")}
        items={journeyItems}
        note={t("journeys.note")}
        variant="alt"
      />

      <ComparisonSkeleton
        id="compare"
        title={t("compare.title")}
        lead={t("compare.lead")}
        rows={[
          { label: t("compare.rows.shared"), width: "78%" },
          { label: t("compare.rows.bus"), width: "62%" },
          { label: t("compare.rows.taxi"), width: "88%" },
          { label: t("compare.rows.shuttle"), width: "70%" },
        ]}
        caption={t("compare.caption")}
      />

      <Section id="confidence" variant="surface" aria-labelledby="confidence-title">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <SectionHeading id="confidence-title" title={t("confidence.title")} lead={t("confidence.lead")} />
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {confidenceItems.map((key) => (
                  <li key={key} className="border-border bg-bg rounded-card flex items-center gap-3 border p-4">
                    <IconTile icon={BadgeCheck} />
                    <span className="type-body text-text text-sm">{t(`confidence.items.${key}`)}</span>
                  </li>
                ))}
              </ul>
              <Button href="/safety" variant="text" className="mt-6">
                {t("confidence.link")}
              </Button>
            </Reveal>
            <Reveal delayMs={80}>
              <div className="overflow-hidden rounded-[16px] border border-border bg-brand">
                <MediaImage
                  item={media.pages.travelConfidence}
                  alt={tMedia("travelConfidence")}
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section id="pay" aria-labelledby="pay-title">
        <Container>
          <Reveal>
            <SectionHeading id="pay-title" title={t("pay.title")} lead={t("pay.lead")} />
          </Reveal>
          <Reveal delayMs={80}>
            <Card padding="large" className="mt-10 grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <h3 className="type-h3 text-text">{t("pay.wallet")}</h3>
                <p className="type-body text-muted mt-2">{t("pay.walletBody")}</p>
                <p className="type-body text-muted mt-3 text-sm">{t("pay.note")}</p>
              </div>
              <div className="bg-raised text-link md:col-span-5 flex size-16 items-center justify-center rounded-2xl md:justify-self-end">
                <Wallet className="size-8" aria-hidden="true" />
              </div>
            </Card>
          </Reveal>
        </Container>
      </Section>

      <Section id="empty-seats" variant="alt" aria-labelledby="empty-seats-title">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-[16px] border border-border bg-brand">
                <MediaImage
                  item={media.pages.travelSeats}
                  alt={tMedia("cheaperSeats")}
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </Reveal>
            <Reveal delayMs={80}>
              <SectionHeading id="empty-seats-title" title={t("seats.title")} lead={t("seats.lead")} />
              <p className="type-body text-muted mt-5">{t("seats.body")}</p>
              <Button href="/#seats" variant="text" className="mt-6">
                {t("seats.link")}
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand
        title={t("title")}
        lead={t("lead")}
        primary={{ label: t("hero.primaryCta"), href: "/waitlist" }}
        secondary={{ label: t("hero.secondaryCta"), href: "#compare" }}
      />
    </PageShell>
  );
}
