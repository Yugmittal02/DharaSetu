import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Eye,
  FileCheck,
  Info,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const GOVERNANCE_PRINCIPLES = [
  {
    code: 'A',
    title: 'Purpose-Specific Consent',
    description:
      'Information access should be tied to the specific agricultural purpose and applicable farmer authorization.',
    icon: ShieldCheck,
  },
  {
    code: 'B',
    title: 'Controlled Information Access',
    description:
      'Access to farmer profiles is intended to be managed through role-scoped center and administrative workflows rather than open access.',
    icon: Lock,
  },
  {
    code: 'C',
    title: 'Transparent Verification',
    description:
      'Submitted profile details go through structured operator intake and administrative status review workflows.',
    icon: FileCheck,
  },
  {
    code: 'D',
    title: 'Responsible Data Handling',
    description:
      'Sensitive details such as Aadhaar numbers are masked in stored display fields to help limit unnecessary exposure.',
    icon: Eye,
  },
  {
    code: 'E',
    title: 'Consent Transparency',
    description:
      'Permissions and information-sharing prompts are framed so farmers understand why details are recorded during assisted onboarding.',
    icon: UserCheck,
  },
];

const CONCEPTUAL_FLOW = [
  {
    step: '01',
    label: 'Farmer Profile',
    note: 'Structured record created at local center',
  },
  {
    step: '02',
    label: 'Requested Information',
    note: 'Only fields relevant to the service request',
  },
  {
    step: '03',
    label: 'Applicable Permission',
    note: 'Farmer acknowledgement recorded before submission',
  },
  {
    step: '04',
    label: 'Authorized Access',
    note: 'Role-scoped review within permitted workflows',
  },
];

