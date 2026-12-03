import {
  ArrowRight,
  Building2,
  Handshake,
  Layers,
  ShieldCheck,
  Sprout,
  Store,
  UserCheck,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const ECOSYSTEM_TIERS = [
  {
    role: 'Farmers',
    detail: 'Structured profiles, clear consent, and local guidance',
    icon: UserCheck,
    tone: 'ivory',
  },
  {
    role: 'DharaSetu',
    detail:
      'The Rural Access Layer — organizing farmer information, verification workflows, and service coordination',
    icon: Layers,
    tone: 'forest',
  },
  {
    role: 'Local Centers',
    detail: 'Participating village operators providing assisted onboarding and printed receipts',
    icon: Store,
    tone: 'ivory',
  },
  {
    role: 'FPOs and Cooperatives',
    detail: 'Organized village-level member profiles and seasonal input requirements',
    icon: Handshake,
    tone: 'sage',
  },
  {
    role: 'Relevant Agricultural Service Providers',
    detail: 'Advisory, scheme information, and partner-facilitated agricultural services',
    icon: Building2,
    tone: 'blue',
  },
];

const OPERATING_COMMITMENTS = [
  {
    title: 'Free for Farmers',
    text: 'Farmer access remains free, supported by guided onboarding through local centers.',
    icon: Sprout,
  },
  {
    title: 'Clear Institutional Boundaries',
    text: 'DharaSetu does not sell agricultural products, lend money directly, or store farmers’ money.',
    icon: ShieldCheck,
  },
  {
    title: 'Human + Digital Access',
    text: 'Local operators bridge rural connectivity and literacy gaps so digital tools stay approachable.',
    icon: Store,
  },
];

export default function SolutionBridge() {
  return (
    <section
      id="solution"
      aria-labelledby="solution-heading"
      className="ds-section ds-section-ivory"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-14">
            <div className="ds-eyebrow mb-4">
              <span>The Rural Access Layer for Digital Agriculture</span>
            </div>

            <h2
              id="solution-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Technology That Connects Farmers to{' '}
              <span style={{ color: 'var(--ds-forest)' }}>Opportunity.</span>
            </h2>

            <p
              className="ds-body-lg mx-auto"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              DharaSetu brings structured farmer information, trusted local
              access and agricultural service connections into a more
              coordinated digital ecosystem.
            </p>
          </div>

          {/* Main Asymmetric Ecosystem + Principles Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT: Clean 5-Stage Connected Ecosystem Illustration */}
            <div className="lg:col-span-7">
              <div
                className="rounded-2xl p-5 sm:p-7"
                style={{
                  backgroundColor: 'var(--ds-white)',
                  border: '1px solid var(--ds-border)',
                  boxShadow: 'var(--ds-shadow-md)',
                }}
              >
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--ds-border-subtle)]">
                  <div>
                    <p
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--ds-gold-ink)' }}
                    >
                      Connected Access Model
                    </p>
                    <h3
                      className="text-base sm:text-lg font-extrabold"
                      style={{
                        color: 'var(--ds-forest)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      How DharaSetu Links Rural Communities
                    </h3>
                  </div>
                  <span className="ds-badge ds-status-info hidden sm:inline-flex">
                    Ecosystem View
                  </span>
                </div>

                {/* Vertical Connected Stack */}
                <div className="flex flex-col items-stretch">
                  {ECOSYSTEM_TIERS.map((tier, index) => {
                    const Icon = tier.icon;
                    const isForest = tier.tone === 'forest';
                    const isSage = tier.tone === 'sage';
                    const isBlue = tier.tone === 'blue';

                    return (
                      <div key={tier.role} className="flex flex-col items-center">
                        <div
                          className="w-full rounded-xl p-4 sm:px-5 transition-colors"
                          style={{
                            backgroundColor: isForest
                              ? 'var(--ds-forest)'
                              : isSage
                              ? 'var(--ds-sage-soft)'
                              : isBlue
                              ? 'var(--ds-trust-blue-soft)'
                              : 'var(--ds-ivory-soft)',
                            border: isForest
                              ? '1.5px solid var(--ds-gold)'
                              : isBlue
                              ? '1px solid var(--ds-status-info-border)'
                              : isSage
                              ? '1px solid var(--ds-sage-light)'
                              : '1px solid var(--ds-border)',
                            color: isForest ? 'var(--ds-white)' : 'var(--ds-charcoal)',
                          }}
                        >
                          <div className="flex items-start gap-3.5">
                            <span
                              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                              style={{
                                backgroundColor: isForest
                                  ? 'rgba(212, 160, 23, 0.18)'
                                  : isBlue
                                  ? 'var(--ds-white)'
                                  : isSage
                                  ? 'var(--ds-white)'
                                  : 'var(--ds-forest-soft)',
                                color: isForest
                                  ? 'var(--ds-gold-light)'
                                  : isBlue
                                  ? 'var(--ds-trust-blue-ink)'
                                  : isSage
                                  ? 'var(--ds-sage-dark)'
                                  : 'var(--ds-forest)',
                              }}
                              aria-hidden="true"
                            >
                              <Icon className="h-5 w-5" strokeWidth={1.85} />
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className="text-sm sm:text-base font-extrabold"
                                  style={{ fontFamily: 'var(--ds-font-display)' }}
                                >
                                  {tier.role}
                                </span>
                                {isForest && (
                                  <span
                                    className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                                    style={{
                                      backgroundColor: 'rgba(212, 160, 23, 0.2)',
                                      color: 'var(--ds-gold-light)',
                                    }}
                                  >
                                    Access Layer
                                  </span>
                                )}
                              </div>
                              <p
                                className="text-xs sm:text-sm leading-relaxed mt-0.5"
                                style={{
                                  color: isForest
                                    ? 'rgba(245, 243, 234, 0.88)'
                                    : 'var(--ds-charcoal-muted)',
                                }}
                              >
                                {tier.detail}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Minimal Connector Line */}
                        {index < ECOSYSTEM_TIERS.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="flex flex-col items-center py-1"
                          >
                            <span
                              className="h-4 w-px"
                              style={{ backgroundColor: 'var(--ds-border-strong)' }}
                            />
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: 'var(--ds-gold)' }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Operating Principles & CTA */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--ds-forest)' }}
                >
                  Designed for Practical Adoption
                </p>
                <h3
                  className="ds-h2 mb-3"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  Built around local trust, not complex portals.
                </h3>
                <p
                  className="ds-body-sm leading-relaxed"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Instead of expecting every farmer to manage scattered apps and
                  forms alone, DharaSetu equips trusted rural touchpoints to
                  coordinate profiles and service requests cleanly.
                </p>
              </div>

              <div className="space-y-3.5">
                {OPERATING_COMMITMENTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="ds-card-feature flex gap-3.5">
                      <span
                        className="ds-icon-box ds-icon-box-sage !h-9 !w-9 !rounded-lg mt-0.5"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <div>
                        <h4
                          className="text-sm font-bold mb-0.5"
                          style={{
                            color: 'var(--ds-charcoal)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          {item.title}
                        </h4>
                        <p
                          className="text-xs leading-relaxed"
                          style={{ color: 'var(--ds-charcoal-muted)' }}
                        >
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <a href="#services-live" className="ds-btn ds-btn-primary">
                  <span>Explore Core Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
