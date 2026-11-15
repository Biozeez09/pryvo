import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  id: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  className?: string;
  tone?: "default" | "onDark";
};

export function SectionHeading({
  id,
  title,
  lead,
  children,
  className,
  tone = "default",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 id={id} className={cn("type-h2", tone === "onDark" ? "text-on-dark" : "text-text")}>
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "type-lead measure mt-4",
            tone === "onDark" ? "text-on-dark/85" : "text-muted",
          )}
        >
          {lead}
        </p>
      ) : null}
      {children}
    </div>
  );
}
