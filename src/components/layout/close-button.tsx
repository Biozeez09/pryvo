"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import type { MouseEvent } from "react";

import { cn } from "@/lib/cn";

type CloseButtonProps = {
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  tone?: "default" | "onDark";
  className?: string;
};

export function CloseButton({ onClick, tone = "default", className }: CloseButtonProps) {
  const t = useTranslations("common");

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t("closeMenu")}
      className={cn(
        "rounded-control inline-flex size-11 items-center justify-center border transition-colors",
        tone === "onDark"
          ? "border-on-dark/35 text-on-dark hover:bg-on-dark/10"
          : "border-border text-text hover:bg-raised",
        className,
      )}
    >
      <X className="size-5" aria-hidden="true" />
    </button>
  );
}
