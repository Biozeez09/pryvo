import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  variant?: "default" | "surface" | "alt";
  spacing?: "normal" | "compact" | "none";
};

export function Section({
  variant = "default",
  spacing = "normal",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        variant === "surface" && "bg-surface",
        variant === "alt" && "bg-bg-alt",
        spacing === "normal" && "section-y",
        spacing === "compact" && "py-10 md:py-14",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
