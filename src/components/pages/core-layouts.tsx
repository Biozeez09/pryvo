import { ArrowRight, Check, CircleAlert, Clock3, ShieldCheck, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { MediaImage } from "@/components/media/media-image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { IconTile } from "@/components/ui/icon-tile";
import { Reveal } from "@/components/ui/reveal";
import { RouteLine, RouteNode } from "@/components/ui/route";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ImageMedia } from "@/config/media";

export type BadgeText = string;

export type BentoItem = {
  title: string;
  body?: string;
  icon: LucideIcon;
  badge?: BadgeText;
};

type BentoSectionProps = {
  id: string;
  title: string;
  lead: string;
  items: readonly BentoItem[];
  note?: string;
  variant?: "default" | "surface" | "alt";
};

export function BentoSection({
  id,
  title,
  lead,
  items,
  note,
  variant = "default",
}: BentoSectionProps) {
  const featured = items.length > 0 && items.length <= 4;

  return (
    <Section id={id} variant={variant} aria-labelledby={`${id}-title`}>
      <Container>
        <Reveal>
          <SectionHeading id={`${id}-title`} title={title} lead={lead} />
        </Reveal>
        <div
          className={`mt-10 grid gap-4 sm:grid-cols-2 ${
            featured ? "lg:grid-cols-4" : "lg:grid-cols-3 lg:gap-5"
          }`}
        >
          {items.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 60}>
              <Card
                padding="none"
                className={`h-full p-5 md:p-6 ${
                  featured && index === 0 ? "border-accent/50 bg-raised" : ""
                }`}
              >
                <IconTile icon={item.icon} tone={featured && index === 0 ? "accent" : "default"} />
                <h3 className="type-h3 text-text mt-5">{item.title}</h3>
                {item.body ? <p className="type-body text-muted mt-2 text-sm">{item.body}</p> : null}
                {item.badge ? <PlannedBadge label={item.badge} /> : null}
              </Card>
            </Reveal>
          ))}
        </div>
        {note ? (
          <Reveal>
            <p className="type-body text-muted mt-7 max-w-2xl text-sm">{note}</p>
          </Reveal>
        ) : null}
      </Container>
    </Section>
  );
}

export function PlannedBadge({ label }: { label: string }) {
  return (
    <span className="border-border text-muted mt-4 inline-flex min-h-8 items-center rounded-full border px-3 text-xs font-medium">
      {label}
    </span>
  );
}

type SplitSectionProps = {
  id: string;
  title: string;
  lead: string;
  media: ImageMedia;
  alt: string;
  points: readonly { label: string; body?: string }[];
  note?: string;
  link?: { label: string; href: string };
  reverse?: boolean;
  variant?: "default" | "surface" | "alt";
};

