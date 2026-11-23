import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { LiveDot, RouteLine, RouteNode } from "@/components/ui/route";
import { media } from "@/config/media";
import { footerGroups, homeSectionLinks } from "@/config/nav";
import { hasValue, siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";

export async function Footer() {
  const t = await getTranslations("footer");
  const tSections = await getTranslations("footer.sections");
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
    <footer className="site-footer bg-footer text-footer-text">
      <div className="container-page py-12 md:py-16">
        <nav
          aria-labelledby="footer-on-this-page"
          className="[--pryvo-route-line:rgba(16,185,129,0.65)] [--pryvo-route-node:#10B981] [--pryvo-route-node-ring:#0B1F3A] border-footer-border border-b pb-6"
        >
          <div className="flex flex-row flex-wrap items-center gap-x-6 gap-y-2">
            <h2 id="footer-on-this-page" className="footer-heading type-body shrink-0 font-medium">
              {t("onThisPage")}
            </h2>
            <RouteNode />
            <RouteLine className="hidden w-12 shrink-0 sm:block" />
            <ul className="flex flex-row flex-wrap items-center gap-x-6 gap-y-2">
              {homeSectionLinks.map((section) => (
                <li key={section.key}>
                  <Link
                    href={`/#${section.id}`}
                    prefetch={false}
                    className="footer-link type-body inline-flex min-h-11 items-center text-sm"
                  >
                    {tSections(section.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="grid gap-8 border-footer-border border-t pt-10 md:grid-cols-4 lg:grid-cols-[4fr_2.7fr_2.7fr_2.6fr] lg:gap-10">
          <div className="min-w-0">
            <Link
              href="/"
              prefetch={false}
              className="inline-flex"
              aria-label={siteConfig.shortName}
            >
              <Image
                src={media.logos.footerWhite.src}
                alt="Pryvo Logistics"
                width={media.logos.footerWhite.width}
                height={media.logos.footerWhite.height}
                className="h-auto w-[96px] md:w-[104px]"
                unoptimized
              />
            </Link>
            <p className="type-body text-footer-muted mt-4 text-sm">{t("tagline")}</p>
            <div className="mt-4 flex items-center gap-2">
              <LiveDot className="size-2.5 shrink-0" />
              <p className="type-body text-footer-muted text-xs">{t("status")}</p>
            </div>
            <Button href="/waitlist" variant="accent" className="mt-4">
              {tCommon("joinWaitlist")}
            </Button>

            {contactItems.length > 0 ? (
              <div className="mt-6">
                <h2 className="type-h3 text-footer-text">{t("contact")}</h2>
                <dl className="mt-3 space-y-2">
                  {contactItems.map((item) => (
                    <div key={item.key}>
                      <dt className="text-footer-muted text-sm">{item.label}</dt>
                      <dd className="type-body">
                        {item.href ? (
                          <a href={item.href} className="footer-link inline-flex min-h-11 items-center">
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
                        className="footer-link inline-flex min-h-11 items-center"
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
            <nav
              key={group.titleKey}
              aria-labelledby={`footer-${group.titleKey}`}
              className="min-w-0"
            >
              <h2 id={`footer-${group.titleKey}`} className="footer-heading type-h3">
                {tNav(group.titleKey)}
              </h2>
              <ul className="mt-3">
                {group.links.map((link) => (
                  <li key={link.key}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="footer-link type-body inline-flex min-h-11 items-center text-sm"
                    >
                      {tNav(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-footer-border mt-12 flex flex-col gap-4 border-t pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-footer-muted text-sm md:whitespace-nowrap">
            <span dir="ltr">© {year} Pryvo Logistics</span> <span>{t("rights")}</span>{" "}
            <span className="ms-1">{t("builtFor")}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2 md:justify-end">
            <LanguageSwitcher tone="onDark" menuPlacement="top" className="header-control" />
            <ThemeToggle tone="onDark" className="header-control" />
          </div>
        </div>
      </div>
    </footer>
  );
}
