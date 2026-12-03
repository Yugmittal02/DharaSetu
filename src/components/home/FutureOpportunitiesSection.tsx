import {
  CloudSun,
  Info,
  Landmark,
  Layers,
  Shield,
  Sprout,
  Tag,
  Tractor,
  Warehouse,
  WifiOff,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const FUTURE_PATHWAYS = [
  {
    title: 'KCC & Crop Credit Facilitation',
    tag: 'PLANNED • EXTERNAL PARTNER',
    badgeClass: 'ds-status-planned',
    description:
      'Prepared profile and seasonal documentation routing toward external banking partners for Kisan Credit Card inquiries.',
    icon: Landmark,
  },
  {
    title: 'Crop Insurance Support (PMFBY)',
    tag: 'PLANNED • FACILITATION',
    badgeClass: 'ds-status-planned',
    description:
      'Assisted seasonal crop insurance enrolment awareness and claim documentation support through local centers.',
    icon: Shield,
  },
  {
    title: 'Warehouse & Post-Harvest Linkages',
    tag: 'PLANNED • EXTERNAL PARTNER',
    badgeClass: 'ds-status-planned',
    description:
      'Future coordination pathways linking stored harvest records with participating warehouse and institutional partners.',
    icon: Warehouse,
  },
  {
    title: 'FPO & Market Linkage Support',
    tag: 'IN DEVELOPMENT • FPO FOCUS',
    badgeClass: 'ds-status-dev',
    description:
      'Structured cluster summaries helping FPOs coordinate seasonal crop requirements and explore direct market buyers.',
    icon: Sprout,
  },
  {
    title: 'Weather & Mandi Reference Alerts',
    tag: 'PLANNED • ADVISORY',
    badgeClass: 'ds-status-planned',
    description:
      'Localized weather notices and regional mandi price updates planned for SMS and assisted center distribution.',
    icon: CloudSun,
  },
  {
    title: 'Equipment & JLG Group Coordination',
    tag: 'PLANNED • ECOSYSTEM',
    badgeClass: 'ds-status-planned',
    description:
      'Exploratory support for Joint Liability Group (JLG) coordination and custom-hiring machinery connections.',
    icon: Tractor,
  },
];

const OFFLINE_STAGES = [
  {
    step: '01',
    title: 'Assisted Village Capture',
    status: 'IN DEVELOPMENT',
    badgeClass: 'ds-status-dev',
    detail:
      'Designing lightweight forms for low-bandwidth village centers where mobile signal drops frequently.',
  },
  {
    step: '02',
    title: 'Local Draft Queueing',
    status: 'PLANNED',
    badgeClass: 'ds-status-planned',
    detail:
      'Queued local storage and background synchronization architecture so incomplete network sessions do not lose entries.',
  },
  {
    step: '03',
    title: 'Verified Server Sync & Deduplication',
    status: 'LIVE FOUNDATION',
    badgeClass: 'ds-status-live',
    detail:
      'Current online center intake checks duplicate phone/profile details, records consent confirmation, and generates a receipt.',
  },
];

export default function FutureOpportunitiesSection() {
  return (
    <section
      id="future-opportunities"
      aria-labelledby="future-opportunities-heading"
      className="ds-section ds-section-ivory"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          {/* Section Header */}
          <div className="max-w-3xl mb-10 lg:mb-12">
            <div className="ds-eyebrow mb-4">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Future Opportunities &amp; Rural Readiness</span>
            </div>

            <h2
              id="future-opportunities-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              What Unlocks Next Through{' '}
              <span style={{ color: 'var(--ds-forest)' }}>
                Trusted Partnerships.
              </span>
            </h2>

            <p
              className="ds-body-lg"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              As structured farmer profiles and local center operations mature
              in Bharatpur, DharaSetu plans to facilitate external partner
              services—always clearly separated from what is live today.
            </p>
          </div>

          {/* 6 Planned / In-Development Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {FUTURE_PATHWAYS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="ds-card-feature flex flex-col justify-between p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span
                        className="ds-icon-box ds-icon-box-blue"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <span className={`ds-badge ${item.badgeClass}`}>
                        <span className="ds-status-dot" aria-hidden="true" />
                        <span>{item.tag}</span>
                      </span>
                    </div>

                    <h3
                      className="text-base sm:text-lg font-extrabold mb-2"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Transparent Non-Guarantee Clarification */}
          <div className="ds-info-panel mb-10 flex items-start gap-3">
            <Info
              className="h-5 w-5 shrink-0 mt-0.5"
              style={{ color: 'var(--ds-trust-blue-ink)' }}
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong className="font-bold">Facilitation Boundary:</strong>{' '}
              Credit, insurance, warehousing, and market linkages listed above
              are <strong>planned partner-facilitated pathways</strong>, not live
              automated approvals. DharaSetu does not lend money, sell
              agricultural inputs, hold farmer funds, or guarantee loan or scheme
              approval.
            </div>
          </div>

          {/* Offline-First Architecture Readiness Panel (Clean replacement for #offline) */}
          <div
            id="offline"
            className="rounded-2xl p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--ds-white)',
              border: '1px solid var(--ds-border)',
              boxShadow: 'var(--ds-shadow-sm)',
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="ds-icon-box ds-icon-box-gold"
                    aria-hidden="true"
                  >
                    <WifiOff className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span className="ds-badge ds-status-dev">
                    <span className="ds-status-dot" aria-hidden="true" />
                    <span>OFFLINE READINESS • IN DEVELOPMENT</span>
                  </span>
                </div>

                <h3
                  className="ds-h3 mb-2.5"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  Designed Around Low-Connectivity Villages
                </h3>

                <p
                  className="ds-body-sm leading-relaxed mb-4"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Rural mobile networks are often intermittent. While today&apos;s
                  pilot centers submit and print receipts online, DharaSetu is
                  progressively developing offline-draft queuing and resilient
                  sync workflows for remote panchayats.
                </p>

                <div
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--ds-ivory-soft)',
                    border: '1px solid var(--ds-border-subtle)',
                    color: 'var(--ds-charcoal)',
                  }}
                >
                  <Tag
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: 'var(--ds-forest)' }}
                    aria-hidden="true"
                  />
                  <span>
                    Honest Status: Online intake live today • Local encrypted
                    sync queued in roadmap
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {OFFLINE_STAGES.map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-xl p-4 flex flex-col justify-between"
                    style={{
                      backgroundColor: 'var(--ds-ivory-soft)',
                      border: '1px solid var(--ds-border-subtle)',
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className="text-xs font-extrabold"
                          style={{
                            color: 'var(--ds-gold-ink)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          STEP {stage.step}
                        </span>
                        <span className={`ds-badge ${stage.badgeClass}`}>
                          <span>{stage.status}</span>
                        </span>
                      </div>

                      <h4
                        className="text-sm font-extrabold mb-1.5"
                        style={{
                          color: 'var(--ds-charcoal)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        {stage.title}
                      </h4>

                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

