import { getTranslations } from "next-intl/server";

import {
  JourneyTimeline,
  TwoColumnStory,
  ValueCards,
} from "@/components/pages/content-page-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { PageHeroBackground } from "@/components/media/page-hero-background";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageHeroSlides } from "@/config/media";

export async function AboutPage() {
  const t = await getTranslations("pages.about");
  const tCommon = await getTranslations("common");

  const heroBackdrop = (
    <PageHeroBackground
      id="about"
      slides={pageHeroSlides.about}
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
      heroClassName="pt-24 pb-10 md:pt-28 md:pb-14"
      showClosingCta={false}
    >
      <Section id="story-and-values" aria-labelledby="story-and-values-title">
        <Container>
          <SectionHeading id="story-and-values-title" title={t("story.title")} lead={t("story.lead")} />
          <div className="mt-8">
            <TwoColumnStory
              missionLabel={t("story.missionLabel")}
              mission={t("story.mission")}
              paragraphs={[t("story.p1"), t("story.p2"), t("story.p3")]}
            />
          </div>
          <ValueCards
            title={t("values.title")}
            lead={t("values.lead")}
            items={["reliable", "confident", "trustworthy"].map((key) => ({
              title: t(`values.${key}.title`),
              body: t(`values.${key}.body`),
            }))}
          />
        </Container>
      </Section>

      <Section id="roadmap" variant="alt" aria-labelledby="roadmap-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <SectionHeading id="roadmap-title" title={t("roadmap.title")} lead={t("roadmap.lead")} />
              <div className="mt-8">
                <JourneyTimeline
                  steps={["now", "next", "then"].map((key) => ({
                    title: t(`roadmap.${key}.title`),
                    body: t(`roadmap.${key}.body`),
                  }))}
                />
              </div>
            </div>
            <div className="border-border bg-bg rounded-control border p-6 lg:col-span-4 lg:col-start-9">
              <h3 className="type-h3 text-text">{t("final.title")}</h3>
              <p className="type-body text-muted mt-2">{t("final.lead")}</p>
              <div className="mt-6 grid gap-3">
                <Button href="/waitlist" variant="primary" size="lg" fullWidth>
                  {t("final.waitlistCta")}
                </Button>
                <Button href="/operator-preregistration" variant="accent" size="lg" fullWidth>
                  {t("final.operatorCta")}
                </Button>
              </div>
              <p className="type-body text-muted mt-4">{t("final.note")}</p>
            </div>
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}
