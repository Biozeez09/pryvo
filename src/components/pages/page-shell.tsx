import { ArrowRight, ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Button, type ButtonVariant } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { cn } from "@/lib/cn";
import { Link } from "@/i18n/navigation";

export type PageHeroAction = {
  label: string;
  href: string;
  variant: ButtonVariant;
};

type PageShellProps = {
  title: string;
  intro: string;
  children: ReactNode;
  heroActions?: readonly PageHeroAction[];
  heroBackdrop?: ReactNode;
  heroBackdropClass?: string;
  heroOverlayClass?: string;
  heroClassName?: string;
  showClosingCta?: boolean;
};

export async function PageShell({
  title,
  intro,
  children,
  heroActions,
  heroBackdrop,
  heroBackdropClass,
  heroOverlayClass,
  heroClassName,
  showClosingCta = true,
}: PageShellProps) {
  const t = await getTranslations("pageShell");
  const tCommon = await getTranslations("common");

  return (
    <>
      <section
        aria-labelledby="page-title"
        className={cn(
          "corridor-texture bg-brand relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-20",
          heroBackdrop ? (heroBackdropClass ?? "travel-hero") : undefined,
          heroClassName,
        )}
      >
        {heroBackdrop ? <div className="absolute inset-0">{heroBackdrop}</div> : null}
        {heroBackdrop ? (
          <div
            className={cn("absolute inset-0", heroOverlayClass ?? "travel-hero-overlay")}
            aria-hidden="true"
          />
        ) : null}
        <Container className="relative z-10">
          <nav aria-label={t("breadcrumb")}>
            <ol className="text-on-dark/75 flex flex-wrap items-center gap-2 text-sm">
              <li>
                <Link
                  href="/"
                  prefetch={false}
                  className="hover:text-on-dark inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {tCommon("home")}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="rtl-flip size-4" />
              </li>
              <li aria-current="page" className="text-on-dark">
                {title}
              </li>
            </ol>
          </nav>

          <h1 id="page-title" className="type-page-title text-on-dark mt-5 max-w-4xl">
            {title}
          </h1>
          <p className="type-lead text-on-dark/85 measure mt-4">{intro}</p>

          {heroActions ? (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {heroActions.map((action) => (
                <Button key={action.href} href={action.href} variant={action.variant} size="lg">
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}

          <div
            aria-hidden="true"
            className="mt-9 flex max-w-xs items-center gap-3 [--pryvo-route-line:rgba(255,255,255,0.4)] [--pryvo-route-node:#ffffff]"
          >
            <RouteNode />
            <RouteLine className="flex-1" />
            <RouteNode className="border-on-dark bg-transparent" />
          </div>
        </Container>
      </section>

      {children}

      {showClosingCta ? (
        <section
          aria-labelledby="page-cta-title"
          className="corridor-texture bg-brand relative overflow-hidden"
        >
          <Container className="section-y">
            <div className="max-w-2xl">
              <h2 id="page-cta-title" className="type-h2 text-on-dark">
                {t("ctaTitle")}
              </h2>
              <p className="type-lead text-on-dark/85 measure mt-4">{t("ctaLead")}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" variant="primary" size="lg">
                  {t("ctaPrimary")}
                  <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
                </Button>
                <Button href="/operator-preregistration" variant="accent" size="lg">
                  {t("ctaSecondary")}
                </Button>
              </div>
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
