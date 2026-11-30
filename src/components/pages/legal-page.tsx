import { getTranslations } from "next-intl/server";

import { DocumentBody, DocumentToc, FinalActionSplit } from "@/components/pages/content-page-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

type LegalPageProps = {
  page: "privacy" | "terms";
};

const privacySections = ["who", "today", "future", "use", "sharing", "choices"] as const;
const termsSections = ["site", "launch", "marketplace", "accounts", "payments", "content", "changes"] as const;

export async function LegalPage({ page }: LegalPageProps) {
  const t = await getTranslations(`pages.${page}`);
  const sectionKeys = page === "privacy" ? privacySections : termsSections;

  const sections = sectionKeys.map((key) => {
    const base = `document.sections.${key}`;
    const paragraphs = [t(`${base}.p1`), t(`${base}.p2`)];
    if (page === "privacy" && key === "today") {
      paragraphs.push(t(`${base}.p3`));
    }
    return {
      id: `${page}-${key}`,
      title: t(`${base}.title`),
      paragraphs,
    };
  });

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroClassName="pt-24 pb-10 md:pt-28 md:pb-12"
      showClosingCta={false}
    >
      <Section id={`${page}-document`} aria-labelledby={`${page}-document-title`}>
        <Container>
          <SectionHeading id={`${page}-document-title`} title={t("document.title")} lead={t("document.lead")} />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <DocumentToc
                  label={t("document.tocLabel")}
                  items={sections.map((section) => ({ id: section.id, label: section.title }))}
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <DocumentBody
                notice={t("document.draftNotice")}
                lastUpdated={t("document.lastUpdated")}
                sections={sections}
              />
            </div>
          </div>
        </Container>
      </Section>

      <FinalActionSplit
        id={`${page}-questions`}
        title={t("final.title")}
        lead={t("final.lead")}
        note={t("final.note")}
        actions={[
          { label: t("final.faqCta"), href: "/faq", variant: "primary" },
          { label: t("final.contactCta"), href: "/contact", variant: "outline" },
        ]}
      />
    </PageShell>
  );
}
