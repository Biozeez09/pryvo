import {
  Armchair,
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  Gauge,
  Info,
  Package,
  Share2,
  ShieldCheck,
  Users,
  WifiOff,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { AppShowcase } from "@/components/home/app-showcase";
import { MediaImage } from "@/components/media/media-image";
import { MediaSlot } from "@/components/media/media-slot";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/config/media";
import { cn } from "@/lib/cn";

type DeviceFrameProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

function DeviceFrame({ label, children, className }: DeviceFrameProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "[--pryvo-route-line:rgba(255,255,255,0.38)] [--pryvo-route-node:#60A5FA] [--pryvo-route-node-ring:#0F2547] mx-auto w-full max-w-[320px] rounded-[28px] border border-white/15 bg-[#0F2547] p-2.5 shadow-[0_20px_44px_-28px_rgb(11_31_58/0.55)] dark:bg-[#15305A]",
        className,
      )}
    >
      <div className="flex min-h-[420px] flex-col rounded-[20px] border border-white/10 bg-[#0F2547] p-4 dark:bg-[#15305A]">
        <div className="flex items-center justify-between">
          <span aria-hidden="true" className="h-1.5 w-14 rounded-[3px] bg-white/25" />
          <RouteNode live className="size-3" />
        </div>
        {children}
      </div>
    </div>
  );
}

function QuickChoice({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] border border-white/15 bg-white/5 px-3 text-xs text-white/85">
      <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
      {label}
    </span>
  );
}

export async function HomeApp() {
  const t = await getTranslations("home.app");
  const tMedia = await getTranslations("media");

  const steps = [
    { icon: WifiOff, title: t("steps.offline.title"), body: t("steps.offline.body") },
    { icon: Share2, title: t("steps.share.title"), body: t("steps.share.body") },
    { icon: Gauge, title: t("steps.lowData.title"), body: t("steps.lowData.body") },
  ] as const;

  const customerPanel = (
    <div className="grid items-start gap-6 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-8">
      <DeviceFrame label={t("customerPreview")}>
        <p className="type-body mt-6 text-[11px] uppercase tracking-[0.12em] text-white/60">
          {t("sampleLabel")}
        </p>
        <p className="type-h3 mt-1 text-white">{t("customerQuickLabel")}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <QuickChoice icon={Users} label={t("quickPeople")} />
          <QuickChoice icon={Package} label={t("quickGoods")} />
          <QuickChoice icon={Wrench} label={t("quickServices")} />
        </div>

        <div className="mt-5 rounded-[16px] border border-white/15 bg-[#15305A] p-4 dark:bg-[#1B3B6B]">
          <div className="flex items-center gap-2">
            <RouteNode />
            <RouteLine className="flex-1" />
            <RouteNode live className="size-3" />
          </div>
          <p className="type-h3 mt-4 text-white">{t("sampleCorridor")}</p>
          <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3">
            <BadgeCheck size={16} strokeWidth={1.75} className="text-accent shrink-0" aria-hidden="true" />
            <span className="type-body text-xs text-white/85">{t("verifiedOperator")}</span>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <div className="flex items-center gap-2">
            <RouteNode />
            <RouteLine className="flex-1" />
          </div>
          <p className="type-body mt-2 text-xs text-white/70">{t("routeHint")}</p>
        </div>
      </DeviceFrame>

      <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[16px] border border-border bg-brand">
        <MediaImage
          item={media.home.appCustomer}
          alt={tMedia("homeWholeJourney")}
          className="h-auto w-full object-contain"
          sizes="(max-width: 768px) 100vw, 35vw"
        />
      </div>
    </div>
  );

  const operatorPanel = (
    <div className="grid items-start gap-6 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-8">
      <DeviceFrame label={t("operatorPreview")}>
        <div className="mt-6 flex items-center gap-2 rounded-[16px] border border-white/15 bg-[#15305A] px-3 py-2 dark:bg-[#1B3B6B]">
          <ShieldCheck size={16} strokeWidth={1.75} className="text-accent shrink-0" aria-hidden="true" />
          <span className="type-body text-xs text-white/85">{t("operatorVerifiedPartner")}</span>
        </div>

        <p className="type-h3 mt-5 text-white">{t("capacitySeats")}</p>
        <div className="mt-2 flex items-center gap-2">
          <Armchair size={16} strokeWidth={1.75} className="text-white/70 shrink-0" aria-hidden="true" />
          <span aria-hidden="true" className="h-2 flex-1 rounded-[3px] border border-dashed border-white/25" />
        </div>

        <p className="type-h3 mt-4 text-white">{t("capacityCargo")}</p>
        <div className="mt-2 flex items-center gap-2">
          <Package size={16} strokeWidth={1.75} className="text-white/70 shrink-0" aria-hidden="true" />
          <span aria-hidden="true" className="h-2 flex-1 rounded-[3px] border border-dashed border-white/25" />
        </div>
        <p className="type-body mt-3 text-xs text-white/70">{t("capacityNote")}</p>

        <div className="mt-auto pt-5">
          <p className="type-h3 text-white">{t("tripStepsLabel")}</p>
          <div className="mt-3 flex items-center gap-2">
            <RouteNode />
            <RouteLine className="flex-1" />
            <RouteNode live className="size-3" />
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-[16px] border border-white/15 bg-[#15305A] px-3 py-2 dark:bg-[#1B3B6B]">
            <ClipboardCheck size={16} strokeWidth={1.75} className="text-accent shrink-0" aria-hidden="true" />
            <span className="type-body text-xs text-white/85">{t("tripStepsLabel")}</span>
          </div>
        </div>
      </DeviceFrame>

      <MediaSlot
        item={media.home.appOperator}
        alt={tMedia("homeAppOperator")}
        note={t("mediaSlotNote")}
        className="mx-auto w-full max-w-[420px]"
      />
    </div>
  );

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

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-8">
            <AppShowcase
              label={t("viewToggleLabel")}
              customersLabel={t("customerTitle")}
              operatorsLabel={t("operatorTitle")}
              customers={customerPanel}
              operators={operatorPanel}
            />
          </Reveal>

          <Reveal className="lg:col-span-4" delayMs={80}>
            <h3 id="app-steps-title" className="type-h3 text-text">
              {t("stepsTitle")}
            </h3>
            <ol aria-labelledby="app-steps-title" className="mt-5 space-y-4">
              {steps.map((step, index) => (
                <li key={step.title} className="tile-card flex gap-4 p-4">
                  <IconTile icon={step.icon} />
                  <div className="min-w-0">
                    <p className="type-button text-link" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h4 className="type-h3 text-text mt-1">{step.title}</h4>
                    <p className="type-body text-muted mt-1 text-sm">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col items-start justify-start gap-3 sm:flex-row sm:items-center sm:justify-start">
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
