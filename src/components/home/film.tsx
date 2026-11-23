import { ChevronDown } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { LazyVideoPlayer } from "@/components/media/lazy-video-player";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/config/media";

export async function HomeFilm() {
  const t = await getTranslations("film");
  const tMedia = await getTranslations("media");

  return (
    <Section
      id="film"
      aria-labelledby="film-title"
      data-surface="light"
      className="surface-film relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="film-route pointer-events-none absolute inset-x-0 bottom-8 hidden md:block"
      >
        <RouteLine />
      </div>
      <Container>
        <Reveal>
          <SectionHeading
            id="film-title"
            title={t("title")}
            lead={t("lead")}
            className="max-w-2xl"
          />
        </Reveal>

        <Reveal className="mt-10" delayMs={60}>
          <LazyVideoPlayer item={media.advert} posterAlt={tMedia("advertPoster")} />
        </Reveal>

        <details className="group border-border mt-8 max-w-3xl rounded-tile border">
          <summary className="text-text flex min-h-12 cursor-pointer list-none items-center gap-3 whitespace-nowrap px-5 py-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{t("transcriptShow")}</span>
            <span className="hidden group-open:inline">{t("transcriptHide")}</span>
            <ChevronDown
              className="ms-auto size-5 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="border-border border-t px-5 py-4">
            <h3 className="text-text font-heading text-sm font-medium">
              {t("transcriptTitle")}
            </h3>
            <p className="type-body text-muted measure mt-2">{t("transcript")}</p>
          </div>
        </details>
      </Container>
    </Section>
  );
}
