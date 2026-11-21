"use client";

import { ChevronDown } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { cn } from "@/lib/cn";

export type FaqCategory = "general" | "travellers" | "operators";
export type FaqFilter = "all" | FaqCategory;

export type FaqEntry = {
  id: string;
  index: string;
  question: string;
  answer: string;
  category: FaqCategory;
};

type FaqHubProps = {
  entries: readonly FaqEntry[];
  categoryLabel: string;
  categories: ReadonlyArray<{ id: FaqFilter; label: string }>;
};

export function FaqHub({ entries, categoryLabel, categories }: FaqHubProps) {
  const [activeFilter, setActiveFilter] = useState<FaqFilter>("all");
  const [openItems, setOpenItems] = useState<string[]>([]);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelId = `${baseId}-questions`;
  const visibleEntries = entries.filter(
    (entry) => activeFilter === "all" || entry.category === activeFilter,
  );

  function selectFilter(filter: FaqFilter) {
    setActiveFilter(filter);
    setOpenItems([]);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = index === categories.length - 1 ? 0 : index + 1;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = index === 0 ? categories.length - 1 : index - 1;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = categories.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      const next = categories[nextIndex];
      if (next) selectFilter(next.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  function toggle(id: string) {
    setOpenItems((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function handleQuestionKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = visibleEntries.length - 1;
    let nextIndex: number | undefined;

    if (event.key === "ArrowDown") nextIndex = index === lastIndex ? 0 : index + 1;
    if (event.key === "ArrowUp") nextIndex = index === 0 ? lastIndex : index - 1;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = lastIndex;

    if (nextIndex !== undefined) {
      event.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div>
      <p id={`${baseId}-filter-label`} className="type-body text-muted text-sm">
        {categoryLabel}
      </p>
      <div
        role="tablist"
        aria-labelledby={`${baseId}-filter-label`}
        className="mt-3 flex flex-wrap gap-2"
      >
        {categories.map((category, index) => {
          const selected = activeFilter === category.id;
          return (
            <button
              key={category.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${baseId}-tab-${category.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectFilter(category.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={cn(
                "type-button inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                selected
                  ? "border-brand-secondary bg-brand-secondary text-on-primary"
                  : "border-border bg-bg text-text hover:border-link dark:hover:border-link",
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${activeFilter}`}
        className="mt-6 space-y-3"
      >
        {visibleEntries.map((entry, index) => {
          const isOpen = openItems.includes(entry.id);
          const buttonId = `${baseId}-${entry.id}-button`;
          const answerId = `${baseId}-${entry.id}-answer`;

          return (
            <article
              key={entry.id}
              className="faq-card rounded-[12px] border border-border bg-bg dark:border-[#23406B] dark:bg-[#071427]"
            >
              <h3>
                <button
                  ref={(element) => {
                    buttonRefs.current[index] = element;
                  }}
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggle(entry.id)}
                  onKeyDown={(event) => handleQuestionKeyDown(event, index)}
                  className={cn(
                    "focus-visible:bg-raised/70 hover:bg-raised/60 flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 rounded-control px-4 py-4 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="type-button text-link shrink-0" aria-hidden="true">
                      {entry.index}
                    </span>
                    <span className="type-h3 text-text">{entry.question}</span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "text-muted size-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
              </h3>
              <div
                id={answerId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                className={cn(
                  "grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="type-body text-muted measure px-4 pb-5">{entry.answer}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
