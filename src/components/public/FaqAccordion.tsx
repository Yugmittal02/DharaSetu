'use client';

import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import type { FaqEntry } from '@/data/faqs';

interface FaqAccordionProps {
  items: FaqEntry[];
  idPrefix: string;
}

/**
 * Accessible FAQ accordion that keeps every answer rendered in the SSR DOM
 * so search engines and AI crawlers can index all Q&A content reliably.
 */
export default function FaqAccordion({ items, idPrefix }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? '');

  return (
    <div className="space-y-3" role="list">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const btnId = `${idPrefix}-faq-btn-${item.id}`;
        const panelId = `${idPrefix}-faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            role="listitem"
            className="rounded-2xl overflow-hidden transition-colors"
            style={{
              backgroundColor: 'var(--ds-white)',
              border: isOpen
                ? '1.5px solid var(--ds-forest)'
                : '1px solid var(--ds-border)',
              boxShadow: isOpen ? 'var(--ds-shadow-sm)' : 'none',
            }}
          >
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId((prev) => (prev === item.id ? '' : item.id))}
                className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer transition-colors hover:bg-[var(--ds-ivory-soft)]"
              >
                <span
                  className="text-sm sm:text-base font-extrabold leading-snug"
                  style={{
                    color: isOpen ? 'var(--ds-forest)' : 'var(--ds-charcoal)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  style={{
                    color: isOpen
                      ? 'var(--ds-forest)'
                      : 'var(--ds-charcoal-subtle)',
                  }}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className="px-5 sm:px-6 pb-5 pt-1 text-sm leading-relaxed"
                  style={{
                    color: 'var(--ds-charcoal-muted)',
                    borderTop: '1px solid var(--ds-border-subtle)',
                  }}
                >
                  <p className="pt-3">{item.answer}</p>
                  {item.hasPhoneAction && (
                    <div className="mt-3">
                      <a
                        href="tel:+918619152422"
                        tabIndex={isOpen ? undefined : -1}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold no-underline hover:underline"
                        style={{ color: 'var(--ds-forest)' }}
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>{item.phoneLabel ?? 'Call Helpline: +91 8619152422'}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
