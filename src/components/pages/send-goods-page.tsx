import { Box, Check, Layers, Package, Store, Truck } from "lucide-react";
import { getTranslations } from "next-intl/server";

import {
  BentoSection,
  ChecklistSection,
  CtaBand,
  PlannedBadge,
  type BentoItem,
} from "@/components/pages/core-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { SendGoodsDeliveryFlow } from "@/components/pages/send-goods-delivery-flow";
import { MediaImage } from "@/components/media/media-image";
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

const sellerItems = ["orders", "stock", "records"] as const;

export async function SendGoodsPage() {
  const t = await getTranslations("pages.sendGoods");
  const tMedia = await getTranslations("media");

  const whatItems: BentoItem[] = sendTypes.map(({ key, icon }) => ({
    title: t(`what.items.${key}.title`),
    body: t(`what.items.${key}.body`),
    icon,
  }));

  const heroBackdrop = (
    <>
      <MediaImage
        item={media.pages.sendGoods}
        alt={tMedia("sendGoodsBg1")}
        className="send-goods-hero-slide send-goods-hero-slide-one"
        sizes="100vw"
        preload
        fetchPriority="high"
      />
      <MediaImage
        item={media.pages.sendGoodsBg2}
        alt={tMedia("sendGoodsBg2")}
        className="send-goods-hero-slide send-goods-hero-slide-two"
        sizes="100vw"
      />
      <MediaImage
        item={media.pages.sendGoodsBg3}
        alt={tMedia("sendGoodsBg3")}
        className="send-goods-hero-slide send-goods-hero-slide-three"
        sizes="100vw"
      />
    </>
  );

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroBackdrop={heroBackdrop}
      heroBackdropClass="send-goods-hero"
      heroOverlayClass="send-goods-hero-overlay"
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

      <SendGoodsDeliveryFlow />

      <Section id="spare-space" variant="surface" aria-labelledby="spare-space-title">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="border-border bg-brand overflow-hidden rounded-[16px] border">
                <MediaImage
                  item={media.pages.sendGoodsMoving}
                  alt={tMedia("movingAlong")}
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            </Reveal>
            <Reveal delayMs={80}>
              <SectionHeading
                id="spare-space-title"
                title={t("routes.title")}
                lead={t("routes.lead")}
              />
              <ul className="mt-7 space-y-5">
                <li className="flex gap-3">
                  <span className="bg-raised text-link mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  <p className="type-body text-muted text-sm">{t("routes.body")}</p>
                </li>
              </ul>
              <Button href="/operators" variant="text" className="mt-6">
                {t("routes.link")}
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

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
              <div className="bg-raised text-link flex size-20 items-center justify-center rounded-2xl lg:col-span-4 lg:justify-self-end">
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
