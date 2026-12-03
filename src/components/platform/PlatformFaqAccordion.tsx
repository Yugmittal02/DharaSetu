'use client';

import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

interface PlatformFaqItem {
  id: string;
  question: string;
  answer: string;
  showPhone?: boolean;
}

const PLATFORM_FAQS: PlatformFaqItem[] = [
  {
    id: 'agristack-status',
    question: '1. Is DharaSetu currently connected to AgriStack or government registries?',
    answer:
      'No. DharaSetu does not currently have live API integration with government AgriStack, Apna Khata, or DLRMP portals. Our schemas organize village, landholding, and crop fields cleanly so future authorized interoperability remains feasible if and when approved.',
  },
  {
    id: 'aadhaar-protection',
    question: '2. How are sensitive identity fields such as Aadhaar handled today?',
    answer:
      'During assisted onboarding, Aadhaar display references are stored in masked form (showing only last-4 context where recorded), explicit farmer consent acknowledgement is captured before submission, and portal access is restricted by authenticated JWT/PIN roles.',
  },
  {
    id: 'offline-reality',
    question: '3. Does offline-first syncing work completely offline today?',
    answer:
      'Not yet for full submission. Center onboarding currently runs online with idempotency safeguards and instant receipts, while PWA scaffolding exists cleanly in the codebase. Full encrypted offline queueing and automatic background synchronization remain IN DEVELOPMENT on the roadmap.',
  },
  {
    id: 'consent-revocation',
    question: '4. Can farmers log in to view or revoke consent online right now?',
    answer:
      'No. Today farmers do not have direct self-service login accounts; consent is confirmed during center onboarding and reviewed via administrative governance workflows. Self-service farmer consent history and granular permission controls are PLANNED capabilities.',
  },
  {
    id: 'tech-stack',
    question: '5. What core engineering stack powers DharaSetu?',
    answer:
      'DharaSetu is built using Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Mongoose/MongoDB persistence, role-scoped JWT + 4-digit PIN authentication, and structured XLSX export generation.',
  },
  {
    id: 'technical-collaboration',
    question: '6. How can technical teams or evaluators discuss integration architecture?',
    answer:
      'Use the "Discuss Technical Collaboration" action on this page to submit your inquiry to our Bharatpur team, or reach out on +91 8619152422.',
    showPhone: true,
  },
];

export default function PlatformFaqAccordion() {
  const [openId, setOpenId] = useState<string>(PLATFORM_FAQS[0].id);

  return (
    <div className="space-y-3" role="list">
      {PLATFORM_FAQS.map((item) => {
        const isOpen = openId === item.id;
        const btnId = `platform-faq-btn-${item.id}`;
        const panelId = `platform-faq-panel-${item.id}`;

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
                onClick={() => setOpenId((p) => (p === item.id ? '' : item.id))}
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

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="px-5 sm:px-6 pb-5 pt-1 text-sm leading-relaxed"
                style={{
                  color: 'var(--ds-charcoal-muted)',
                  borderTop: '1px solid var(--ds-border-subtle)',
                }}
              >
                <p className="pt-3">{item.answer}</p>
                {item.showPhone && (
                  <div className="mt-3">
                    <a
                      href="tel:+918619152422"
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold no-underline hover:underline"
                      style={{ color: 'var(--ds-forest)' }}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Technical &amp; Partner Desk: +91 8619152422</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
