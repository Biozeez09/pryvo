import { getTranslations } from "next-intl/server";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LiveDot } from "@/components/ui/route";
import { footerGroups, homeSectionLinks } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";

type FooterColumn = {
  id: string;
  headingId: string;
  title: string;
  links: { key: string; label: string; href: string }[];
};

export async function Footer() {
  const t = await getTranslations("footer");
  const tSections = await getTranslations("footer.sections");
  const tNav = await getTranslations("nav");
  const year = new Date().getFullYear();

  const groupByTitle = new Map(footerGroups.map((group) => [group.titleKey, group]));
  const navLinks = (keys: readonly { key: string; href: string }[]) =>
    keys.map((item) => ({ key: item.key, label: tNav(item.key), href: item.href }));

  const columns: FooterColumn[] = [
    {
      id: "move",
      headingId: "footer-move",
      title: tNav("move"),
      links: navLinks(groupByTitle.get("move")?.links ?? []),
    },
    {
      id: "on-this-page",
      headingId: "footer-on-this-page",
      title: t("onThisPage"),
      links: homeSectionLinks.map((section) => ({
        key: section.key,
        label: tSections(section.key),
        href: `/#${section.id}`,
      })),
    },
    {
      id: "company",
      headingId: "footer-company",
      title: tNav("company"),
      links: navLinks(groupByTitle.get("company")?.links ?? []),
    },
    {
      id: "legal",
      headingId: "footer-legal",
      title: tNav("legal"),
      links: navLinks(groupByTitle.get("legal")?.links ?? []),
    },
  ];

  return (
    <footer className="site-footer bg-footer text-footer-text">
      <div className="container-page py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {columns.map((column) => (
            <nav key={column.id} aria-labelledby={column.headingId} className="min-w-0">
              <h2
                id={column.headingId}
                className="footer-heading font-heading text-sm font-semibold"
              >
                {column.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.key} className="min-w-0 break-words">
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="footer-link type-body inline-flex min-h-11 items-center text-sm leading-5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-footer-border mt-10 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <LiveDot className="size-2.5 shrink-0" />
              <p className="type-body text-footer-muted text-sm">{t("status")}</p>
            </div>
            <p className="text-footer-muted text-sm">
              <span dir="ltr">© {year} {siteConfig.name}</span> <span>{t("rights")}</span>{" "}
              <span className="ms-1">{t("builtFor")}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <LanguageSwitcher tone="onDark" menuPlacement="top" className="header-control" />
            <ThemeToggle tone="onDark" className="header-control" />
          </div>
        </div>
      </div>
    </footer>
  );
}
