import { Layers, ReceiptText, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { MediaImage } from "@/components/media/media-image";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/config/media";

export async function HomeAbout() {
  const t = await getTranslations("home.about");
  const tMedia = await getTranslations("media");

  const values = [
    { key: "everyMove", icon: Layers },
    { key: "clearPrices", icon: ReceiptText },
    { key: "verified", icon: ShieldCheck },
  ] as const;

  return (
    <Section id="about" aria-labelledby="about-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading id="about-title" title={t("title")} lead={t("lead")} />

            <ul className="mt-9 space-y-7">
              {values.map(({ key, icon }) => (
                <li key={key} className="flex gap-4">
                  <IconTile icon={icon} />
                  <div className="min-w-0">
                    <h3 className="type-h3 text-text">{t(`${key}.title`)}</h3>
                    <p className="type-body text-muted measure mt-1">{t(`${key}.body`)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-brand-secondary mt-9 border-s-2 ps-5">
              <p className="font-heading text-link text-sm font-medium">{t("missionLabel")}</p>
              <p className="type-lead text-text measure mt-2">{t("mission")}</p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delayMs={80}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-tile border border-border">
              <MediaImage
                item={media.home.about}
                alt={tMedia("homeAbout")}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="from-brand/75 absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
              />
              <div className="[--pryvo-route-line:rgba(255,255,255,0.55)] [--pryvo-route-node:#ffffff] absolute inset-x-6 bottom-7 flex items-center gap-3">
                <RouteNode />
                <RouteLine className="flex-1" />
                <RouteNode className="border-on-dark bg-transparent" />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
