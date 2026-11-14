import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

export function Select({ className, children, ...props }: ComponentPropsWithoutRef<"select">) {
  return (
    <select
      className={cn(
        "type-body rounded-control border-border bg-bg text-text min-h-11 w-full border px-3 py-2",
        "aria-invalid:border-danger",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
