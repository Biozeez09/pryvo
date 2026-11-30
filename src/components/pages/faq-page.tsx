import { getTranslations } from "next-intl/server";

import { DocumentToc, FinalActionSplit } from "@/components/pages/content-page-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const groups = ["general", "travellers", "operators"] as const;
const itemKeys = ["item1", "item2", "item3", "item4"] as const;

export async function FaqPage() {
  const t = await getTranslations("pages.faq");

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroClassName="pt-24 pb-10 md:pt-28 md:pb-14"
      showClosingCta={false}
    >
      <Section id="question-topics" aria-labelledby="question-topics-title">
        <Container>
          <SectionHeading id="question-topics-title" title={t("groups.title")} lead={t("groups.lead")} />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <DocumentToc
                label={t("groups.tocLabel")}
                items={groups.map((group) => ({
                  id: `faq-${group}`,
                  label: t(`groups.${group}.label`),
                }))}
              />
              <p className="type-body text-muted mt-4">{t("groups.note")}</p>
            </div>
            <div className="grid gap-8 lg:col-span-7 lg:col-start-6">
              {groups.map((group) => (
                <div key={group} id={`faq-${group}`} className="scroll-mt-28">
                  <h3 className="type-h3 text-text">{t(`groups.${group}.label`)}</h3>
                  <div className="mt-3 border-t border-border">
                    {itemKeys.map((itemKey) => {
                      const answerKey = t(`groups.${group}.items.${itemKey}`);
                      return (
                        <Disclosure
                          key={answerKey}
                          question={t(`answers.${answerKey}.question`)}
                          answer={t(`answers.${answerKey}.answer`)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <FinalActionSplit
        id="still-need-an-answer"
        title={t("final.title")}
        lead={t("final.lead")}
        note={t("final.note")}
        actions={[
          { label: t("final.safetyCta"), href: "/safety", variant: "primary" },
          { label: t("final.contactCta"), href: "/contact", variant: "outline" },
        ]}
      />
    </PageShell>
  );
}
