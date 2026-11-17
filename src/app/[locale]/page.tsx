import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { HomeAbout } from "@/components/home/about";
import { HomeApp } from "@/components/home/app";
import { HomeBusiness } from "@/components/home/business";
import { HomeCta } from "@/components/home/cta";
import { HomeFaq } from "@/components/home/faq";
import { HomeFilm } from "@/components/home/film";
import { HomeLanguages } from "@/components/home/languages";
import { HomeOffer } from "@/components/home/offer";
import { HomeOperators } from "@/components/home/operators";
import { HomeProcess } from "@/components/home/process";
import { HomeSeats } from "@/components/home/seats";
import { HeroVideo } from "@/components/media/hero-video";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { heroLandscapeQuery, heroPortraitQuery } from "@/config/hero-media-query";
import { media } from "@/config/media";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("hero");
  const tMedia = await getTranslations("media");

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="bg-brand relative isolate flex min-h-[100svh] items-center overflow-hidden"
      >
        <link
          rel="preload"
          as="image"
          href={media.hero.poster.src}
          media={heroLandscapeQuery}
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href={media.hero.posterPortrait.src}
          media={heroPortraitQuery}
          fetchPriority="high"
        />
        <HeroVideo
          video={media.hero.video}
          poster={media.hero.poster}
          portraitPoster={media.hero.posterPortrait}
          posterAlt={tMedia("heroPoster")}
        />
        <div aria-hidden="true" className="hero-overlay absolute inset-0 z-10" />

        <Container className="relative z-20 py-32 md:py-40">
          <div className="text-hero-text max-w-3xl">
            <h1 id="hero-title" className="type-hero max-w-3xl">
              {t.rich("title", {
                accent: (chunks) => <span className="text-accent">{chunks}</span>,
              })}
            </h1>
            <p className="type-body text-on-dark/85 mt-6 max-w-xl">{t("description")}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/travel" size="lg">
                {t("primaryCta")}
                <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
              </Button>
              <Button href="/operators" variant="accent" size="lg">
                {t("secondaryCta")}
                <ArrowUpRight className="rtl-flip size-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <HomeAbout />
      <HomeProcess />
      <HomeOffer />
      <HomeFilm />
      <HomeSeats />
      <HomeOperators />
      <HomeBusiness />
      <HomeLanguages />
      <HomeApp />
      <HomeFaq />
      <HomeCta />
    </>
  );
}
