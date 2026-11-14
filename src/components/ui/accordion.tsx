import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type AccordionItem = {
  id: string;
  question: ReactNode;
  answer: ReactNode;
};

type AccordionProps = {
  items: readonly AccordionItem[];
  className?: string;
};

export function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={cn("divide-border border-border divide-y border-y", className)}>
      {items.map((item) => (
        <details key={item.id} className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-5 text-start [&::-webkit-details-marker]:hidden">
            <span className="type-h3 text-text">{item.question}</span>
            <ChevronDown
              aria-hidden="true"
              className="text-muted size-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="type-body text-muted pb-5">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
