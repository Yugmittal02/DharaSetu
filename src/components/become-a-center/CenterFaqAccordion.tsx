'use client';

import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

interface CenterFaqItem {
  id: string;
  question: string;
  answer: string;
  showPhone?: boolean;
}

const CENTER_FAQS: CenterFaqItem[] = [
  {
    id: 'who-can-apply',
    question: '1. Who can apply to become a DharaSetu Center?',
    answer:
      'Existing CSC / VLE operators, rural digital seva desks, agri-service coordinators, and local village entrepreneurs with a trusted physical desk and basic digital equipment can submit an application inquiry.',
  },
  {
    id: 'login-vs-apply',
    question:
      '2. Why cannot new operators sign up directly on the Center Login page?',
    answer:
      'The Center Login portal (/center/login) is strictly for already-approved operators using an Admin-issued Operator ID, registered mobile number, and security PIN. New applicants first submit an onboarding inquiry so district teams can verify readiness and provision credentials safely.',
  },
  {
    id: 'portal-tools',
    question: '3. What tools are available inside the Center Operator Portal?',
    answer:
      'Approved operators access the Center Dashboard (/center/dashboard), 6-step Farmer Onboarding (/center/add-farmer) with duplicate checks and consent capture, My Farmers tracking, downloadable receipts and spreadsheet exports, wallet/commission tracking, and direct helpdesk support.',
  },
  {
    id: 'farmer-pricing-rule',
    question: '4. Can DharaSetu Centers charge farmers for creating a profile?',
    answer:
      'No. Under DharaSetu’s core business principles, farmer access and profile creation remain free for farmers. Applicable internal operator settlement structures are reviewed directly during authorized onboarding.',
  },
  {
    id: 'commission-terms',
    question: '5. How are operator commercial terms and commissions structured?',
    answer:
      'DharaSetu tracks operator wallet balances and commissions inside the authenticated portal based on admin-configured settings. Exact commercial terms, eligibility criteria, and district guidelines are shared directly with applicants during verification review rather than published as blanket public guarantees.',
  },
  {
    id: 'priority-locations',
    question: '6. Which regions is DharaSetu prioritizing right now?',
    answer:
      'Active pilot onboarding is centered in Bharatpur, Rajasthan, with planned phased expansion toward neighboring Eastern Rajasthan districts as center operations scale.',
    showPhone: true,
  },
];

export default function CenterFaqAccordion() {
  const [openId, setOpenId] = useState<string>(CENTER_FAQS[0].id);

  return (
    <div className="space-y-3" role="list">
      {CENTER_FAQS.map((item) => {
        const isOpen = openId === item.id;
        const btnId = `center-faq-btn-${item.id}`;
        const panelId = `center-faq-panel-${item.id}`;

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
                      <span>Call Center Onboarding Desk: +91 8619152422</span>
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

