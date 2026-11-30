"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

type TabsProps = {
  label: string;
  items: readonly TabItem[];
};

export function Tabs({ label, items }: TabsProps) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function select(index: number) {
    const item = items[index];
    if (!item) {
      return;
    }
    setSelectedId(item.id);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    let next: number | undefined;

    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;

    if (next !== undefined) {
      event.preventDefault();
      select(next);
    }
  }

  return (
    <div data-tabs="">
      <div role="tablist" aria-label={label} className="border-border flex flex-wrap gap-2 border-b">
        {items.map((item, index) => {
          const selected = item.id === selectedId;
          return (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${baseId}-${item.id}-tab`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-${item.id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setSelectedId(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "type-button border-border text-muted min-h-12 rounded-t-control border border-b-0 px-4 py-2.5 transition-colors",
                selected
                  ? "bg-brand text-on-dark border-brand"
                  : "bg-bg hover:bg-raised hover:text-text",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          id={`${baseId}-${item.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-${item.id}-tab`}
          hidden={item.id !== selectedId}
          tabIndex={0}
          className="focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
