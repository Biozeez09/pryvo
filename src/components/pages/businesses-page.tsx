import {
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  ClipboardList,
  FileText,
  Fuel,
  Landmark,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import {
  BentoSection,
  ChecklistSection,
  CtaBand,
  PlannedBadge,
  type BentoItem,
} from "@/components/pages/core-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { MediaImage } from "@/components/media/media-image";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/config/media";

const sectors = [
  { key: "schools", icon: Building2 },
  { key: "banks", icon: Landmark },
  { key: "factories", icon: Fuel },
  { key: "hotels", icon: Briefcase },
  { key: "oilGas", icon: Fuel },
  { key: "onlineSellers", icon: ShoppingBag },
  { key: "smallBusinesses", icon: Building2 },
] as const;

const logisticsItems = [
  { key: "parcels", icon: Package },
  { key: "stock", icon: ClipboardList },
  { key: "cargo", icon: Truck },
] as const;

const accountItems = ["budget", "invoicing", "management"] as const;

const recordItems = ["receipts", "trips"] as const;

export async function BusinessesPage() {
  const t = await getTranslations("pages.businesses");
  const tMedia = await getTranslations("media");

  const logisticsCards: BentoItem[] = logisticsItems.map(({ key, icon }) => ({
    title: t(`logistics.items.${key}`),
    icon,
  }));

  const heroBackdrop = (
    <>
      <MediaImage
        item={media.pages.businesses}
        alt={tMedia("businessesBg1")}
        className="businesses-hero-slide businesses-hero-slide-one"
        sizes="100vw"
        preload
        fetchPriority="high"
      />
      <MediaImage
        item={media.pages.businessesBg2}
        alt={tMedia("businessesBg2")}
        className="businesses-hero-slide businesses-hero-slide-two"
        sizes="100vw"
      />
    </>
  );

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroBackdrop={heroBackdrop}
      heroBackdropClass="businesses-hero"
      heroOverlayClass="businesses-hero-overlay"
      heroActions={[
        { label: t("hero.primaryCta"), href: "/contact", variant: "accent" },
        { label: t("hero.secondaryCta"), href: "#how-it-works", variant: "inverseOutline" },
      ]}
    >
      <Section id="sectors" variant="alt" aria-labelledby="sectors-title">
        <Container>
          <Reveal>
            <SectionHeading id="sectors-title" title={t("sectors.title")} lead={t("sectors.lead")} />
          </Reveal>
          <Reveal delayMs={80}>
            <ul className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {sectors.map(({ key, icon }) => {
                const Icon = icon;
                return (
                  <li key={key} className="border-border flex items-center gap-4 border-b py-4">
                    <Icon className="text-link size-6 shrink-0" aria-hidden="true" />
                    <span className="type-body text-text">{t(`sectors.items.${key}`)}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </Container>
      </Section>

      <div id="how-it-works">
        <Section id="corporate-transport" aria-labelledby="corporate-transport-title">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <div className="border-border bg-bg overflow-hidden rounded-[16px] border">
                  <MediaImage
                    item={media.pages.businessesCorporateTransport}
                    alt={tMedia("corporateTransport")}
                    className="h-auto w-full object-contain"
                    sizes="(min-width: 1024px) 45vw, 100vw"
                  />
                </div>
              </Reveal>
              <Reveal delayMs={80}>
                <SectionHeading
                  id="corporate-transport-title"
                  title={t("transport.title")}
                  lead={t("transport.lead")}
                />
                <ul className="mt-7 space-y-5">
                  {[
                    t("transport.items.staff"),
                    t("transport.items.shuttle"),
                    t("transport.items.events"),
                  ].map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="bg-raised text-link mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full">
                        <Check className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="type-h3 text-text">{point}</h3>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="type-body text-muted mt-6 text-sm">{t("transport.note")}</p>
              </Reveal>
            </div>
          </Container>
        </Section>

        <BentoSection
          id="logistics-support"
          title={t("logistics.title")}
          lead={t("logistics.lead")}
          items={logisticsCards}
          variant="surface"
        />
      </div>

      <ChecklistSection
        id="one-account"
        title={t("account.title")}
        lead={t("account.lead")}
        items={accountItems.map((key) => t(`account.items.${key}`))}
        note={t("account.note")}
      />

      <Section id="trust-and-records" variant="alt" aria-labelledby="trust-and-records-title">
        <Container>
          <Reveal>
            <SectionHeading
              id="trust-and-records-title"
              title={t("records.title")}
              lead={t("records.lead")}
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {recordItems.map((key) => (
              <Reveal key={key} delayMs={key === "trips" ? 80 : 0}>
                <Card padding="large" className="h-full">
                  <IconTile icon={key === "receipts" ? FileText : CalendarCheck} />
                  <h3 className="type-h3 text-text mt-5">{t(`records.items.${key}`)}</h3>
                  <p className="type-body text-muted mt-2 text-sm">{t("records.lead")}</p>
                  <PlannedBadge label={t("transport.note")} />
                </Card>
              </Reveal>
            ))}
          </div>
          <p className="type-body text-muted mt-7 max-w-2xl text-sm">{t("records.note")}</p>
        </Container>
      </Section>

      <CtaBand
        title={t("title")}
        lead={t("lead")}
        primary={{ label: t("hero.primaryCta"), href: "/contact" }}
        secondary={{ label: t("hero.secondaryCta"), href: "#how-it-works" }}
      />
    </PageShell>
  );
}
