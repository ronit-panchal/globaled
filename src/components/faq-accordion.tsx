"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/site-data";

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="grid gap-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <button
            key={item.question}
            type="button"
            onClick={() => setOpenIndex(isOpen ? -1 : index)}
            className="rounded-[28px] border border-slate-200 bg-white p-6 text-left shadow-[0_18px_38px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-lg font-semibold text-slate-900">
                {item.question}
              </span>
              <span className="text-2xl leading-none text-[var(--brand-blue)]">
                {isOpen ? "−" : "+"}
              </span>
            </div>
            {isOpen ? (
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
                {item.answer}
              </p>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
