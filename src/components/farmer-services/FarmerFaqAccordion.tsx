'use client';

import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hasPhoneAction?: boolean;
}

const FARMER_FAQS: FaqItem[] = [
  {
    id: 'what-is-dharasetu',
    question: '1. What is DharaSetu?',
    answer:
      'DharaSetu is a rural access layer for digital agriculture built in Bharatpur, Rajasthan. It helps organize structured farmer profiles, crop and input needs, and assisted agricultural guidance through participating local village centers.',
  },
  {
    id: 'is-farmer-access-free',
    question: '2. Is farmer access free?',
    answer:
      'Yes. In DharaSetu’s model, farmer access is kept free—farmers are not charged to get started, ask for assistance, or explore platform information. DharaSetu also does not sell agricultural products, lend money directly, or hold farmer money.',
  },
  {
    id: 'what-is-kisan-id',
    question: '3. What is a DharaSetu Kisan ID?',
    answer:
      'A DharaSetu Kisan ID is an internal platform reference identifier assigned when a structured farmer profile is recorded through an authorized center workflow. It helps centers track submissions, prevent duplicate entries, and issue a reference receipt.',
  },
  {
    id: 'how-create-profile',
    question: '4. How can I create a farmer profile?',
    answer:
      'Farmers do not create profiles through self-service logins today. Instead, farmer profiles are created through assisted onboarding at participating local DharaSetu Centers with an authorized center operator who records farmer details, crop information, service interests, and consent confirmation.',
  },
  {
    id: 'is-government-id',
    question: '5. Is DharaSetu Kisan ID a government Farmer ID?',
    answer:
      'No. A DharaSetu Kisan ID is solely DharaSetu’s own platform identifier. It is not a government-issued Farmer ID, does not represent government ownership, and registering on DharaSetu does not guarantee government scheme recognition or approval.',
  },
  {
    id: 'how-verification-works',
    question: '6. How does farmer verification work?',
    answer:
      'When an operator submits a farmer profile at a participating center, the workflow runs duplicate checks and records explicit consent confirmation, while sensitive fields such as Aadhaar references are masked in display records. Profiles then go through structured administrative status review inside DharaSetu’s operations workflow.',
  },
  {
    id: 'what-services-available',
    question: '7. What agricultural services are available?',
    answer:
      'Today, structured Farmer Profile & Verification workflows and Local Center Assistance are LIVE through participating centers. Seasonal Input Demand Aggregation (crop/input intake LIVE, cluster coordination in development) and Crop & Scheme Information support (interest intake LIVE, advisory tools in development) are actively progressing, while external credit, insurance, and market linkages remain PLANNED.',
  },
  {
    id: 'does-dharasetu-provide-loans',
    question: '8. Does DharaSetu provide loans?',
    answer:
      'No. DharaSetu does not directly lend money, evaluate credit approvals, or store farmer funds. Where applicable in future phases, institutional financial or insurance offerings will be facilitated strictly through relevant external partner institutions, with no guarantee of approval.',
  },
  {
    id: 'how-connect-local-center',
    question: '9. How can I connect with a local center?',
    answer:
      'Because the network is currently centered around Bharatpur, Rajasthan pilot operations, you can request local center assistance or callback coordination directly using the Farmer Assistance Request form on this page or by calling DharaSetu’s verified Bharatpur helpline.',
  },
  {
    id: 'how-contact-dharasetu',
    question: '10. How can I contact DharaSetu?',
    answer:
      'You can submit a Farmer Assistance Request using the inquiry drawer on this page ("Connect With Us" or "Get Started") or reach our Bharatpur coordination helpline directly by phone at +91 8619152422.',
    hasPhoneAction: true,
  },
];

export default function FarmerFaqAccordion() {
  const [openId, setOpenId] = useState<string>(FARMER_FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="space-y-3" role="list">
      {FARMER_FAQS.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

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
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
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
                aria-labelledby={buttonId}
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
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold no-underline hover:underline"
                      style={{ color: 'var(--ds-forest)' }}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call Helpline: +91 8619152422</span>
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

