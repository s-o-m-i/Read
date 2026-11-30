"use client";

import { useState, type ReactNode } from "react";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: ReactNode }[];
}) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `duas-faq-${index}`;
        return (
          <div key={item.question} className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)]">
            <h3 className="font-display text-xl">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true" className="text-[var(--gold)]">
                  {expanded ? "–" : "+"}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" hidden={!expanded} className="px-4 pb-4 leading-[1.7]">
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
