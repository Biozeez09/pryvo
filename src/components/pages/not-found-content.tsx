import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";

export async function NotFoundContent() {
  const t = await getTranslations("notFound");
  const tCommon = await getTranslations("common");

  return (
    <div className="bg-surface pt-28 pb-20 md:pt-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-brand-secondary text-6xl font-semibold">404</p>
          <h1 className="type-h2 text-text mt-4">{t("title")}</h1>
          <p className="type-body text-muted mt-4">{t("description")}</p>
        </div>
        <Card className="mx-auto mt-10 max-w-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button href="/">
              {t("ctaHome")}
              <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
            </Button>
            <Button href="/waitlist" variant="secondary">
              {t("ctaWaitlist")}
            </Button>
          </div>
          <p className="type-body text-muted mt-6 text-center">{tCommon("preLaunch")}</p>
        </Card>
      </Container>
    </div>
  );
}
