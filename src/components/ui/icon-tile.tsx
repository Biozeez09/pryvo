import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

type IconTileProps = {
  icon: LucideIcon;
  tone?: "default" | "accent";
  className?: string;
};

export function IconTile({ icon: Icon, tone = "default", className }: IconTileProps) {
  return (
    <span
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-[12px]",
        tone === "accent" ? "text-accent bg-raised" : "text-link bg-raised",
        className,
      )}
    >
      <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}
