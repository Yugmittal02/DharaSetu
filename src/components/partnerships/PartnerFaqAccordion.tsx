'use client';

import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

interface PartnerFaqItem {
  id: string;
  question: string;
  answer: string;
  showPhone?: boolean;
}

const PARTNER_FAQS: PartnerFaqItem[] = [
  {
    id: 'fpo-benefits',
    question: '1. How can an FPO or farmer cooperative work with DharaSetu?',
    answer:
      'FPOs can collaborate on assisted member profiling, recording seasonal crop plans (Rabi, Kharif, Zaid) and pre-season input requirements at participating desks, and reviewing structured village cluster spreadsheets exported from verified center records.',
  },
  {
    id: 'demand-aggregation-status',
    question: '2. What is LIVE today versus IN DEVELOPMENT for input demand aggregation?',
    answer:
      'Capturing crop details, seasonal expectations, FPO membership flags, and current input requirements during center onboarding—as well as exporting structured .xlsx reports—is LIVE today. Dedicated self-service FPO cluster dashboards and automated procurement workflows remain IN DEVELOPMENT.',
  },
  {
    id: 'institutional-facilitation',
    question: '3. How do banks, insurers, and AgriTechs integrate with DharaSetu?',
    answer:
      'DharaSetu operates strictly as a rural last-mile access and facilitation layer. We prepare structured profile records and interest flags (KCC, warehouse receipt finance, crop insurance, advisory interest), while actual financial underwriting, lending, insurance issuance, or product supply stays exclusively with external institutions.',
  },
  {
    id: 'consent-governance',
    question: '4. How is farmer data privacy and consent handled?',
    answer:
      'Center onboarding records explicit consent confirmation, restricts dashboard access by authenticated operator or admin role, and masks sensitive display references such as Aadhaar numbers. Granular self-service consent revocation dashboards and third-party API connectors are planned future governance enhancements.',
  },
  {
    id: 'active-pilot-geography',
    question: '5. Where are institutional and FPO pilots currently focused?',
    answer:
      'Active pilot collaboration is concentrated in Bharatpur district, Rajasthan, with planned progressive expansion across Eastern Rajasthan as center coverage and FPO workflows mature.',
  },
  {
    id: 'start-conversation',
    question: '6. How do FPOs or institutions initiate a pilot discussion?',
    answer:
      'Use any partnership inquiry button on this page to submit your organization name, stakeholder category, district, and focus details directly to our Bharatpur coordination desk, or call +91 8619152422.',
    showPhone: true,
  },
];

export default function PartnerFaqAccordion() {
  const [openId, setOpenId] = useState<string>(PARTNER_FAQS[0].id);

  return (
    <div className="space-y-3" role="list">
      {PARTNER_FAQS.map((item) => {
        const isOpen = openId === item.id;
        const btnId = `partner-faq-btn-${item.id}`;
        const panelId = `partner-faq-panel-${item.id}`;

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
                      <span>Partnerships Desk: +91 8619152422</span>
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
