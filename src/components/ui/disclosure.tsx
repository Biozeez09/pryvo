"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { ReactNode } from "react";

type DisclosureProps = {
  question: ReactNode;
  answer: ReactNode;
};

export function Disclosure({ question, answer }: DisclosureProps) {
  const [open, setOpen] = useState(false);
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const buttonId = `${baseId}-button`;
  const panelId = `${baseId}-panel`;

  return (
    <div className="border-border border-b">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
          className="type-h3 text-text hover:bg-raised/60 focus-visible:bg-raised/70 flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-3 py-4 text-start"
        >
          <span>{question}</span>
          <Plus
            aria-hidden="true"
            className={`text-link size-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
              open ? "rotate-45" : ""
            }`}
          />
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <div className="type-body text-muted px-3 pb-5">{answer}</div>
      </div>
    </div>
  );
}
