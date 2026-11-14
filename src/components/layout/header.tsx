"use client";

import { ArrowRight, ChevronRight, Menu } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { CloseButton } from "@/components/layout/close-button";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { media } from "@/config/media";
import { primaryNav } from "@/config/nav";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export function Header() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const overHero = isHome && !scrolled;

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 16);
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
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        overHero ? "header-over-hero bg-transparent" : "border-border bg-bg border-b",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link href="/" prefetch={false} className="logo-plate inline-flex shrink-0 items-center">
          <Image
            src={media.logos.header.src}
            alt="Pryvo"
            width={media.logos.header.width}
            height={media.logos.header.height}
            className="block h-8 w-auto"
            preload
            unoptimized
          />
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
                      "rounded-control font-heading inline-flex min-h-11 items-center px-3 py-2 text-sm font-medium transition-colors",
                      overHero ? "text-on-dark hover:bg-on-dark/10" : "text-text hover:bg-raised",
                      active && (overHero ? "bg-on-dark/10" : "bg-raised text-link"),
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <LanguageSwitcher tone={overHero ? "onDark" : "default"} />
          <ThemeToggle tone={overHero ? "onDark" : "default"} />
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <ThemeToggle tone={overHero ? "onDark" : "default"} />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={tCommon("openMenu")}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            className={cn(
              "rounded-control inline-flex size-11 items-center justify-center border transition-colors",
              overHero
                ? "border-on-dark/35 text-on-dark hover:bg-on-dark/10"
                : "border-border text-text hover:bg-raised",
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
          <div className="flex h-18 items-center justify-between gap-4">
            <Link
              href="/"
              prefetch={false}
              className="logo-plate inline-flex shrink-0 items-center"
              onClick={() => setMenuOpen(false)}
            >
              <Image
                src={media.logos.header.src}
                alt="Pryvo"
                width={media.logos.header.width}
                height={media.logos.header.height}
                className="block h-8 w-auto"
                unoptimized
              />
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
                      <span>{t(item.key)}</span>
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
            <LanguageSwitcher fullWidth />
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
