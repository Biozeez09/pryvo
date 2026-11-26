import { ArrowRight, CircleAlert, Clock3, ShieldCheck, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

export type TimelineStep = {
  title: string;
  body: string;
};

type JourneyTimelineProps = {
  steps: readonly TimelineStep[];
};

const statusIcons = {
  verified: ShieldCheck,
  pending: Clock3,
  expiring: CircleAlert,
  expired: CircleAlert,
  rejected: XCircle,
} as const;

export function JourneyTimeline({ steps }: JourneyTimelineProps) {
  return (
    <ol className="grid gap-8">
      {steps.map((step, index) => (
        <li key={step.title} className="relative ps-10 lg:ps-0">
          <div className="absolute inset-block-0 inset-inline-start-[15px] hidden lg:block">
            <RouteLine orientation="vertical" className="h-full" />
          </div>
          <div className="absolute inset-block-start-1 inset-inline-start-0 lg:hidden">
            <RouteNode />
          </div>
          <div className="grid gap-2 lg:grid-cols-12 lg:gap-8">
            <div className="flex items-center gap-3 lg:col-span-4 lg:col-start-1">
              <span className="hidden lg:inline-flex">
                <RouteNode />
              </span>
              <span className="text-accent type-h3" aria-hidden="true">
                {String(index + 1)}
              </span>
              <h3 className="type-h3 text-text">{step.title}</h3>
            </div>
            <p className="type-body text-muted measure lg:col-span-7 lg:col-start-6">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export type StatusRow = {
  key: keyof typeof statusIcons;
  title: string;
  body: string;
};

export function StatusRows({ statuses }: { statuses: readonly StatusRow[] }) {
  return (
    <ul className="grid gap-3">
      {statuses.map((status) => {
        const Icon = statusIcons[status.key];
        return (
          <li
            key={status.key}
            className="border-border bg-bg flex items-start gap-4 rounded-control border p-4"
          >
            <Icon className="text-brand-secondary mt-0.5 size-6 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="type-h3 text-text">{status.title}</h3>
              <p className="type-body text-muted mt-1 break-words">{status.body}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export type FinalAction = {
  label: string;
  href: string;
  variant: "primary" | "accent" | "outline";
};

type FinalActionSplitProps = {
  id: string;
  title: string;
  lead: string;
  note?: string;
  actions: readonly FinalAction[];
  variant?: "default" | "surface" | "alt";
};

export function FinalActionSplit({
  id,
  title,
  lead,
  note,
  actions,
  variant = "surface",
}: FinalActionSplitProps) {
  return (
    <Section id={id} variant={variant} aria-labelledby={`${id}-title`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading id={`${id}-title`} title={title} lead={lead} />
            {note ? <p className="type-body text-muted mt-5">{note}</p> : null}
          </div>
          <div className="min-w-0 lg:col-span-6 lg:col-start-7">
            <ul className="relative grid min-w-0 gap-5 border-s-2 border-border ps-6">
              {actions.map((action) => (
                <li key={action.href} className="relative min-w-0">
                  <span
                    className="border-border bg-surface absolute inset-block-start-4 inset-inline-start-[-31px] size-3 rounded-full border-2"
                    aria-hidden="true"
                  />
                  <Button href={action.href} variant={action.variant} size="lg" fullWidth>
                    {action.label}
                    <span className="hidden sm:inline-flex">
                      <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
                    </span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

type DocumentTocProps = {
  label: string;
  items: readonly { id: string; label: string }[];
};

export function DocumentToc({ label, items }: DocumentTocProps) {
  return (
    <nav aria-label={label} className="border-border bg-bg-alt rounded-control border p-5">
      <h3 className="type-h3 text-text">{label}</h3>
      <ol className="mt-3 grid gap-1">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="text-link inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

type DocumentSection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
};

type DocumentBodyProps = {
  notice: string;
  lastUpdated: string;
  sections: readonly DocumentSection[];
};

export function DocumentBody({ notice, lastUpdated, sections }: DocumentBodyProps) {
  return (
    <div className="min-w-0">
      <p className="border-border text-text bg-bg-alt rounded-control border-l-4 p-4 font-medium">
        {notice}
      </p>
      <p className="type-body text-muted mt-3">{lastUpdated}</p>
      <div className="mt-8 grid gap-10">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="scroll-mt-28"
          >
            <h3 id={`${section.id}-title`} className="type-h3 text-text">
              {section.title}
            </h3>
            <div className="mt-3 grid gap-3">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-body text-muted break-words">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

type SimpleCardListProps = {
  items: readonly { title: string; body: string }[];
  className?: string;
};

export function SimpleCardList({ items, className }: SimpleCardListProps) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item.title}>
          <Card className="h-full">
            <h3 className="type-h3 text-text">{item.title}</h3>
            <p className="type-body text-muted mt-2 break-words">{item.body}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}

type ValueCardsProps = {
  title: string;
  lead: string;
  items: readonly { title: string; body: string }[];
};

export function ValueCards({ title, lead, items }: ValueCardsProps) {
  return (
    <div className="mt-12">
      <h3 className="type-h3 text-text">{title}</h3>
      <p className="type-body text-muted mt-1">{lead}</p>
      <SimpleCardList items={items} className="mt-4 lg:grid-cols-3" />
    </div>
  );
}

type PathListProps = {
  paths: readonly { title: string; body: string; href: string; label: string }[];
  note?: string;
};

export function PathList({ paths, note }: PathListProps) {
  return (
    <ul className="grid gap-4">
      {paths.map((path, index) => (
        <li
          key={path.href}
          className="border-border bg-bg grid gap-3 rounded-control border p-5 lg:grid-cols-12 lg:items-center"
        >
          <div className="flex gap-3 lg:col-span-7">
            <span className="text-accent type-h3" aria-hidden="true">
              {String(index + 1)}
            </span>
            <div className="min-w-0">
              <h3 className="type-h3 text-text">{path.title}</h3>
              <p className="type-body text-muted mt-1 break-words">{path.body}</p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:text-end">
            <Button href={path.href} variant={index === 1 ? "accent" : "outline"} size="lg">
              {path.label}
              <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
            </Button>
          </div>
          {note && index === paths.length - 1 ? (
            <p className="type-body text-muted col-span-full">{note}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

type TwoColumnStoryProps = {
  missionLabel: string;
  mission: string;
  paragraphs: readonly string[];
};

export function TwoColumnStory({ missionLabel, mission, paragraphs }: TwoColumnStoryProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="border-accent border-s-4 ps-5 lg:col-span-4">
        <p className="type-h3 text-text">{missionLabel}</p>
        <p className="type-lead text-text mt-2">{mission}</p>
      </div>
      <div className="grid gap-4 lg:col-span-7 lg:col-start-6">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="type-body text-muted break-words">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
