import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type CardProps = ComponentPropsWithoutRef<"div"> & {
  variant?: "default" | "surface" | "raised";
  padding?: "none" | "normal" | "large";
};

const variantClasses = {
  default: "bg-bg",
  surface: "bg-surface",
  raised: "bg-raised",
} as const;

const paddingClasses = {
  none: "",
  normal: "p-6",
  large: "p-8",
} as const;

export function Card({
  variant = "default",
  padding = "normal",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border-border shadow-card border",
        variantClasses[variant],
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
