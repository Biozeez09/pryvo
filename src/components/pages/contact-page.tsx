import { getTranslations } from "next-intl/server";

import { FinalActionSplit, PathList } from "@/components/pages/content-page-layouts";
import { PageShell } from "@/components/pages/page-shell";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { hasValue, siteConfig } from "@/config/site";

type Channel = {
  key: string;
  value: string;
  href?: string;
};

export async function ContactPage() {
  const t = await getTranslations("pages.contact");

  const channels: Channel[] = [
    {
      key: "email",
      value: siteConfig.email,
      href: hasValue(siteConfig.email) ? `mailto:${siteConfig.email}` : undefined,
    },
    {
      key: "phone",
      value: siteConfig.phone,
      href: hasValue(siteConfig.phone) ? `tel:${siteConfig.phone}` : undefined,
    },
    { key: "address", value: siteConfig.address },
    ...Object.entries(siteConfig.social).map(([key, value]) => ({
      key,
      value,
      href: hasValue(value) ? value : undefined,
    })),
  ].filter((channel) => hasValue(channel.value));

  const firstChannel = channels.find((channel) => channel.href);
  const channelPath = firstChannel
    ? {
        title: t(`channels.${firstChannel.key}` as "channels.email"),
        body: firstChannel.value,
        href: firstChannel.href as string,
        label: firstChannel.value,
      }
    : {
        title: t("paths.faq.title"),
        body: t("paths.faq.body"),
        href: "/faq",
        label: t("final.faqCta"),
      };

  return (
    <PageShell
      title={t("title")}
      intro={t("lead")}
      heroClassName="pt-24 pb-10 md:pt-28 md:pb-14"
      showClosingCta={false}
    >
      <Section id="contact-paths" aria-labelledby="contact-paths-title">
        <Container>
          <SectionHeading id="contact-paths-title" title={t("paths.title")} lead={t("paths.lead")} />
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Card className="h-full">
                <h3 className="type-h3 text-text">{t("channels.title")}</h3>
                <p className="type-body text-muted mt-2">{t("channels.lead")}</p>
                {channels.length > 0 ? (
                  <ul className="mt-5 grid gap-3">
                    {channels.map((channel) => (
                      <li key={channel.key} className="type-body text-text break-words">
                        <span className="font-medium">{t(`channels.${channel.key}` as "channels.email")}:</span>{" "}
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="text-link break-all underline-offset-4 hover:underline"
                          >
                            {channel.value}
                          </a>
                        ) : (
                          channel.value
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="type-body text-muted mt-5">{t("channels.none")}</p>
                )}
                <p className="type-body text-muted mt-5">{t("channels.note")}</p>
              </Card>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <PathList
                paths={[
                  {
                    title: t("paths.operator.title"),
                    body: t("paths.operator.body"),
                    href: "/operator-preregistration",
                    label: t("paths.operator.title"),
                  },
                  {
                    title: t("paths.business.title"),
                    body: t("paths.business.body"),
                    href: "/businesses",
                    label: t("paths.business.title"),
                  },
                  channelPath,
                ]}
              />
            </div>
          </div>
        </Container>
      </Section>

      <FinalActionSplit
        id="contact-updates"
        title={t("final.title")}
        lead={t("final.lead")}
        note={t("final.note")}
        actions={[{ label: t("final.faqCta"), href: "/faq", variant: "primary" }]}
      />
    </PageShell>
  );
}
