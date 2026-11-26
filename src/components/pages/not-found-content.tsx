import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";

const recoveryLinks = [
  { key: "ctaHome", href: "/" },
  { key: "ctaTravel", href: "/travel" },
  { key: "ctaOperators", href: "/operators" },
  { key: "ctaContact", href: "/contact" },
] as const;

export async function NotFoundContent() {
  const t = await getTranslations("notFound");
  const tCommon = await getTranslations("common");

  return (
    <Section aria-labelledby="not-found-title" className="pt-24 pb-20 md:pt-28">
      <Container>
        <div className="mx-auto max-w-3xl">
          <p className="font-heading text-brand-secondary text-5xl font-semibold">404</p>
          <h1 id="not-found-title" className="type-h2 text-text mt-4">
            {t("title")}
          </h1>
          <p className="type-lead text-muted mt-4">{t("description")}</p>
          <p className="type-body text-muted mt-3">{tCommon("preLaunch")}</p>

          <div className="mt-10 flex items-center gap-3" aria-hidden="true">
            <RouteNode />
            <RouteLine className="flex-1" />
            <RouteNode />
          </div>

          <nav aria-label={tCommon("backHome")} className="mt-6">
            <ul className="grid gap-3 sm:grid-cols-2">
              {recoveryLinks.map((link, index) => (
                <li key={link.href}>
                  <Button
                    href={link.href}
                    variant={index === 0 ? "primary" : "outline"}
                    size="lg"
                    fullWidth
                  >
                    {t(link.key)}
                    <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </Section>
  );
}
