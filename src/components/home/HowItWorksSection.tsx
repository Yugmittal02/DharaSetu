import {
  CheckSquare,
  ClipboardEdit,
  Handshake,
  ShieldCheck,
  Store,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const STEPS = [
  {
    number: '01',
    title: 'Connect With a Local Center',
    description:
      'Farmer connects with a participating DharaSetu center or another authorized access point.',
    icon: Store,
  },
  {
    number: '02',
    title: 'Create Farmer Profile',
    description:
      'Relevant farmer, land and crop information is collected according to the actual onboarding workflow.',
    icon: ClipboardEdit,
  },
  {
    number: '03',
    title: 'Verify and Authorize',
    description:
      'Relevant details are checked and applicable consent is obtained for permitted information access.',
    icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'Access Relevant Services',
    description:
      'Farmers receive assistance with services and information available through the platform and its authorized network.',
    icon: Handshake,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="journey"
      aria-labelledby="how-it-works-heading"
      className="ds-section ds-section-sage"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
            <div className="ds-eyebrow mb-4">
              <span>How DharaSetu Works</span>
            </div>

            <h2
              id="how-it-works-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Simple Access.{' '}
              <span style={{ color: 'var(--ds-forest)' }}>
                A Connected Journey.
              </span>
            </h2>

            <p
              className="ds-body-lg mx-auto"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              From initial connection to accessing relevant services, DharaSetu
              aims to make the farmer journey easier through structured
              information and local assistance.
            </p>
          </div>

          {/* DESKTOP HORIZONTAL CONNECTED TIMELINE (>= 1024px) */}
          <div className="hidden lg:block relative">
            {/* Horizontal connecting line passing behind step badges */}
            <div
              aria-hidden="true"
              className="absolute top-6 left-[12%] right-[12%] h-[2px]"
              style={{ backgroundColor: 'var(--ds-border-strong)' }}
            />

            <ol className="grid grid-cols-4 gap-6 list-none p-0 m-0 relative">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} className="flex flex-col items-start">
                    {/* Numbered Node */}
                    <div className="flex items-center gap-3 mb-5 relative z-10">
                      <span
                        className="inline-flex h-12 w-12 items-center justify-center rounded-full text-sm font-extrabold shadow-sm"
                        style={{
                          backgroundColor: 'var(--ds-forest)',
                          color: 'var(--ds-gold-light)',
                          border: '3px solid var(--ds-ivory)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        {step.number}
                      </span>
                    </div>

                    {/* Step Card */}
                    <div
                      className="w-full h-full rounded-2xl p-6 transition-shadow hover:shadow-md"
                      style={{
                        backgroundColor: 'var(--ds-white)',
                        border: '1px solid var(--ds-border)',
                        boxShadow: 'var(--ds-shadow-sm)',
                      }}
                    >
                      <span
                        className="ds-icon-box ds-icon-box-sage !h-10 !w-10 mb-4"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.85} />
                      </span>

                      <h3
                        className="ds-h4 mb-2.5"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        {step.title}
                      </h3>

                      <p
                        className="ds-body-sm leading-relaxed"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* MOBILE & TABLET VERTICAL TIMELINE (< 1024px) */}
          <ol className="lg:hidden relative space-y-5 list-none p-0 m-0">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <li key={step.number} className="relative flex gap-4">
                  {/* Vertical rail + Number Node */}
                  <div className="flex flex-col items-center shrink-0">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold shadow-sm relative z-10"
                      style={{
                        backgroundColor: 'var(--ds-forest)',
                        color: 'var(--ds-gold-light)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      {step.number}
                    </span>
                    {idx < STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="w-[2px] flex-1 my-1.5"
                        style={{ backgroundColor: 'var(--ds-border-strong)' }}
                      />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className="flex-1 rounded-2xl p-5"
                    style={{
                      backgroundColor: 'var(--ds-white)',
                      border: '1px solid var(--ds-border)',
                      boxShadow: 'var(--ds-shadow-sm)',
                    }}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ds-forest)' }}
                        aria-hidden="true"
                      />
                      <h3
                        className="text-base font-bold leading-snug"
                        style={{
                          color: 'var(--ds-charcoal)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        {step.title}
                      </h3>
                    </div>

                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Grounded Workflow Reassurance */}
          <div
            className="mt-10 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            style={{
              backgroundColor: 'var(--ds-white)',
              border: '1px solid var(--ds-border)',
            }}
          >
            <div className="flex items-start sm:items-center gap-3">
              <CheckSquare
                className="h-5 w-5 shrink-0 mt-0.5 sm:mt-0"
                style={{ color: 'var(--ds-forest)' }}
                aria-hidden="true"
              />
              <p
                className="text-sm"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                After onboarding, farmers receive a printed reference receipt
                with their DharaSetu profile ID for clear local follow-up.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

