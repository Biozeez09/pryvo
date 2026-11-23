import { BadgeCheck, ClipboardCheck, PackageCheck, Route as RouteIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { MediaImage } from "@/components/media/media-image";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/config/media";

const flowStages = [
  { key: "request", icon: ClipboardCheck },
  { key: "match", icon: RouteIcon },
  { key: "pickup", icon: PackageCheck },
  { key: "delivered", icon: BadgeCheck },
] as const;

const checkpointStates = [
  "pickupConfirmed",
  "inTransit",
  "handoffVerified",
  "receiptLogged",
] as const;

const checkpointBodies = {
  pickupConfirmed: "pickup",
  inTransit: "track",
  handoffVerified: "delivered",
} as const;

export async function SendGoodsDeliveryFlow() {
  const t = await getTranslations("pages.sendGoods");
  const tMedia = await getTranslations("media");

  return (
    <Section id="delivery-steps" aria-labelledby="delivery-steps-title">
      <Container>
        <Reveal>
          <SectionHeading
            id="delivery-steps-title"
            title={t("process.title")}
            lead={t("process.lead")}
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <ol className="relative space-y-5">
              <RouteLine
                orientation="vertical"
                className="absolute start-[5px] top-6 h-[calc(100%-3rem)] w-0.5"
              />
              {flowStages.map((stage, index) => (
                <li key={stage.key} className="relative ps-12">
                  <span className="absolute start-0 top-7 z-10">
                    <RouteNode live={index === 2} />
                  </span>
                  <Reveal delayMs={index * 60}>
                    <div className="tile-card rounded-[16px] p-5 sm:p-6">
                      <div className="flex gap-4">
                        <IconTile icon={stage.icon} />
                        <div className="min-w-0">
                          <p className="text-link text-xs font-semibold tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                          </p>
                          <h3 className="type-h3 text-text mt-1">
                            {t(`process.steps.${stage.key}.title`)}
                          </h3>
                          <p className="type-body text-muted mt-2 text-sm">
                            {t(`process.steps.${stage.key}.body`)}
                          </p>
                        </div>
                      </div>
                      <div className="border-border mt-5 flex items-start gap-3 border-t pt-4">
                        <RouteNode />
                        <p className="type-body text-muted text-sm">
                          {t(`process.steps.${stage.key}.checkpoint`)}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Reveal delayMs={80}>
              <div className="border-border bg-bg rounded-[16px] border p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="type-h3 text-text">{t("process.summary.title")}</h3>
                  <p className="text-muted flex shrink-0 items-center gap-2 text-xs font-medium">
                    <RouteNode />
                    {t("process.summary.status")}
                  </p>
                </div>
                <p className="type-body text-muted mt-3 text-sm">{t("process.summary.lead")}</p>

                <ol className="mt-6 space-y-5">
                  {checkpointStates.map((state, index) => (
                    <li key={state} className="relative ps-9">
                      {index < checkpointStates.length - 1 ? (
                        <RouteLine
                          orientation="vertical"
                          className="absolute start-[5px] top-4 h-[calc(100%+1.25rem)] w-0.5"
                        />
                      ) : null}
                      <span className="absolute start-0 top-1 z-10">
                        <RouteNode live={state === "handoffVerified"} />
                      </span>
                      <p className="type-body text-text text-sm font-medium">
                        {t(`process.summary.states.${state}`)}
                      </p>
                      <p className="type-body text-muted mt-1 text-xs">
                        {state === "receiptLogged"
                          ? t("process.summary.receiptBody")
                          : t(`process.steps.${checkpointBodies[state]}.body`)}
                      </p>
                      <p className="text-muted mt-2 text-xs font-medium">
                        {t("process.summary.status")}
                      </p>
                    </li>
                  ))}
                </ol>

                <p className="type-body text-muted border-border mt-6 border-t pt-4 text-xs">
                  {t("process.summary.note")}
                </p>
              </div>

              <div className="border-border bg-bg mt-6 overflow-hidden rounded-[16px] border">
                <MediaImage
                  item={media.pages.sendGoodsFlow}
                  alt={tMedia("howADeliveryWorks")}
                  className="h-auto w-full object-contain"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