export function SplitSection({
  id,
  title,
  lead,
  media,
  alt,
  points,
  note,
  link,
  reverse = false,
  variant = "default",
}: SplitSectionProps) {
  return (
    <Section id={id} variant={variant} aria-labelledby={`${id}-title`}>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className={reverse ? "lg:order-2" : undefined}>
            <div className="media-fallback relative aspect-[16/10] overflow-hidden rounded-[22px]">
              <MediaImage
                item={media}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal className={reverse ? "lg:order-1" : undefined} delayMs={80}>
            <SectionHeading id={`${id}-title`} title={title} lead={lead} />
            <ul className="mt-7 space-y-5">
              {points.map((point) => (
                <li key={point.label} className="flex gap-3">
                  <span className="bg-raised text-link mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="type-h3 text-text">{point.label}</h3>
                    {point.body ? (
                      <p className="type-body text-muted mt-1 text-sm">{point.body}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
            {note ? <p className="type-body text-muted mt-6 text-sm">{note}</p> : null}
            {link ? (
              <Button href={link.href} variant="text" className="mt-6">
                {link.label}
                <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
              </Button>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

type RouteTimelineProps = {
  id: string;
  title: string;
  lead: string;
  steps: readonly { title: string; body: string }[];
  note?: string;
  variant?: "default" | "surface" | "alt";
};

export function RouteTimeline({
  id,
  title,
  lead,
  steps,
  note,
  variant = "default",
}: RouteTimelineProps) {
  return (
    <Section id={id} variant={variant} aria-labelledby={`${id}-title`}>
      <Container>
        <Reveal>
          <SectionHeading id={`${id}-title`} title={title} lead={lead} />
        </Reveal>
        <ol className="relative mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <span
            aria-hidden="true"
            className="bg-border absolute start-[5px] top-2 hidden bottom-2 w-px lg:block"
          />
          {steps.map((step, index) => (
            <li key={step.title} className="relative h-full">
              <Reveal className="flex h-full gap-4" delayMs={index * 50}>
                <span className="relative z-10 mt-1">
                  <RouteNode live={index === 0} />
                </span>
                <div className="border-border bg-bg rounded-card border p-5">
                  <p className="text-link text-xs font-semibold tracking-wide uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="type-h3 text-text mt-2">{step.title}</h3>
                  <p className="type-body text-muted mt-2 text-sm">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        {note ? (
          <Reveal>
            <p className="type-body text-muted mt-7 max-w-2xl text-sm">{note}</p>
          </Reveal>
        ) : null}
        <div aria-hidden="true" className="mt-8 flex max-w-sm items-center gap-3">
          <RouteNode />
          <RouteLine className="flex-1" />
          <RouteNode />
        </div>
      </Container>
    </Section>
  );
}

type ChecklistSectionProps = {
  id: string;
  title: string;
  lead: string;
  items: readonly string[];
  note?: string;
  variant?: "default" | "surface" | "alt";
};

export function ChecklistSection({
  id,
  title,
  lead,
  items,
  note,
  variant = "default",
}: ChecklistSectionProps) {
  return (
    <Section id={id} variant={variant} aria-labelledby={`${id}-title`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading id={`${id}-title`} title={title} lead={lead} />
          </Reveal>
          <Reveal className="lg:col-span-7" delayMs={80}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="border-border bg-bg rounded-card flex items-start gap-3 border p-4"
                >
                  <span className="text-success mt-0.5">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                  <span className="type-body text-text text-sm">{item}</span>
                </li>
              ))}
            </ul>
            {note ? <p className="type-body text-muted mt-6 text-sm">{note}</p> : null}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

type ComparisonRow = { label: string; width: string };

type ComparisonSkeletonProps = {
  id: string;
  title: string;
  lead: string;
  rows: readonly ComparisonRow[];
  caption: string;
  variant?: "default" | "surface" | "alt";
};

export function ComparisonSkeleton({
  id,
  title,
  lead,
  rows,
  caption,
  variant = "default",
}: ComparisonSkeletonProps) {
  return (
    <Section id={id} variant={variant} aria-labelledby={`${id}-title`}>
      <Container>
        <Reveal>
          <SectionHeading id={`${id}-title`} title={title} lead={lead} />
        </Reveal>
        <Reveal delayMs={80}>
          <div className="border-border bg-bg rounded-card mt-10 border p-5 md:p-8">
            <dl className="space-y-6">
              {rows.map((row, index) => (
                <div key={row.label}>
                  <dt className="type-body text-text mb-2 font-medium">{row.label}</dt>
                  <dd>
                    <div
                      role="img"
                      aria-label={`${row.label}: ${caption}`}
                      className="bg-surface h-3 overflow-hidden rounded-full"
                    >
                      <div
                        aria-hidden="true"
                        className={index % 2 === 0 ? "bg-brand h-full rounded-full" : "bg-brand-secondary/70 h-full rounded-full"}
                        style={{ inlineSize: row.width }}
                      />
                    </div>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="type-body text-muted mt-8 text-sm">{caption}</p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

const statusIcons: Record<string, LucideIcon> = {
  verified: ShieldCheck,
  pending: Clock3,
  expiring: CircleAlert,
  expired: XCircle,
  rejected: XCircle,
};

type StatusListProps = {
  statuses: readonly { key: string; title: string; body: string }[];
  lead: string;
  note: string;
};

export function StatusList({ statuses, lead, note }: StatusListProps) {
  return (
    <div className="mt-10">
      <p className="type-body text-muted measure">{lead}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {statuses.map((status) => {
          const Icon = statusIcons[status.key] ?? CircleAlert;
          return (
            <li key={status.key} className="border-border bg-bg rounded-card border p-5">
              <span className="bg-raised text-link mb-3 flex size-10 items-center justify-center rounded-full">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="type-h3 text-text">{status.title}</h3>
              <p className="type-body text-muted mt-1 text-sm">{status.body}</p>
            </li>
          );
        })}
      </ul>
      <p className="type-body text-text mt-6 max-w-2xl text-sm font-medium">{note}</p>
    </div>
  );
}

type DashboardPreviewProps = {
  labels: readonly string[];
  previewLabel: string;
  note: string;
};

export function DashboardPreview({ labels, previewLabel, note }: DashboardPreviewProps) {
  return (
    <div className="mt-10">
      <div role="img" aria-label={previewLabel} className="border-border bg-surface rounded-card border p-4 md:p-6">
        <div aria-hidden="true" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {labels.map((label, index) => (
            <div key={label} className="border-border bg-bg rounded-xl border p-5">
              <p className="type-body text-muted text-sm">{label}</p>
              <div className="bg-brand-secondary/25 mt-4 h-16 rounded-lg" />
              <div className="bg-text/10 mt-3 h-2 w-2/3 rounded-full" style={{ opacity: index % 2 === 0 ? 0.8 : 0.5 }} />
            </div>
          ))}
        </div>
      </div>
      <p className="type-body text-muted mt-5 text-sm">{note}</p>
    </div>
  );
}

type CtaBandProps = {
  title: string;
  lead: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function CtaBand({ title, lead, primary, secondary }: CtaBandProps) {
  return (
    <Section variant="alt" aria-labelledby="closing-cta-title">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="closing-cta-title" className="type-h2 text-text">
              {title}
            </h2>
            <p className="type-lead text-muted measure mt-4">{lead}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={primary.href} variant="primary" size="lg">
              {primary.label}
              <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
            </Button>
            {secondary ? (
              <Button href={secondary.href} variant="outline" size="lg">
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function SectionBody({ children }: { children: ReactNode }) {
  return <div className="type-body text-muted measure mt-5">{children}</div>;
}
