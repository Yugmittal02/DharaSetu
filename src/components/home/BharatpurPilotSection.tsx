import Image from 'next/image';
import { CheckCircle2, Compass, MapPin, Target } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import bharatpurLandscape from '../../../public/images/bharatpur-landscape.jpg';

const EXPANSION_STAGES = [
  {
    stage: 'Stage 01',
    region: 'Bharatpur, Rajasthan',
    status: 'ACTIVE PILOT ORIGIN',
    badgeClass: 'ds-status-live',
    description:
      'Initial focus and pilot origin — building structured farmer profile workflows, local center operations, and seasonal input requirement intake.',
  },
  {
    stage: 'Stage 02',
    region: 'Eastern Rajasthan',
    status: 'PLANNED EXPANSION',
    badgeClass: 'ds-status-dev',
    description:
      'Planned regional expansion across neighboring agricultural districts as center operations, FPO coordination, and service workflows mature.',
  },
  {
    stage: 'Stage 03',
    region: 'Wider Agricultural Ecosystem',
    status: 'LONG-TERM VISION',
    badgeClass: 'ds-status-planned',
    description:
      'Long-term vision to extend accessible, consent-aware rural infrastructure and partner-facilitated services across wider Indian farming regions.',
  },
];

const PILOT_FOCUS_AREAS = [
  'Structured farmer profile creation and review workflows',
  'Local access network development with participating operators',
  'Seasonal crop and input demand collection',
  'FPO and institutional collaboration exploratory pilots',
];

