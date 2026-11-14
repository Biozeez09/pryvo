import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & {
  label: ReactNode;
  error?: string;
};

export function Checkbox({ id, label, error, className, ...props }: CheckboxProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
        <input
          id={id}
          type="checkbox"
          className="border-border accent-brand-secondary mt-1 size-5 shrink-0 rounded"
          aria-invalid={error ? true : undefined}
          aria-describedby={error && id ? `${id}-error` : undefined}
          {...props}
        />
        <span className="type-body text-text">{label}</span>
      </label>
      {error ? (
        <p id={id ? `${id}-error` : undefined} role="alert" className="text-danger text-sm">
          {error}
        </p>
      ) : null}
    </div>
  );
}
