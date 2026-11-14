import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { media } from "@/config/media";
import { footerGroups } from "@/config/nav";
import { hasValue, siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tCommon = await getTranslations("common");
  const year = new Date().getFullYear();

  const contactItems = [
    {
      key: "email",
      label: t("email"),
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    { key: "phone", label: t("phone"), value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
    { key: "address", label: t("address"), value: siteConfig.address, href: undefined },
  ].filter((item) => hasValue(item.value));

  const socialItems = Object.entries(siteConfig.social).filter(([, value]) => hasValue(value));

  return (
    <footer className="bg-footer text-footer-text">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              prefetch={false}
              className="inline-flex"
              aria-label={siteConfig.shortName}
            >
              <Image
                src={media.logos.footer.src}
                alt="Pryvo"
                width={media.logos.footer.width}
                height={media.logos.footer.height}
                className="h-auto w-[190px]"
                unoptimized
              />
            </Link>
            <p className="type-body text-footer-muted mt-6">{t("tagline")}</p>
            <p className="type-body text-footer-muted mt-3">{t("status")}</p>
            <Link
              href="/waitlist"
              prefetch={false}
              className="font-heading text-footer-text mt-3 inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
            >
              {tCommon("joinWaitlist")}
            </Link>

            {contactItems.length > 0 ? (
              <div className="mt-6">
                <h2 className="type-h3 text-footer-text">{t("contact")}</h2>
                <dl className="mt-3 space-y-2">
                  {contactItems.map((item) => (
                    <div key={item.key}>
                      <dt className="text-footer-muted text-sm">{item.label}</dt>
                      <dd className="type-body">
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-footer-text inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-footer-text">{item.value}</span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {socialItems.length > 0 ? (
              <div className="mt-6">
                <h2 className="type-h3 text-footer-text">{t("follow")}</h2>
                <ul className="mt-2 flex flex-wrap gap-4">
                  {socialItems.map(([key, value]) => (
                    <li key={key}>
                      <a
                        href={value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-footer-muted hover:text-footer-text inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                      >
                        {key}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {footerGroups.map((group) => (
            <nav key={group.titleKey} aria-labelledby={`footer-${group.titleKey}`}>
              <h2 id={`footer-${group.titleKey}`} className="type-h3 text-footer-text">
                {tNav(group.titleKey)}
              </h2>
              <ul className="mt-3">
                {group.links.map((link) => (
                  <li key={link.key}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="text-footer-muted hover:text-footer-text inline-flex min-h-11 items-center text-sm transition-colors"
                    >
                      {tNav(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-footer-border mt-12 flex flex-col gap-5 border-t pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-footer-muted text-sm">
            <span dir="ltr">© {year} Pryvo Logistics</span> <span>{t("rights")}</span>{" "}
            <span className="ms-1">{t("builtFor")}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitcher tone="onDark" />
            <ThemeToggle tone="onDark" />
          </div>
        </div>
      </div>
    </footer>
  );
}
