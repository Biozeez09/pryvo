import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageShell } from "@/components/pages/page-shell";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type PlaceholderPageProps = {
  titleKey: string;
};

export async function PlaceholderPage({ titleKey }: PlaceholderPageProps) {
  const tPages = await getTranslations("pages");
  const tPlaceholder = await getTranslations("placeholder");
  const tCommon = await getTranslations("common");

  const title = tPages(`${titleKey}.title`);
  const intro = tPages(`${titleKey}.lead`);

  return (
    <PageShell title={title} intro={intro}>
      <Section aria-labelledby="placeholder-title">
        <Container>
          <div className="max-w-2xl">
            <h2 id="placeholder-title" className="type-h2 text-text">
              {tPlaceholder("notice")}
            </h2>
            <p className="type-body text-muted measure mt-3">{tPlaceholder("body")}</p>
            <div className="mt-6">
              <Button href="/" variant="primary">
                <ArrowLeft className="rtl-flip size-5" aria-hidden="true" />
                {tCommon("backHome")}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}
