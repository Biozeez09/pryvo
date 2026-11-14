"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { cn } from "@/lib/cn";

type ToastProps = {
  open: boolean;
  message: string;
  tone?: "info" | "success" | "error";
  onClose: () => void;
  autoCloseMs?: number;
};

const toneClasses = {
  info: "border-border",
  success: "border-success",
  error: "border-danger",
} as const;

export function Toast({ open, message, tone = "info", onClose, autoCloseMs = 6000 }: ToastProps) {
  const t = useTranslations("common");

  useEffect(() => {
    if (!open) {
      return;
    }

    const timer = window.setTimeout(onClose, autoCloseMs);
    return () => window.clearTimeout(timer);
  }, [autoCloseMs, onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-card bg-bg shadow-raised fixed end-4 bottom-4 z-[60] flex max-w-sm items-start gap-3 border p-4",
        toneClasses[tone],
      )}
    >
      <p className="type-body text-text flex-1">{message}</p>
      <button
        type="button"
        onClick={onClose}
        className="rounded-control text-muted hover:bg-raised hover:text-text inline-flex size-11 shrink-0 items-center justify-center transition-colors"
        aria-label={t("close")}
      >
        <X className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}
