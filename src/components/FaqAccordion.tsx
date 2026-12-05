'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { FaqItem } from '@/config/site';

type FaqAccordionProps = {
  faqs: FaqItem[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-btn-${idx}`;

        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>{  setOpenIndex(isOpen ? null : idx); }}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-ink transition-colors hover:bg-tint/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-brand transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-[rgba(15,23,42,0.06)] px-5 pt-1 pb-5 text-sm leading-[1.6] text-muted"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
