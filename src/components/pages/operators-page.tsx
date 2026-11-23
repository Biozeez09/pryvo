import {
  BadgeCheck,
  Bike,
  Boxes,
  Briefcase,
  Bus,
  CarFront,
  CarTaxiFront,
  Package,
  Sparkles,
  Truck,
  Wallet,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import {
  BentoSection,
  ChecklistSection,
  CtaBand,
  DashboardPreview,
  RouteTimeline,
  StatusList,
  type BentoItem,
} from "@/components/pages/core-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { MediaImage } from "@/components/media/media-image";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/config/media";

const operatorTypes = [
  { key: "busOperators", icon: Bus },
  { key: "shuttleVans", icon: CarFront },
  { key: "keke", icon: Bike },
  { key: "taxi", icon: CarTaxiFront },
  { key: "dispatch", icon: Package },
  { key: "truckOwners", icon: Truck },
  { key: "smallLogistics", icon: Boxes },
] as const;

const earnWays = [
  { key: "seats", icon: BadgeCheck },
  { key: "cargo", icon: Package },
  { key: "business", icon: Briefcase },
] as const;

const partnerBenefits = [
  { key: "commission", icon: Wallet },
  { key: "early", icon: Sparkles },
  { key: "promotion", icon: BadgeCheck },
  { key: "badge", icon: Sparkles },
] as const;

const verificationSteps = [
  "profile",
  "driver",
  "vehicle",
  "documents",
  "inspection",
  "payment",
  "safety",
  "agreement",
  "review",
] as const;

const readyItems = ["identity", "licence", "vehicleDocs", "phone", "bank"] as const;

const statuses = ["verified", "pending", "expiring", "expired", "rejected"] as const;

const faqKeys = ["free", "paid", "documents", "duration", "list"] as const;

export async function OperatorsPage() {
  const t = await getTranslations("pages.operators");
  const tCommon = await getTranslations("common");
  const tMedia = await getTranslations("media");

  const whoItems: BentoItem[] = operatorTypes.map(({ key, icon }) => ({
    title: t(`who.types.${key}`),
    icon,
  }));

  const earnItems: BentoItem[] = earnWays.map(({ key, icon }) => ({
    title: t(`earn.ways.${key}.title`),
    body: t(`earn.ways.${key}.body`),
    icon,
    badge: key === "business" ? tCommon("comingSoon") : undefined,
  }));

  const partnerItems: BentoItem[] = partnerBenefits.map(({ key, icon }) => ({
    title: t(`partners.benefits.${key}.title`),
    body: t(`partners.benefits.${key}.body`),
    icon,
  }));

  const faqItems: AccordionItem[] = faqKeys.map((key) => ({
    id: key,
    question: t(`faq.items.${key}.question`),
    answer: t(`faq.items.${key}.answer`),
  }));

  const heroBackdrop = (
    <>
      <MediaImage
        item={media.pages.operators}
        alt={tMedia("operatorBg1")}
        className="operators-hero-slide operators-hero-slide-one"
        sizes="100vw"
        preload
        fetchPriority="high"
      />
      <MediaImage
        item={media.pages.operatorsBg2}
        alt={tMedia("operatorBg2")}
        className="operators-hero-slide operators-hero-slide-two"
        sizes="100vw"
      />
      <MediaImage
        item={media.pages.operatorsBg3}
        alt={tMedia("operatorBg3")}
        className="operators-hero-slide operators-hero-slide-three"
        sizes="100vw"
      />
    </>
  );

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroBackdrop={heroBackdrop}
      heroBackdropClass="operators-hero"
      heroOverlayClass="operators-hero-overlay"
      heroActions={[
        { label: t("hero.primaryCta"), href: "/operator-preregistration", variant: "accent" },
        { label: t("hero.secondaryCta"), href: "#verification", variant: "inverseOutline" },
      ]}
    >
      <BentoSection
        id="who-can-join"
        title={t("who.title")}
        lead={t("who.lead")}
        items={whoItems}
        note={t("who.note")}
        variant="alt"
      />

      <BentoSection
        id="how-you-earn"
        title={t("earn.title")}
        lead={t("earn.lead")}
        items={earnItems}
        note={t("earn.plannedNote")}
      />

      <BentoSection
        id="founding-partners"
        title={t("partners.title")}
        lead={t("partners.lead")}
        items={partnerItems}
        note={`${t("partners.firstHundred")} ${t("partners.plannedNote")}`}
        variant="surface"
      />

      <div id="verification">
        <RouteTimeline
          id="verification-steps"
          title={t("join.title")}
          lead={t("join.lead")}
          steps={verificationSteps.map((key) => ({
            title: t(`join.steps.${key}.title`),
            body: t(`join.steps.${key}.body`),
          }))}
        />
        <ChecklistSection
          id="what-to-have-ready"
          title={t("join.ready.title")}
          lead={t("join.lead")}
          items={readyItems.map((key) => t(`join.ready.items.${key}`))}
          note={t("join.finalNote")}
          variant="alt"
        />
        <Section id="verification-status" aria-labelledby="verification-status-title">
          <Container>
            <Reveal>
              <SectionHeading
                id="verification-status-title"
                title={t("join.statuses.title")}
                lead={t("join.statuses.lead")}
              />
            </Reveal>
            <StatusList
              statuses={statuses.map((key) => ({
                key,
                title: t(`join.statuses.${key}.title`),
                body: t(`join.statuses.${key}.body`),
              }))}
              lead={t("join.statuses.lead")}
              note={t("join.statuses.note")}
            />
          </Container>
        </Section>
      </div>

      <Section id="operator-dashboard" variant="surface" aria-labelledby="operator-dashboard-title">
        <Container>
          <Reveal>
            <SectionHeading
              id="operator-dashboard-title"
              title={t("dashboard.title")}
              lead={t("dashboard.lead")}
            />
          </Reveal>
          <DashboardPreview
            labels={[
              t("dashboard.labels.earnings"),
              t("dashboard.labels.routes"),
              t("dashboard.labels.bookings"),
              t("dashboard.labels.reviews"),
              t("dashboard.labels.fuel"),
            ]}
            previewLabel={t("dashboard.previewLabel")}
            note={t("dashboard.plannedNote")}
          />
        </Container>
      </Section>

      <Section id="operators-faq" aria-labelledby="operators-faq-title">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                id="operators-faq-title"
                title={t("faq.title")}
                lead={t("faq.lead")}
              />
            </Reveal>
            <Reveal className="lg:col-span-8" delayMs={80}>
              <Accordion items={faqItems} />
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand
        title={t("title")}
        lead={t("lead")}
        primary={{ label: t("hero.primaryCta"), href: "/operator-preregistration" }}
        secondary={{ label: t("faq.title"), href: "#operators-faq" }}
      />
    </PageShell>
  );
}
