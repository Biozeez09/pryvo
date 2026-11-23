import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Package,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type OfferTileProps = {
  href: string;
  title: string;
  body: string;
  cta: string;
  icon: LucideIcon;
  accent?: boolean;
  className?: string;
  wide?: boolean;
  comingSoon?: string;
};

function OfferTile({
  href,
  title,
  body,
  cta,
  icon,
  accent = false,
  className,
  wide = false,
  comingSoon,
}: OfferTileProps) {
  if (wide) {
    return (
      <Link
        href={href}
        prefetch={false}
        className={cn(
          "tile-card group flex h-full flex-col justify-between gap-6 p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus md:flex-row md:items-center md:p-8",
          className,
        )}
      >
        <div className="flex items-start gap-4">
          <IconTile icon={icon} tone={accent ? "accent" : "default"} />
          <div>
            <h3 className="type-h3 text-text">{title}</h3>
            <p className="type-body text-muted measure mt-1">{body}</p>
          </div>
        </div>
        <span className="text-link inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap font-medium">
          {comingSoon ? <span className="text-muted">{comingSoon}</span> : null}
          {cta}
          <ArrowUpRight className="rtl-flip size-4" aria-hidden="true" />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      prefetch={false}
      className={cn(
        "tile-card group flex h-full flex-col justify-between p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus md:p-8",
        className,
      )}
    >
      <span className="flex items-start justify-between gap-4">
        <IconTile icon={icon} tone={accent ? "accent" : "default"} />
        <ArrowUpRight
          className="text-muted size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </span>
      <div className="mt-8">
        <h3 className="type-h3 text-text">{title}</h3>
        <p className="type-body text-muted measure mt-1">{body}</p>
        <span className="text-link mt-4 inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium">
          {cta}
          <ArrowRight className="rtl-flip size-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export async function HomeOffer() {
  const t = await getTranslations("home.offer");

  const roadmap = ["now", "next", "then"] as const;

  return (
    <Section
      id="offer"
      aria-labelledby="offer-title"
      className="section-glow-emerald overflow-hidden"
    >
      <Container>
        <Reveal>
          <SectionHeading id="offer-title" title={t("title")} lead={t("lead")} />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-6 lg:grid-cols-12">
          <Reveal className="md:col-span-3 lg:col-span-7">
            <OfferTile
              href="/travel"
              title={t("tiles.people.title")}
              body={t("tiles.people.body")}
              cta={t("tiles.people.cta")}
              icon={Users}
              className="min-h-[260px] md:min-h-[300px]"
            />
          </Reveal>
          <Reveal className="md:col-span-3 lg:col-span-5" delayMs={60}>
            <OfferTile
              href="/send-goods"
              title={t("tiles.goods.title")}
              body={t("tiles.goods.body")}
              cta={t("tiles.goods.cta")}
              icon={Package}
              className="min-h-[260px] md:min-h-[300px]"
            />
          </Reveal>
          <Reveal className="md:col-span-2 lg:col-span-4" delayMs={40}>
            <OfferTile
              href="/businesses"
              title={t("tiles.services.title")}
              body={t("tiles.services.body")}
              cta={t("tiles.services.cta")}
              icon={Wrench}
              className="min-h-[220px]"
            />
          </Reveal>
          <Reveal className="md:col-span-2 lg:col-span-4" delayMs={80}>
            <OfferTile
              href="/operators"
              title={t("tiles.emptySeats.title")}
              body={t("tiles.emptySeats.body")}
              cta={t("tiles.emptySeats.cta")}
              icon={Armchair}
              accent
              className="border-brand-secondary min-h-[220px]"
            />
          </Reveal>
          <Reveal className="md:col-span-2 lg:col-span-4" delayMs={120}>
            <OfferTile
              href="/contact"
              title={t("tiles.corporate.title")}
              body={t("tiles.corporate.body")}
              cta={t("tiles.corporate.cta")}
              icon={Building2}
              className="min-h-[220px]"
            />
          </Reveal>
          <Reveal className="md:col-span-6 lg:col-span-12" delayMs={60}>
            <OfferTile
              href="/waitlist"
              title={t("tiles.wallet.title")}
              body={t("tiles.wallet.body")}
              cta={t("tiles.wallet.cta")}
              icon={Wallet}
              wide
              comingSoon={t("tiles.wallet.comingSoon")}
            />
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 id="offer-roadmap-title" className="type-h2 text-text">
              {t("roadmap.title")}
            </h3>
            <p className="type-lead text-muted measure mt-3">{t("roadmap.lead")}</p>
          </Reveal>

          <Reveal className="mt-10" delayMs={60}>
            <div className="relative">
              <RouteLine
                orientation="vertical"
                className="absolute start-[5px] top-0 h-full md:hidden"
              />
              <RouteLine className="absolute inset-x-0 top-[5px] hidden md:block" />

              <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
                {roadmap.map((stop, index) => (
                  <li key={stop} className="relative ps-9 md:ps-0 md:pt-9">
                    <RouteNode live={index === 0} className="absolute start-0 top-0 z-10" />
                    <h4 className="font-heading text-link text-sm font-medium">
                      {t(`roadmap.${stop}.title`)}
                    </h4>
                    <p className="type-body text-muted mt-2">{t(`roadmap.${stop}.body`)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/waitlist" size="lg">
              {t("waitlistCta")}
              <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
            </Button>
            <Button href="/operator-preregistration" variant="accent" size="lg">
              {t("partnerCta")}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