export default function BharatpurPilotSection() {
  return (
    <section
      id="roadmap"
      aria-labelledby="bharatpur-heading"
      className="ds-section ds-section-white"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          {/* Editorial Header */}
          <div className="max-w-3xl mb-12 lg:mb-14">
            <div className="ds-eyebrow mb-4">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Starting Local. Building for Rural India.</span>
            </div>

            <h2
              id="bharatpur-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Rooted in Bharatpur.{' '}
              <span style={{ color: 'var(--ds-forest)' }}>
                Built for a Wider Agricultural Future.
              </span>
            </h2>

            <p
              className="ds-body-lg"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              DharaSetu begins with a local understanding of agricultural
              communities in Bharatpur, Rajasthan, with a broader vision of
              improving access to agricultural services across rural India.
            </p>
          </div>

          {/* PART A & B: Bharatpur Origin Landscape + Pilot Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 lg:mb-14">
            <div className="lg:col-span-6">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={bharatpurLandscape}
                  alt="Blooming yellow mustard and green winter wheat fields in morning sunlight in Bharatpur, Rajasthan"
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="ds-media-img object-cover object-center"
                />
                <div
                  className="absolute bottom-3.5 left-3.5 rounded-xl px-3.5 py-2 shadow-md backdrop-blur-md flex items-center gap-2"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.94)',
                    border: '1px solid var(--ds-border)',
                  }}
                >
                  <MapPin
                    className="h-4 w-4 shrink-0"
                    style={{ color: 'var(--ds-forest)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-xs font-bold"
                    style={{
                      color: 'var(--ds-forest)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    Bharatpur District, Rajasthan
                  </span>
                </div>
              </figure>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-2"
                  style={{ color: 'var(--ds-gold-ink)' }}
                >
                  Pilot Approach
                </p>
                <h3
                  className="ds-h2 mb-3"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  Grounded in real village workflows before scaling.
                </h3>
                <p
                  className="ds-body-sm leading-relaxed"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Rather than launching broad claims from afar, DharaSetu is
                  developing its center network and farmer workflows directly in
                  Bharatpur — learning from mustard and wheat farming cycles,
                  local operators, and regional cooperatives.
                </p>
              </div>

              <ul className="space-y-2.5 list-none p-0">
                {PILOT_FOCUS_AREAS.map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-2.5 text-sm"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 mt-0.5"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              {/* Pilot Target Callout (Strictly labeled as Target, NOT achieved) */}
              <div className="ds-quote-panel flex items-start gap-3.5">
                <span
                  className="ds-icon-box ds-icon-box-gold !h-10 !w-10 mt-0.5"
                  aria-hidden="true"
                >
                  <Target className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <div>
                  <p
                    className="text-sm sm:text-base font-extrabold"
                    style={{
                      color: 'var(--ds-forest)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    Pilot Target — 10,000 Farmers
                  </p>
                  <p
                    className="text-xs leading-relaxed mt-1"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Stated onboarding objective for the Bharatpur pilot phase.
                    This is a target milestone under development, not an
                    achieved registration count.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PART C: Refined Geographical Illustration + 3-Stage Roadmap */}
          <div
            className="rounded-2xl p-6 sm:p-8 lg:p-10"
            style={{
              backgroundColor: 'var(--ds-ivory)',
              border: '1px solid var(--ds-border)',
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Conceptual Rajasthan / Bharatpur Visual Map */}
              <div className="lg:col-span-5">
                <div
                  className="rounded-2xl p-5 sm:p-6"
                  style={{
                    backgroundColor: 'var(--ds-white)',
                    border: '1px solid var(--ds-border)',
                    boxShadow: 'var(--ds-shadow-sm)',
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--ds-forest)' }}
                    >
                      Conceptual Expansion Map
                    </span>
                    <Compass
                      className="h-4 w-4"
                      style={{ color: 'var(--ds-charcoal-subtle)' }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Stylized Conceptual SVG (Not a GIS map or literal border claim) */}
                  <svg
                    viewBox="0 0 360 280"
                    role="img"
                    aria-label="Conceptual illustration showing Bharatpur as DharaSetu's pilot origin in eastern Rajasthan, expanding toward the wider agricultural ecosystem"
                    className="w-full h-auto"
                  >
                    {/* Soft Warm Backdrop */}
                    <rect
                      x="0"
                      y="0"
                      width="360"
                      height="280"
                      rx="14"
                      fill="#FAF9F4"
                    />

                    {/* Conceptual Rajasthan Region Silhouette */}
                    <path
                      d="M52 132 L92 64 L172 44 L238 66 L284 114 L274 166 L226 218 L156 232 L98 206 L64 172 Z"
                      fill="#EEF4ED"
                      stroke="#6B8E68"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />

                    {/* Stage 03 Conceptual Horizon Arc */}
                    <circle
                      cx="266"
                      cy="118"
                      r="112"
                      fill="none"
                      stroke="#2E86AB"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      strokeOpacity="0.45"
                    />

                    {/* Stage 02 Eastern Rajasthan Zone */}
                    <circle
                      cx="266"
                      cy="118"
                      r="56"
                      fill="rgba(107, 142, 104, 0.16)"
                      stroke="#6B8E68"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />

                    {/* Stage 01 Bharatpur Origin Pulse */}
                    <circle
                      cx="266"
                      cy="118"
                      r="20"
                      fill="rgba(212, 160, 23, 0.22)"
                    />
                    <circle
                      cx="266"
                      cy="118"
                      r="7.5"
                      fill="#D4A017"
                      stroke="#1B4332"
                      strokeWidth="2.5"
                    />

                    {/* Labels */}
                    <text
                      x="118"
                      y="138"
                      fill="#486546"
                      fontSize="11"
                      fontWeight="600"
                    >
                      Rajasthan
                    </text>

                    <rect
                      x="212"
                      y="80"
                      width="116"
                      height="24"
                      rx="12"
                      fill="#1B4332"
                    />
                    <text
                      x="270"
                      y="96"
                      textAnchor="middle"
                      fill="#F5F3EA"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      Bharatpur (Pilot)
                    </text>

                    <text
                      x="220"
                      y="186"
                      fill="#1A526B"
                      fontSize="10"
                      fontWeight="600"
                    >
                      Eastern Rajasthan →
                    </text>
                  </svg>

                  <p
                    className="text-[11px] leading-relaxed mt-3"
                    style={{ color: 'var(--ds-charcoal-subtle)' }}
                  >
                    Illustrative regional diagram showing DharaSetu&apos;s
                    Bharatpur starting point and planned expansion stages (not a
                    literal administrative boundary or live center map).
                  </p>
                </div>
              </div>

              {/* 3-Stage Phased Expansion Timeline */}
              <div className="lg:col-span-7 space-y-4">
                {EXPANSION_STAGES.map((stage) => (
                  <article
                    key={stage.stage}
                    className="rounded-xl p-5"
                    style={{
                      backgroundColor: 'var(--ds-white)',
                      border: '1px solid var(--ds-border)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="text-xs font-extrabold uppercase tracking-wider"
                          style={{
                            color: 'var(--ds-gold-ink)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          {stage.stage}
                        </span>
                        <span aria-hidden="true" className="opacity-30">
                          •
                        </span>
                        <h3
                          className="text-base sm:text-lg font-extrabold"
                          style={{
                            color: 'var(--ds-charcoal)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          {stage.region}
                        </h3>
                      </div>

                      <span className={`ds-badge ${stage.badgeClass}`}>
                        <span className="ds-status-dot" aria-hidden="true" />
                        <span>{stage.status}</span>
                      </span>
                    </div>

                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      {stage.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

