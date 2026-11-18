import { getTranslations } from "next-intl/server";

import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const faqKeys = [
  "what",
  "live",
  "languages",
  "launch",
  "where",
  "cost",
  "fee",
  "payments",
  "verification",
  "tracking",
  "business",
  "join",
] as const;

export async function HomeFaq() {
  const t = await getTranslations("home.faq");

  const items: AccordionItem[] = faqKeys.map((key) => ({
    id: key,
    question: t(`items.${key}.question`),
    answer: t(`items.${key}.answer`),
  }));

  return (
    <Section id="faq" variant="alt" aria-labelledby="faq-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading id="faq-title" title={t("title")} lead={t("lead")} />
          </Reveal>
          <Reveal className="lg:col-span-8" delayMs={80}>
            <Accordion items={items} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
