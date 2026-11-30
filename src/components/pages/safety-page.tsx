import { getTranslations } from "next-intl/server";

import {
  FinalActionSplit,
  JourneyTimeline,
  StatusRows,
  type StatusRow,
} from "@/components/pages/content-page-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { PageHeroBackground } from "@/components/media/page-hero-background";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tabs } from "@/components/ui/tabs";
import { pageHeroSlides } from "@/config/media";

const stageKeys = ["before", "during", "after"] as const;
const statusKeys = ["verified", "pending", "expiring", "expired", "rejected"] as const;

export async function SafetyPage() {
  const t = await getTranslations("pages.safety");
  const tCommon = await getTranslations("common");

  const heroBackdrop = (
    <PageHeroBackground
      id="safety"
      slides={pageHeroSlides.safety}
      pauseLabel={tCommon("pauseSlides")}
      playLabel={tCommon("playSlides")}
    />
  );

  const statuses: StatusRow[] = statusKeys.map((key) => ({
    key,
    title: t(`statuses.${key}.title`),
    body: t(`statuses.${key}.body`),
  }));

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroBackdrop={heroBackdrop}
      heroBackdropClass="page-hero-backdrop"
      heroOverlayClass="page-hero-overlay"
      showClosingCta={false}
    >
      <Section id="planned-checks" variant="surface" aria-labelledby="planned-checks-title">
        <Container>
          <SectionHeading id="planned-checks-title" title={t("review.title")} lead={t("review.lead")} />
          <div className="mt-8">
            <Tabs
              label={t("review.label")}
              items={stageKeys.map((stage) => ({
                id: stage,
                label: t(`review.${stage}.label`),
                content: (
                  <div className="pt-8">
                    <h3 className="type-h3 text-text">{t(`review.${stage}.heading`)}</h3>
                    <div className="mt-6">
                      <JourneyTimeline
                        steps={
                          stage === "before"
                            ? ["one", "two", "three"].map((key) => ({
                                title: t(`review.before.steps.${key}.title`),
                                body: t(`review.before.steps.${key}.body`),
                              }))
                            : stage === "during"
                              ? ["four", "five", "six"].map((key) => ({
                                  title: t(`review.during.steps.${key}.title`),
                                  body: t(`review.during.steps.${key}.body`),
                                }))
                              : ["seven", "eight", "nine"].map((key) => ({
                                  title: t(`review.after.steps.${key}.title`),
                                  body: t(`review.after.steps.${key}.body`),
                                }))
                        }
                      />
                    </div>
                  </div>
                ),
              }))}
            />
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h3 className="type-h3 text-text">{t("statuses.title")}</h3>
              <p className="type-body text-muted mt-2">{t("statuses.lead")}</p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <StatusRows statuses={statuses} />
              <p className="type-body text-muted mt-4">{t("statuses.note")}</p>
            </div>
          </div>
        </Container>
      </Section>

      <FinalActionSplit
        id="ask-about-safety"
        title={t("final.title")}
        lead={t("final.lead")}
        note={t("final.note")}
        actions={[
          { label: t("final.contactCta"), href: "/contact", variant: "primary" },
          { label: t("final.faqCta"), href: "/faq", variant: "outline" },
        ]}
      />
    </PageShell>
  );
}
