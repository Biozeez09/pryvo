import { getTranslations } from "next-intl/server";

import { FinalActionSplit, JourneyTimeline } from "@/components/pages/content-page-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { PageHeroBackground } from "@/components/media/page-hero-background";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tabs } from "@/components/ui/tabs";
import { pageHeroSlides } from "@/config/media";

const travellerSteps = ["one", "two", "three", "four", "five"] as const;
const operatorSteps = ["one", "two", "three", "four", "five"] as const;

export async function HowItWorksPage() {
  const t = await getTranslations("pages.howItWorks");
  const tCommon = await getTranslations("common");

  const heroBackdrop = (
    <PageHeroBackground
      id="how-it-works"
      slides={pageHeroSlides.howItWorks}
      pauseLabel={tCommon("pauseSlides")}
      playLabel={tCommon("playSlides")}
    />
  );

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroBackdrop={heroBackdrop}
      heroBackdropClass="page-hero-backdrop"
      heroOverlayClass="page-hero-overlay"
      showClosingCta={false}
    >
      <Section id="planned-journeys" variant="surface" aria-labelledby="planned-journeys-title">
        <Container>
          <SectionHeading
            id="planned-journeys-title"
            title={t("process.title")}
            lead={t("process.lead")}
          />
          <div className="mt-8">
            <Tabs
              label={t("process.label")}
              items={[
                {
                  id: "travellers",
                  label: t("process.travellers.label"),
                  content: (
                    <div className="pt-8">
                      <h3 className="type-h3 text-text">{t("process.travellers.heading")}</h3>
                      <div className="mt-6">
                        <JourneyTimeline
                          steps={travellerSteps.map((key) => ({
                            title: t(`process.travellers.steps.${key}.title`),
                            body: t(`process.travellers.steps.${key}.body`),
                          }))}
                        />
                      </div>
                      <p className="type-body text-muted mt-6">{t("process.travellers.note")}</p>
                      <Button href="/waitlist" variant="primary" size="lg" className="mt-5">
                        {t("next.travellerCta")}
                      </Button>
                    </div>
                  ),
                },
                {
                  id: "operators",
                  label: t("process.operators.label"),
                  content: (
                    <div className="pt-8">
                      <h3 className="type-h3 text-text">{t("process.operators.heading")}</h3>
                      <div className="mt-6">
                        <JourneyTimeline
                          steps={operatorSteps.map((key) => ({
                            title: t(`process.operators.steps.${key}.title`),
                            body: t(`process.operators.steps.${key}.body`),
                          }))}
                        />
                      </div>
                      <p className="type-body text-muted mt-6">{t("process.operators.note")}</p>
                      <Button href="/operator-preregistration" variant="accent" size="lg" className="mt-5">
                        {t("next.operatorCta")}
                      </Button>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </Container>
      </Section>

      <FinalActionSplit
        id="choose-next-step"
        title={t("next.title")}
        lead={t("next.lead")}
        note={t("next.note")}
        variant="default"
        actions={[
          { label: t("next.travellerCta"), href: "/waitlist", variant: "primary" },
          { label: t("next.operatorCta"), href: "/operator-preregistration", variant: "accent" },
        ]}
      />
    </PageShell>
  );
}
