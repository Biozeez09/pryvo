"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

import { cn } from "@/lib/cn";
import { useHydrated } from "@/lib/use-hydrated";

type ThemeToggleProps = {
  tone?: "default" | "onDark";
  className?: string;
};

export function ThemeToggle({ tone = "default", className }: ThemeToggleProps) {
  const t = useTranslations("common");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useHydrated();

  if (!mounted) {
    return <span aria-hidden="true" className={cn("inline-block size-11", className)} />;
  }

  const isDark = resolvedTheme === "dark";
  const onDark = tone === "onDark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={t("toggleTheme")}
      title={t("toggleTheme")}
      className={cn(
        "rounded-control inline-flex size-11 items-center justify-center border transition-colors",
        onDark
          ? "border-on-dark/35 text-on-dark hover:bg-on-dark/10"
          : "border-border text-text hover:bg-raised",
        className,
      )}
    >
      {isDark ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
    </button>
  );
}
