"use client";

import { ChevronDown, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useTransition } from "react";

import { localeNames, locales, type Locale } from "@/config/locales";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type LanguageSwitcherProps = {
  tone?: "default" | "onDark";
  fullWidth?: boolean;
  className?: string;
};

export function LanguageSwitcher({
  tone = "default",
  fullWidth = false,
  className,
}: LanguageSwitcherProps) {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const id = useId();
  const [isPending, startTransition] = useTransition();
  const onDark = tone === "onDark";

  function handleChange(nextLocale: string) {
    try {
      window.localStorage.setItem("pryvo-locale", nextLocale);
    } catch {
      // The site still works when storage is blocked.
    }

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale as Locale });
    });
  }

  return (
    <div className={cn("relative inline-flex items-center", fullWidth && "w-full", className)}>
      <Globe
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute start-3 size-4",
          onDark ? "text-on-dark/80" : "text-muted",
        )}
      />
      <label htmlFor={id} className="sr-only">
        {t("selectLanguage")}
      </label>
      <select
        id={id}
        value={locale}
        onChange={(event) => handleChange(event.target.value)}
        disabled={isPending}
        className={cn(
          "rounded-control font-heading min-h-11 appearance-none border bg-transparent py-2 ps-9 pe-9 text-sm font-medium transition-colors",
          onDark
            ? "border-on-dark/35 text-on-dark hover:bg-on-dark/10"
            : "border-border bg-bg text-text hover:bg-raised",
          fullWidth ? "w-full" : "min-w-[9.5rem]",
          isPending && "opacity-70",
        )}
      >
        {locales.map((item) => (
          <option key={item} value={item} lang={item}>
            {localeNames[item]}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute end-3 size-4",
          onDark ? "text-on-dark/80" : "text-muted",
        )}
      />
    </div>
  );
}
