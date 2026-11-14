import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  variant?: "default" | "surface";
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
        spacing === "normal" && "py-16 md:py-24",
        spacing === "compact" && "py-10 md:py-14",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
