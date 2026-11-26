import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LiveDot, RouteLine, RouteNode } from "@/components/ui/route";
import { brandMedia } from "@/config/brand-media";
import { footerGroups, homeSectionLinks } from "@/config/nav";
import { hasValue, siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export async function Footer() {
  const t = await getTranslations("footer");
  const tSections = await getTranslations("footer.sections");
  const tNav = await getTranslations("nav");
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
  const groupSpans = ["lg:col-span-4", "lg:col-span-3", "lg:col-span-3"];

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

        <div className="grid gap-8 border-footer-border border-t pt-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-2">
            <Link
              href="/"
              prefetch={false}
              className="inline-flex rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-dark"
              aria-label={t("brandHome")}
            >
              <Image
                src={brandMedia.logos.icon512.src}
                alt=""
                width={brandMedia.logos.icon512.width}
                height={brandMedia.logos.icon512.height}
                className="block size-11 brightness-0 invert transition duration-200 ease-out hover:scale-105 hover:opacity-90 motion-reduce:transform-none motion-reduce:transition-none"
                unoptimized
              />
            </Link>
          </div>

          {footerGroups.map((group, index) => (
            <nav
              key={group.titleKey}
              aria-labelledby={`footer-${group.titleKey}`}
              className={cn("min-w-0", groupSpans[index] ?? "lg:col-span-3")}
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

        {contactItems.length > 0 || socialItems.length > 0 ? (
          <div className="border-footer-border mt-10 grid gap-8 border-t pt-8 md:grid-cols-2">
            {contactItems.length > 0 ? (
              <div className="min-w-0">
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
              <div className="min-w-0">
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
        ) : null}

        <div className="border-footer-border mt-10 flex flex-col gap-4 border-t pt-6 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex items-start gap-2">
              <LiveDot className="mt-1.5 size-2.5 shrink-0" />
              <p className="type-body text-footer-muted text-sm">{t("status")}</p>
            </div>
            <p className="text-footer-muted text-sm">
              <span dir="ltr">© {year} Pryvo Logistics</span> <span>{t("rights")}</span>{" "}
              <span className="ms-1">{t("builtFor")}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 md:justify-end">
            <LanguageSwitcher tone="onDark" menuPlacement="top" className="header-control" />
            <ThemeToggle tone="onDark" className="header-control" />
          </div>
        </div>
      </div>
    </footer>
  );
}
