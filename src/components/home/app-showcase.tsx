"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "@/lib/cn";

type View = "customers" | "operators";

type AppShowcaseProps = {
  label: string;
  customersLabel: string;
  operatorsLabel: string;
  customers: ReactNode;
  operators: ReactNode;
};

export function AppShowcase({
  label,
  customersLabel,
  operatorsLabel,
  customers,
  operators,
}: AppShowcaseProps) {
  const [active, setActive] = useState<View>("customers");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabs: ReadonlyArray<{ id: View; label: string }> = [
    { id: "customers", label: customersLabel },
    { id: "operators", label: operatorsLabel },
  ];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = index === tabs.length - 1 ? 0 : index + 1;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = index === 0 ? tabs.length - 1 : index - 1;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      const next = tabs[nextIndex];
      if (next) setActive(next.id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-3">
        <span id="app-view-label" className="type-body text-muted text-sm">
          {label}
        </span>
        <div role="tablist" aria-labelledby="app-view-label" className="flex flex-wrap gap-2">
          {tabs.map((tab, index) => {
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`app-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`app-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "type-button inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                  selected
                    ? "border-brand-secondary bg-brand-secondary text-on-primary"
                    : "border-border bg-bg text-text hover:border-link dark:hover:border-link",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="app-panel-customers"
        role="tabpanel"
        aria-labelledby="app-tab-customers"
        hidden={active !== "customers"}
      >
        {customers}
      </div>
      <div
        id="app-panel-operators"
        role="tabpanel"
        aria-labelledby="app-tab-operators"
        hidden={active !== "operators"}
      >
        {operators}
      </div>
    </div>
  );
}
