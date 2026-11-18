import { Box, Layers, Package, Store, Truck } from "lucide-react";
import { getTranslations } from "next-intl/server";

import {
  BentoSection,
  ChecklistSection,
  CtaBand,
  PlannedBadge,
  RouteTimeline,
  SplitSection,
  type BentoItem,
} from "@/components/pages/core-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/config/media";

const sendTypes = [
  { key: "parcels", icon: Package },
  { key: "inventory", icon: Box },
  { key: "furniture", icon: Layers },
  { key: "bulk", icon: Truck },
] as const;

const deliverySteps = ["request", "match", "pickup", "track", "delivered"] as const;

const sellerItems = ["orders", "stock", "records"] as const;

export async function SendGoodsPage() {
  const t = await getTranslations("pages.sendGoods");
  const tMedia = await getTranslations("media");

  const whatItems: BentoItem[] = sendTypes.map(({ key, icon }) => ({
    title: t(`what.items.${key}.title`),
    body: t(`what.items.${key}.body`),
    icon,
  }));

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroActions={[
        { label: t("hero.primaryCta"), href: "/waitlist", variant: "accent" },
        { label: t("hero.secondaryCta"), href: "#bulk", variant: "inverseOutline" },
      ]}
    >
      <BentoSection
        id="what-you-can-send"
        title={t("what.title")}
        lead={t("what.lead")}
        items={whatItems}
        note={t("what.note")}
        variant="alt"
      />

      <RouteTimeline
        id="delivery-steps"
        title={t("process.title")}
        lead={t("process.lead")}
        steps={deliverySteps.map((key) => ({
          title: t(`process.steps.${key}.title`),
          body: t(`process.steps.${key}.body`),
        }))}
      />

      <SplitSection
        id="spare-space"
        title={t("routes.title")}
        lead={t("routes.lead")}
        media={media.pages.sendGoods}
        alt={tMedia("goodsHero")}
        points={[{ label: t("routes.lead"), body: t("routes.body") }]}
        link={{ label: t("routes.link"), href: "/operators" }}
        reverse
        variant="surface"
      />

      <ChecklistSection
        id="online-sellers"
        title={t("sellers.title")}
        lead={t("sellers.lead")}
        items={sellerItems.map((key) => t(`sellers.items.${key}`))}
        note={t("sellers.note")}
      />

      <Section id="bulk" variant="alt" aria-labelledby="bulk-title">
        <Container>
          <Reveal>
            <SectionHeading id="bulk-title" title={t("bulk.title")} lead={t("bulk.lead")} />
          </Reveal>
          <Reveal delayMs={80}>
            <Card padding="large" className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="type-body text-text">{t("bulk.body")}</p>
                <PlannedBadge label={t("bulk.badge")} />
              </div>
              <div className="bg-raised text-link lg:col-span-4 flex size-20 items-center justify-center rounded-2xl lg:justify-self-end">
                <Store className="size-10" aria-hidden="true" />
              </div>
            </Card>
          </Reveal>
          <Button href="/businesses" variant="text" className="mt-6">
            {t("sellers.title")}
          </Button>
        </Container>
      </Section>

      <CtaBand
        title={t("title")}
        lead={t("lead")}
        primary={{ label: t("hero.primaryCta"), href: "/waitlist" }}
        secondary={{ label: t("hero.secondaryCta"), href: "#bulk" }}
      />
    </PageShell>
  );
}
