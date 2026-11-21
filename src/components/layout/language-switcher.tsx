"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

import { localeNames, locales, type Locale } from "@/config/locales";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type LanguageSwitcherProps = {
  tone?: "default" | "onDark";
  fullWidth?: boolean;
  className?: string;
  menuPlacement?: "top" | "bottom";
};

export function LanguageSwitcher({
  tone = "default",
  fullWidth = false,
  className,
  menuPlacement = "bottom",
}: LanguageSwitcherProps) {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const id = useId();
  const menuId = `${id}-menu`;
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const onDark = tone === "onDark";

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  function closeMenu(returnFocus = false) {
    setOpen(false);
    if (returnFocus) {
      buttonRef.current?.focus();
    }
  }

  function rememberLocale(nextLocale: Locale) {
    try {
      window.localStorage.setItem("pryvo-locale", nextLocale);
    } catch {
      // The site still works when storage is blocked.
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      closeMenu(true);
    }
  }

  return (
    <nav
      ref={containerRef}
      aria-label={t("language")}
      onKeyDown={handleKeyDown}
      className={cn("relative inline-flex", fullWidth && "w-full", className)}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`${t("selectLanguage")}: ${localeNames[locale as Locale]}`}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "rounded-control font-heading inline-flex min-h-11 items-center gap-2 border px-3 py-2 text-sm font-medium transition-colors",
          onDark
            ? "border-on-dark/35 text-on-dark hover:bg-on-dark/10"
            : "border-border bg-bg text-text hover:bg-raised",
          fullWidth ? "w-full justify-between" : "min-w-[9.5rem]",
        )}
      >
        <Globe
          aria-hidden="true"
          className={cn("size-4", onDark ? "text-on-dark/80" : "text-muted")}
        />
        <span className="flex-1 text-start">{localeNames[locale as Locale]}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 transition-transform",
            open && "rotate-180",
            onDark ? "text-on-dark/80" : "text-muted",
          )}
        />
      </button>

      {open ? (
        <ul
          id={menuId}
          aria-label={t("language")}
          className={cn(
            "border-border bg-bg shadow-raised rounded-control absolute z-50 min-w-full overflow-hidden border p-1",
            fullWidth ? "inset-x-0" : "end-0",
            menuPlacement === "top" ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          {locales.map((item) => {
            const selected = item === locale;
            return (
              <li key={item}>
                <Link
                  href={pathname}
                  locale={item}
                  lang={item}
                  hrefLang={item}
                  aria-current={selected ? "true" : undefined}
                  onClick={() => {
                    rememberLocale(item);
                    closeMenu();
                  }}
                  prefetch={false}
                  className={cn(
                    "rounded-control font-body flex min-h-11 items-center justify-between gap-3 whitespace-nowrap px-3 py-2 text-sm",
                    selected ? "text-link bg-raised" : "text-text hover:bg-raised",
                  )}
                >
                  <span lang={item} dir={item === "ar" ? "rtl" : "ltr"}>
                    {localeNames[item]}
                  </span>
                  {selected ? <Check aria-hidden="true" className="size-4 shrink-0" /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </nav>
  );
}