export default function TrustGovernanceSection() {
  return (
    <section
      id="consent"
      aria-labelledby="trust-governance-heading"
      className="ds-section ds-section-forest relative overflow-hidden"
      style={{
        borderBottom: '1px solid var(--ds-border-dark-surface)',
        backgroundImage:
          'radial-gradient(circle at 14% 20%, rgba(212, 160, 23, 0.08) 0%, transparent 40%), radial-gradient(circle at 86% 80%, rgba(107, 142, 104, 0.12) 0%, transparent 45%)',
      }}
    >
      <div className="ds-container relative z-10">
        <ScrollReveal>
          {/* Editorial Header */}
          <div className="max-w-3xl mb-12 lg:mb-14">
            <div className="ds-eyebrow-dark mb-4">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--ds-gold)' }}
                aria-hidden="true"
              />
              <span>Trust Is the Foundation of Every Connection</span>
            </div>

            <h2
              id="trust-governance-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-white)' }}
            >
              Your Information.{' '}
              <span style={{ color: 'var(--ds-gold-light)' }}>
                Your Permission. Your Choice.
              </span>
            </h2>

            <p
              className="ds-body-lg"
              style={{ color: 'rgba(245, 243, 234, 0.86)' }}
            >
              Building a more transparent agricultural ecosystem through
              responsible farmer information handling, clear authorization and
              trusted local access.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT: 5 Governance Principles */}
            <div className="lg:col-span-7 space-y-4">
              {GOVERNANCE_PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.code}
                    className="rounded-2xl p-5 sm:p-6 transition-colors"
                    style={{
                      backgroundColor: 'rgba(37, 45, 40, 0.42)',
                      border: '1px solid rgba(245, 243, 234, 0.14)',
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl mt-0.5"
                        style={{
                          backgroundColor: 'rgba(212, 160, 23, 0.15)',
                          color: 'var(--ds-gold-light)',
                          border: '1px solid rgba(212, 160, 23, 0.28)',
                        }}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.85} />
                      </span>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 mb-1">
                          <span
                            className="text-[11px] font-bold uppercase tracking-wider"
                            style={{ color: 'var(--ds-gold-light)' }}
                          >
                            Principle {item.code}
                          </span>
                        </div>
                        <h3
                          className="text-base sm:text-lg font-bold mb-1.5"
                          style={{
                            color: 'var(--ds-white)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: 'rgba(245, 243, 234, 0.8)' }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* RIGHT: Illustrative Access-Control Concept & Honest Status Box */}
            <div id="architecture" className="lg:col-span-5 space-y-5">
              <div
                className="rounded-2xl p-6 sm:p-7"
                style={{
                  backgroundColor: 'rgba(17, 42, 31, 0.85)',
                  border: '1px solid rgba(212, 160, 23, 0.32)',
                  boxShadow: 'var(--ds-shadow-lg)',
                }}
              >
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[rgba(245,243,234,0.14)]">
                  <div>
                    <p
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: 'var(--ds-gold-light)' }}
                    >
                      Illustrative Concept
                    </p>
                    <h3
                      className="text-base sm:text-lg font-bold"
                      style={{
                        color: 'var(--ds-white)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      Permission-Based Access Flow
                    </h3>
                  </div>
                  <span
                    className="rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide"
                    style={{
                      backgroundColor: 'rgba(245, 243, 234, 0.1)',
                      color: 'var(--ds-ivory)',
                      border: '1px solid rgba(245, 243, 234, 0.2)',
                    }}
                  >
                    Diagram
                  </span>
                </div>

                {/* 4-Step Illustrative Flow */}
                <div className="space-y-2">
                  {CONCEPTUAL_FLOW.map((node, index) => (
                    <div key={node.step} className="flex flex-col items-center">
                      <div
                        className="w-full rounded-xl px-4 py-3 flex items-center justify-between gap-3"
                        style={{
                          backgroundColor:
                            index === 2
                              ? 'rgba(212, 160, 23, 0.14)'
                              : 'rgba(245, 243, 234, 0.06)',
                          border:
                            index === 2
                              ? '1px solid rgba(212, 160, 23, 0.45)'
                              : '1px solid rgba(245, 243, 234, 0.12)',
                        }}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="text-xs font-extrabold shrink-0"
                            style={{
                              color: 'var(--ds-gold-light)',
                              fontFamily: 'var(--ds-font-display)',
                            }}
                          >
                            {node.step}
                          </span>
                          <div className="min-w-0">
                            <p
                              className="text-sm font-bold leading-tight"
                              style={{ color: 'var(--ds-white)' }}
                            >
                              {node.label}
                            </p>
                            <p
                              className="text-xs mt-0.5"
                              style={{ color: 'rgba(245, 243, 234, 0.72)' }}
                            >
                              {node.note}
                            </p>
                          </div>
                        </div>
                        {index === 3 ? (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0"
                            style={{ color: 'var(--ds-gold-light)' }}
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 opacity-50 hidden sm:block"
                            style={{ color: 'var(--ds-ivory)' }}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      {index < CONCEPTUAL_FLOW.length - 1 && (
                        <ArrowDown
                          className="h-3.5 w-3.5 my-1 opacity-60"
                          style={{ color: 'var(--ds-gold-light)' }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Honest Implementation vs Planned Distinction */}
              <div
                className="rounded-2xl p-5 sm:p-6 space-y-3"
                style={{
                  backgroundColor: 'rgba(245, 243, 234, 0.06)',
                  border: '1px solid rgba(245, 243, 234, 0.16)',
                }}
              >
                <div className="flex items-center gap-2">
                  <Info
                    className="h-4 w-4 shrink-0"
                    style={{ color: 'var(--ds-gold-light)' }}
                    aria-hidden="true"
                  />
                  <h4
                    className="text-sm font-bold"
                    style={{
                      color: 'var(--ds-white)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    Governance Transparency: Current vs. Planned
                  </h4>
                </div>

                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'rgba(245, 243, 234, 0.82)' }}
                >
                  <strong style={{ color: 'var(--ds-white)' }}>
                    Implemented today:
                  </strong>{' '}
                  Farmer onboarding captures explicit consent confirmation,
                  masks Aadhaar numbers in stored profile display fields, and
                  restricts center and admin views by authenticated role.
                </p>

                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'rgba(245, 243, 234, 0.78)' }}
                >
                  <strong style={{ color: 'var(--ds-gold-light)' }}>
                    Planned improvements:
                  </strong>{' '}
                  Granular purpose-level consent controls, self-service farmer
                  consent history, and expanded offline-sync safeguards are
                  planned roadmap capabilities—not currently live self-service
                  tools.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

