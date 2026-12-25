import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Info,
  Sprout,
  Store,
  UserCheck,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import centerDeskPhoto from '../../../public/images/center-assisted-desk.jpg';

const KISAN_PROFILE_STRUCTURE = [
  { label: 'Farmer & Family Details', value: 'Name, village, gram panchayat, block' },
  { label: 'Land & Crop Context', value: 'Owner / batai / tenant, season & crop' },
  { label: 'Service Interests', value: 'Advisory, input needs & scheme guidance' },
  { label: 'Consent & Reference', value: 'Recorded consent + printable receipt ID' },
];

export default function CoreServicesSection() {
  return (
    <section
      id="services-live"
      aria-labelledby="services-heading"
      className="ds-section ds-section-white"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          {/* Section Header */}
          <div className="max-w-3xl mb-12 lg:mb-14">
            <div className="ds-eyebrow mb-4">
              <span>Core Capabilities</span>
            </div>

            <h2
              id="services-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Connecting Farmers to Essential Agricultural{' '}
              <span style={{ color: 'var(--ds-forest)' }}>Opportunities.</span>
            </h2>

            <p
              className="ds-body-lg"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              Explore the key capabilities through which DharaSetu aims to
              simplify farmer information, local assistance and agricultural
              service access.
            </p>
          </div>

          <div className="space-y-8">
            {/* ==============================================================
                SERVICE 01 — VERIFIED KISAN PROFILE (Spotlight Split Card • LIVE)
               ============================================================== */}
            <article className="ds-card-service p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="ds-icon-box" aria-hidden="true">
                      <UserCheck className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="ds-badge ds-status-live">
                      <span className="ds-status-dot" aria-hidden="true" />
                      <span>LIVE</span>
                    </span>
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--ds-charcoal-subtle)' }}
                    >
                      Service 01
                    </span>
                  </div>

                  <h3
                    className="ds-h2 mb-3"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    Verified Kisan Profile
                  </h3>

                  <p
                    className="ds-body mb-5"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    A structured farmer profile designed to organize relevant
                    farmer information and support verification workflows.
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 list-none p-0">
                    {[
                      'Assisted farmer profile creation',
                      'Structured land and crop information',
                      'Operator and admin verification workflow',
                      'Clear profile reference and receipt tracking',
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--ds-forest)' }}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="ds-info-panel flex items-start gap-2.5 text-xs sm:text-sm">
                    <Info
                      className="h-4 w-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p>
                      <strong>Important distinction:</strong> DharaSetu Kisan
                      ID is the platform&apos;s own farmer identity for assisted
                      service coordination — not an official government-issued
                      Farmer ID.
                    </p>
                  </div>
                </div>

                {/* Right: Clean Illustrative Profile Schema Preview (Zero fake names/IDs) */}
                <div className="lg:col-span-5">
                  <div className="ds-card-info p-5 sm:p-6">
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[var(--ds-border)]">
                      <div>
                        <p
                          className="text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: 'var(--ds-gold-ink)' }}
                        >
                          Structured Record Format
                        </p>
                        <p
                          className="text-sm font-extrabold"
                          style={{
                            color: 'var(--ds-forest)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          DharaSetu Profile Blueprint
                        </p>
                      </div>
                      <span className="ds-badge ds-status-verified">
                        Platform ID
                      </span>
                    </div>

                    <div className="space-y-3">
                      {KISAN_PROFILE_STRUCTURE.map((row) => (
                        <div
                          key={row.label}
                          className="rounded-lg bg-[var(--ds-white)] px-3.5 py-2.5 border border-[var(--ds-border-subtle)]"
                        >
                          <p
                            className="text-xs font-bold"
                            style={{ color: 'var(--ds-charcoal)' }}
                          >
                            {row.label}
                          </p>
                          <p
                            className="text-xs mt-0.5"
                            style={{ color: 'var(--ds-charcoal-muted)' }}
                          >
                            {row.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* ==============================================================
                SERVICES 02 & 03 — DIFFERENTIATED ASYMMETRIC PAIR
               ============================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* SERVICE 02 — INPUT DEMAND AGGREGATION */}
              <article
                className="lg:col-span-6 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--ds-ivory)',
                  border: '1px solid var(--ds-border)',
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className="ds-icon-box ds-icon-box-sage"
                      aria-hidden="true"
                    >
                      <ClipboardList className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="ds-badge ds-status-dev">
                      <span className="ds-status-dot" aria-hidden="true" />
                      <span>IN DEVELOPMENT</span>
                    </span>
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--ds-charcoal-subtle)' }}
                    >
                      Service 02
                    </span>
                  </div>

                  <h3
                    className="ds-h2 mb-3"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    Input Demand Aggregation
                  </h3>

                  <p
                    className="ds-body-sm leading-relaxed mb-5"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Helping organize village-level requirements for agricultural
                    inputs such as seeds and fertilizers.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                    {[
                      'Local demand collection during onboarding',
                      'Village-wise seasonal crop requirements',
                      'Structured demand review and exports',
                      'Potential coordination with FPOs and dealers',
                    ].map((point) => (
                      <div
                        key={point}
                        className="rounded-lg bg-[var(--ds-white)] px-3 py-2.5 border border-[var(--ds-border-subtle)] text-xs font-medium"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        {point}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="rounded-xl px-4 py-3 text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--ds-white)',
                    border: '1px solid var(--ds-border)',
                    color: 'var(--ds-charcoal-muted)',
                  }}
                >
                  <strong style={{ color: 'var(--ds-charcoal)' }}>
                    Current scope:
                  </strong>{' '}
                  Seasonal crop and input interest capture is active in center
                  onboarding; dedicated FPO demand aggregation and partner
                  coordination tools are in development. DharaSetu does not sell
                  agricultural products or guarantee supply discounts.
                </div>
              </article>

              {/* SERVICE 03 — CROP AND SCHEME ASSISTANCE */}
              <article
                className="lg:col-span-6 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--ds-white)',
                  border: '1px solid var(--ds-border)',
                  borderLeft: '4px solid var(--ds-trust-blue)',
                  boxShadow: 'var(--ds-shadow-sm)',
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className="ds-icon-box ds-icon-box-blue"
                      aria-hidden="true"
                    >
                      <Sprout className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="ds-badge ds-status-dev">
                      <span className="ds-status-dot" aria-hidden="true" />
                      <span>IN DEVELOPMENT</span>
                    </span>
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--ds-charcoal-subtle)' }}
                    >
                      Service 03
                    </span>
                  </div>

                  <h3
                    className="ds-h2 mb-3"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    Crop and Scheme Assistance
                  </h3>

                  <p
                    className="ds-body-sm leading-relaxed mb-5"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Making relevant agricultural information and assistance
                    easier to access through local support.
                  </p>

                  <ul className="space-y-2.5 mb-5 list-none p-0">
                    {[
                      'Practical agricultural and seasonal crop information',
                      'Relevant government scheme awareness and documentation guidance',
                      'Assisted local support rather than self-service hurdles',
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--ds-trust-blue)' }}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="rounded-xl px-4 py-3 text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--ds-trust-blue-soft)',
                    border: '1px solid var(--ds-status-info-border)',
                    color: 'var(--ds-trust-blue-ink)',
                  }}
                >
                  <strong>Information vs. approval:</strong> Assisted scheme
                  awareness and service-interest intake help farmers prepare
                  documentation, but do not imply government affiliation or
                  guarantee eligibility and approval.
                </div>
              </article>
            </div>

            {/* ==============================================================
                SERVICE 04 — RURAL SERVICE NETWORK (Dark Forest Editorial Anchor • LIVE)
               ============================================================== */}
            <article className="ds-card-highlight p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'rgba(212, 160, 23, 0.18)',
                        color: 'var(--ds-gold-light)',
                      }}
                      aria-hidden="true"
                    >
                      <Store className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="ds-badge ds-status-live">
                      <span className="ds-status-dot" aria-hidden="true" />
                      <span>LIVE</span>
                    </span>
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'rgba(245, 243, 234, 0.72)' }}
                    >
                      Service 04
                    </span>
                  </div>

                  <h3
                    className="ds-h2 mb-3"
                    style={{ color: 'var(--ds-white)' }}
                  >
                    Rural Service Network
                  </h3>

                  <p
                    className="ds-body mb-6"
                    style={{ color: 'rgba(245, 243, 234, 0.88)' }}
                  >
                    Connecting farmers, local centers, FPOs and relevant
                    institutional partners.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                    {[
                      'Assisted local access in villages',
                      'Dedicated center operator portal',
                      'FPO collaboration readiness',
                      'Transparent agricultural connections',
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium"
                        style={{
                          backgroundColor: 'rgba(245, 243, 234, 0.08)',
                          border: '1px solid rgba(245, 243, 234, 0.16)',
                          color: 'var(--ds-ivory)',
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="ds-cta-group">
                    <Link href="/farmer-services" className="ds-btn ds-btn-gold">
                      <span>Explore Farmer Services</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link href="/platform" className="ds-btn ds-btn-ghost-dark">
                      <span>Platform &amp; Governance</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <figure className="ds-media-frame relative aspect-[4/3] w-full border-[rgba(245,243,234,0.2)]">
                    <Image
                      src={centerDeskPhoto}
                      alt="Local rural service center operator assisting a Rajasthani farmer with digital profile details at a sunlit village desk"
                      fill
                      placeholder="blur"
                      sizes="(max-width: 1023px) 100vw, 46vw"
                      className="ds-media-img object-cover object-center"
                    />
                  </figure>
                </div>
              </div>
            </article>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

