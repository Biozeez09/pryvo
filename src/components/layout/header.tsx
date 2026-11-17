"use client";

import { ArrowRight, ChevronRight, Menu } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

import { CloseButton } from "@/components/layout/close-button";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { brandMedia } from "@/config/brand-media";
import { primaryNav } from "@/config/nav";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/use-hydrated";

type HeaderLogoProps = {
  overHero: boolean;
  inSheet?: boolean;
};

function HeaderLogo({ overHero, inSheet = false }: HeaderLogoProps) {
  return (
    <>
      <Image
        src={brandMedia.logos.headerWhite.src}
        alt="Pryvo Logistics"
        width={brandMedia.logos.headerWhite.width}
        height={brandMedia.logos.headerWhite.height}
        className={cn(
          "block h-8 w-auto",
          inSheet ? "hidden dark:block" : overHero ? "block" : "hidden dark:block",
        )}
        unoptimized
      />
      <Image
        src={brandMedia.logos.headerNavy.src}
        alt="Pryvo Logistics"
        width={brandMedia.logos.headerNavy.width}
        height={brandMedia.logos.headerNavy.height}
        className={cn(
          "block h-8 w-auto",
          inSheet ? "block dark:hidden" : overHero ? "hidden" : "block dark:hidden",
        )}
        unoptimized
      />
    </>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mounted = useHydrated();
  const { resolvedTheme } = useTheme();

  const isHome = pathname === "/";
  const overHero = isHome && !scrolled;
  const isDark = mounted && resolvedTheme === "dark";
  const onDarkSurface = overHero || isDark;
  const solid = scrolled || !isHome;

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (menuOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-50"
      data-scrolled={solid}
      data-over-hero={overHero}
    >
      <div className="container-page flex h-full items-center justify-between gap-4">
        <Link href="/" prefetch={false} className="inline-flex shrink-0 items-center">
          <HeaderLogo overHero={overHero} />
        </Link>

        <nav aria-label={tCommon("menu")} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "nav-link rounded-control font-heading inline-flex min-h-11 items-center px-3 py-2 text-sm font-medium",
                      active && "nav-link-active",
                    )}
                  >
                    <span className="inline-flex items-center gap-2">{t(item.key)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <LanguageSwitcher
            tone={onDarkSurface ? "onDark" : "default"}
            className="header-control"
          />
          <ThemeToggle tone={onDarkSurface ? "onDark" : "default"} className="header-control" />
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <ThemeToggle tone={onDarkSurface ? "onDark" : "default"} />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={tCommon("openMenu")}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            className={cn(
              "header-control rounded-control inline-flex size-11 items-center justify-center border",
              onDarkSurface ? "border-on-dark/35 text-on-dark" : "border-border text-text",
            )}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        className="mobile-menu"
        aria-label={tCommon("menu")}
        onClose={() => setMenuOpen(false)}
      >
        <div className="container-page flex min-h-full flex-col py-3">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link
              href="/"
              prefetch={false}
              className="inline-flex shrink-0 items-center"
              onClick={() => setMenuOpen(false)}
            >
              <HeaderLogo overHero={overHero} inSheet />
            </Link>
            <CloseButton onClick={() => setMenuOpen(false)} />
          </div>

          <nav aria-label={tCommon("menu")} className="mt-2">
            <ul>
              {primaryNav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "border-border font-heading flex min-h-12 items-center justify-between gap-4 border-b py-3 text-lg font-medium",
                        active ? "text-link" : "text-text",
                      )}
                    >
                      <span className="inline-flex items-center gap-3">
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="bg-brand-secondary size-2 rounded-full"
                          />
                        ) : null}
                        {t(item.key)}
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="text-muted rtl-flip size-5 shrink-0"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-border mt-auto space-y-4 border-t pt-6 pb-4">
            <LanguageSwitcher fullWidth menuPlacement="top" />
            <div className="flex items-center justify-between gap-4">
              <span className="font-heading text-muted text-sm font-medium">
                {tCommon("theme")}
              </span>
              <ThemeToggle />
            </div>
            <Button href="/waitlist" fullWidth onClick={() => setMenuOpen(false)}>
              {tCommon("joinWaitlist")}
              <ArrowRight className="rtl-flip size-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
