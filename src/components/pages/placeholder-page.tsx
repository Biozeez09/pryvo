import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type PlaceholderPageProps = {
  titleKey: string;
};

export async function PlaceholderPage({ titleKey }: PlaceholderPageProps) {
  const tPages = await getTranslations("pages");
  const tPlaceholder = await getTranslations("placeholder");
  const tCommon = await getTranslations("common");

  return (
    <>
      <div className="bg-surface pt-28 pb-14 md:pt-32 md:pb-20">
        <Container>
          <div className="max-w-3xl">
            <p className="type-body font-heading text-link text-sm font-medium">
              {tCommon("preLaunch")}
            </p>
            <h1 className="type-h2 text-text mt-3">{tPages(`${titleKey}.title`)}</h1>
            <p className="type-body text-muted mt-5 max-w-2xl">{tPages(`${titleKey}.lead`)}</p>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <Card className="max-w-2xl">
            <h2 className="type-h3 text-text">{tPlaceholder("notice")}</h2>
            <p className="type-body text-muted mt-3">{tPlaceholder("body")}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/waitlist">
                {tPlaceholder("cta")}
                <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
              </Button>
              <Button href="/" variant="secondary">
                {tCommon("backHome")}
              </Button>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
