import { ArrowUpRight, Keyboard, Languages, PanelsTopLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";

const languageCards = [
  { code: "en", nativeName: "English", direction: "ltr" },
  { code: "ha", nativeName: "Hausa", direction: "ltr" },
  { code: "ar", nativeName: "العربية", direction: "rtl" },
] as const;

const commitmentIcons = [Languages, PanelsTopLeft, Keyboard] as const;

export async function HomeLanguages() {
  const t = await getTranslations("home.languages");

  return (
    <Section id="languages" variant="surface" aria-labelledby="languages-title">
      <Container>
        <Reveal>
          <SectionHeading
            id="languages-title"
            title={t("title")}
            lead={t("lead")}
            className="max-w-3xl"
          />
        </Reveal>

        <h3 className="type-h3 text-text mt-10">{t("samplesTitle")}</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {languageCards.map((language, index) => (
            <Reveal key={language.code} delayMs={index * 60}>
              <Link
                href="/"
                locale={language.code}
                prefetch={false}
                className="tile-card group flex h-full flex-col p-6 no-underline"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4
                      className="type-h3 text-text"
                      lang={language.code}
                      dir={language.direction}
                    >
                      {language.nativeName}
                    </h4>
                    <p className="type-body text-muted mt-1 text-xs">
                      {language.direction === "rtl" ? t("directionRtl") : t("directionLtr")}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="rtl-flip text-muted group-hover:text-link size-5 shrink-0 transition-colors"
                  />
                </div>
                <p
                  className="type-lead text-text mt-6 flex-1"
                  lang={language.code}
                  dir={language.direction}
                >
                  {t(`samples.${language.code}`)}
                </p>
                <span className="type-button text-link mt-6 inline-flex items-center gap-2">
                  {t("open")}
                  <span className="sr-only">: {language.nativeName}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {(["plain", "direction", "access"] as const).map((key, index) => {
            const Icon = commitmentIcons[index] ?? Languages;
            return (
              <div key={key} className="border-border flex gap-4 border-t pt-5">
                <IconTile icon={Icon} className="size-10 rounded-[10px]" />
                <div>
                  <h3 className="type-h3 text-text">{t(`commitments.${key}.title`)}</h3>
                  <p className="type-body text-muted mt-1 text-sm">{t(`commitments.${key}.body`)}</p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="type-body text-muted mt-8 text-sm">{t("reviewNote")}</p>
      </Container>
    </Section>
  );
}
