import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  FileCheck,
  HelpCircle,
  Info,
  Layers,
  Lock,
  Phone,
  Server,
  ShieldCheck,
  Store,
  WifiOff,
} from 'lucide-react';
import {
  InquiryModalButton,
  PublicPageChrome,
} from '@/components/public/PublicPageChrome';
import ConsentFlowPreview from '@/components/platform/ConsentFlowPreview';
import PlatformFaqAccordion from '@/components/platform/PlatformFaqAccordion';
import JsonLd from '@/components/seo/JsonLd';
import { PLATFORM_FAQS } from '@/data/faqs';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  createPageMetadata,
  ORG_ID,
  SITE_URL,
} from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Platform Architecture & Data Governance',
  description:
    'Explore DharaSetu’s 4-layer rural architecture, consent-aware farmer data governance, masking safeguards, and honest live-versus-roadmap status in Rajasthan.',
  path: '/platform',
  ogDescription:
    'Transparent breakdown of DharaSetu’s live workflows, privacy safeguards, and planned digital agriculture interoperability architecture.',
});

const ARCHITECTURE_LAYERS = [
  {
    layer: 'Layer 01',
    title: 'Assisted Village Access Interface',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    icon: Store,
    summary:
      'Role-authenticated Center Operator workspace enabling structured 6-step farmer onboarding, duplicate verification, and receipt output.',
    components: [
      '/center/* Next.js App Router portal',
      'Duplicate phone & profile validation',
      'Printable & shareable reference receipts',
    ],
  },
  {
    layer: 'Layer 02',
    title: 'Structured Profile & Operational Core',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    icon: Database,
    summary:
      'MongoDB/Mongoose persistence separating farmer demographics, seasonal crop/input intake, operator wallets, and admin verification queues.',
    components: [
      'Structured Farmer & Operator schemas',
      'Idempotency-key submission protection',
      'Role-scoped .xlsx spreadsheet exports',
    ],
  },
  {
    layer: 'Layer 03',
    title: 'Consent, Masking & Governance Controls',
    status: 'LIVE BASIC • ENHANCEMENTS PLANNED',
    badgeClass: 'ds-status-dev',
    icon: ShieldCheck,
    summary:
      'Mandatory intake consent acknowledgement, Aadhaar masking in stored display fields, and RBAC dashboard boundaries—expanding toward granular self-service controls.',
    components: [
      'Mandatory consentAccepted record (LIVE)',
      'Masked Aadhaar display storage (LIVE)',
      'Farmer self-service consent dashboard (PLANNED)',
    ],
  },
  {
    layer: 'Layer 04',
    title: 'External Interoperability & Partner Facilitation',
    status: 'PLANNED ROADMAP',
    badgeClass: 'ds-status-planned',
    icon: Server,
    summary:
      'Modular schema readiness designed to connect strictly with authorized financial, warehousing, insurance, or digital public infrastructure partners.',
    components: [
      'Partner bank / KCC facilitation adapters',
      'FPO demand aggregation dashboards',
      'Authorized ecosystem API connectors (PLANNED)',
    ],
  },
];

export default function PlatformPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Platform & Data Governance', path: '/platform' },
      ]),
      buildFaqSchema(PLATFORM_FAQS),
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/platform#webpage`,
        url: `${SITE_URL}/platform`,
        name: 'Platform Architecture & Data Governance | DharaSetu',
        description:
          '4-layer rural AgriTech architecture, role-scoped data protection, masked sensitive identifiers, and honest live vs. planned status.',
        about: { '@id': ORG_ID },
        inLanguage: 'en-IN',
      },
    ],
  };

  return (
    <PublicPageChrome defaultModalCategory="AgriTech Partner">
      <JsonLd data={structuredData} />
      {/* ====================================================================
          SECTION 01 — PLATFORM HERO
         ==================================================================== */}
      <section
        id="platform-hero"
        aria-labelledby="platform-hero-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PLATFORM &amp; ARCHITECTURE</span>
              </div>

              <h1
                id="platform-hero-heading"
                className="ds-display mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Privacy-First Architecture Built for{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Rural Realities.
                </span>
              </h1>

              <p
                className="ds-body-lg max-w-2xl mb-6"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                An engineering overview of how DharaSetu connects local village
                desks, structured consent-recorded farmer profiles, and future
                institutional workflows—with complete transparency between live
                code and planned roadmap.
              </p>

              <div className="ds-cta-group">
                <InquiryModalButton
                  className="ds-btn ds-btn-primary ds-btn-lg"
                  category="AgriTech Partner"
                >
                  <span>Discuss Technical Collaboration</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </InquiryModalButton>

                <a
                  href="#architecture-layers"
                  className="ds-btn ds-btn-secondary ds-btn-lg"
                >
                  <span>Explore 4-Layer Architecture</span>
                </a>
              </div>
            </div>

            {/* Right 5 Cols: Clean Stacked Architecture Snapshot */}
            <div className="lg:col-span-5">
              <div
                className="rounded-2xl p-6 space-y-3"
                style={{
                  backgroundColor: 'var(--ds-white)',
                  border: '1px solid var(--ds-border)',
                  boxShadow: 'var(--ds-shadow-md)',
                }}
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--ds-border-subtle)]">
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider"
                    style={{ color: 'var(--ds-forest)' }}
                  >
                    Architecture Stack Summary
                  </span>
                  <span className="ds-badge ds-status-verified">
                    Next.js 16 • MongoDB
                  </span>
                </div>

                {[
                  {
                    tier: '04. External Facilitation & Adapters',
                    tag: 'PLANNED',
                    cls: 'ds-status-planned',
                  },
                  {
                    tier: '03. Consent, Masking & Audit Governance',
                    tag: 'BASIC LIVE',
                    cls: 'ds-status-dev',
                  },
                  {
                    tier: '02. Structured Farmer & Intake Core',
                    tag: 'LIVE',
                    cls: 'ds-status-live',
                  },
                  {
                    tier: '01. Assisted Village Center Portal',
                    tag: 'LIVE',
                    cls: 'ds-status-live',
                  },
                ].map((row) => (
                  <div
                    key={row.tier}
                    className="rounded-xl px-4 py-3 flex items-center justify-between gap-3"
                    style={{
                      backgroundColor: 'var(--ds-ivory-soft)',
                      border: '1px solid var(--ds-border-subtle)',
                    }}
                  >
                    <span
                      className="text-xs sm:text-sm font-bold"
                      style={{ color: 'var(--ds-charcoal)' }}
                    >
                      {row.tier}
                    </span>
                    <span className={`ds-badge ${row.cls} shrink-0`}>
                      <span>{row.tag}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 02 — INTEGRATION TRANSPARENCY NOTICE
         ==================================================================== */}
      <section
        id="integration-notice"
        aria-labelledby="integration-notice-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mb-8">
            <div className="ds-eyebrow mb-4">
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Integration Truthfulness</span>
            </div>
            <h2
              id="integration-notice-heading"
              className="ds-h1 mb-3"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Clear Distinction Between{' '}
              <span style={{ color: 'var(--ds-forest)' }}>
                Operational &amp; Planned Systems.
              </span>
            </h2>
          </div>

          <div className="ds-info-panel mb-8 flex items-start gap-3">
            <Info
              className="h-5 w-5 shrink-0 mt-0.5"
              style={{ color: 'var(--ds-trust-blue-ink)' }}
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong>No Unauthorized Government Integration Claims:</strong>{' '}
              DharaSetu has <strong>no live API connection</strong> to
              government AgriStack, Apna Khata, DLRMP, or statutory Aadhaar OTP
              verification services today. Profile schemas are structured cleanly
              for potential authorized interoperability in the future.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="ds-card-info p-5">
              <span className="ds-badge ds-status-live mb-3">
                <span className="ds-status-dot" aria-hidden="true" />
                <span>LIVE TODAY</span>
              </span>
              <h3
                className="text-sm font-extrabold mb-2"
                style={{
                  color: 'var(--ds-charcoal)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                Core Center &amp; Admin Workflows
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Operator login with 4-digit PIN, 6-step farmer onboarding,
                duplicate prevention, consent capture, Aadhaar masking, receipts,
                and Excel reporting.
              </p>
            </article>

            <article className="ds-card-info p-5">
              <span className="ds-badge ds-status-dev mb-3">
                <span className="ds-status-dot" aria-hidden="true" />
                <span>IN DEVELOPMENT</span>
              </span>
              <h3
                className="text-sm font-extrabold mb-2"
                style={{
                  color: 'var(--ds-charcoal)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                Cluster Aggregation &amp; Offline Drafts
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Multi-village FPO demand dashboards, resilient local draft
                queueing for weak signal areas, and rural background sync.
              </p>
            </article>

            <article className="ds-card-info p-5">
              <span className="ds-badge ds-status-planned mb-3">
                <span className="ds-status-dot" aria-hidden="true" />
                <span>PLANNED</span>
              </span>
              <h3
                className="text-sm font-extrabold mb-2"
                style={{
                  color: 'var(--ds-charcoal)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                Self-Service Consent &amp; External APIs
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Farmer self-service consent history, SMS/WhatsApp alerts,
                authorized institutional connectors, and partner credit/insurance
                routing.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 03 — 4-LAYER ARCHITECTURE EXPLORER
         ==================================================================== */}
      <section
        id="architecture-layers"
        aria-labelledby="layers-heading"
        className="ds-section ds-section-sage"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mb-10">
            <div className="ds-eyebrow mb-4">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>System Layers</span>
            </div>
            <h2
              id="layers-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Four Modular Architectural{' '}
              <span style={{ color: 'var(--ds-forest)' }}>Layers.</span>
            </h2>
          </div>

          <div className="space-y-5">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <article
                  key={layer.layer}
                  className="ds-card-service p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="ds-icon-box" aria-hidden="true">
                          <Icon className="h-5 w-5" strokeWidth={1.9} />
                        </span>
                        <span
                          className="text-xs font-extrabold uppercase tracking-wider"
                          style={{ color: 'var(--ds-gold-ink)' }}
                        >
                          {layer.layer}
                        </span>
                        <span className={`ds-badge ${layer.badgeClass}`}>
                          <span className="ds-status-dot" aria-hidden="true" />
                          <span>{layer.status}</span>
                        </span>
                      </div>

                      <h3
                        className="ds-h3 mb-2"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        {layer.title}
                      </h3>

                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        {layer.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <ul
                        className="rounded-xl p-4 space-y-2 list-none m-0"
                        style={{
                          backgroundColor: 'var(--ds-ivory-soft)',
                          border: '1px solid var(--ds-border-subtle)',
                        }}
                      >
                        {layer.components.map((comp) => (
                          <li
                            key={comp}
                            className="flex items-start gap-2 text-xs font-medium"
                            style={{ color: 'var(--ds-charcoal)' }}
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 mt-0.5"
                              style={{ color: 'var(--ds-forest)' }}
                              aria-hidden="true"
                            />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 04 — DATA GOVERNANCE & CONCEPTUAL CONSENT PREVIEW
         ==================================================================== */}
      <section
        id="data-governance"
        aria-labelledby="governance-heading"
        className="ds-section ds-section-forest"
        style={{ borderBottom: '1px solid var(--ds-border-dark-surface)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="ds-eyebrow-dark">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Security &amp; Governance Practices</span>
              </div>

              <h2
                id="governance-heading"
                className="ds-h1"
                style={{ color: 'var(--ds-white)' }}
              >
                Role-Scoped Data &amp;{' '}
                <span style={{ color: 'var(--ds-gold-light)' }}>
                  Consent Controls.
                </span>
              </h2>

              <p
                className="ds-body"
                style={{ color: 'rgba(245, 243, 234, 0.85)' }}
              >
                Verified codebase safeguards ensure sensitive farmer records are
                never openly exposed, while laying groundwork for granular
                permission workflows.
              </p>

              <ul className="space-y-3 list-none p-0 text-xs sm:text-sm">
                {[
                  {
                    title: 'Masked Sensitive Identifiers',
                    desc: 'Aadhaar display numbers are masked during persistence to minimize unnecessary exposure.',
                  },
                  {
                    title: 'Authenticated RBAC Boundaries',
                    desc: 'Center operators can view only records they submitted; administrative oversight stays separated.',
                  },
                  {
                    title: 'Submission Consent & Activity Logs',
                    desc: 'Consent confirmation is required at onboarding alongside operational activity tracking.',
                  },
                ].map((item) => (
                  <li
                    key={item.title}
                    className="rounded-xl p-4"
                    style={{
                      backgroundColor: 'rgba(245, 243, 234, 0.06)',
                      border: '1px solid rgba(245, 243, 234, 0.14)',
                    }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <FileCheck
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ds-gold-light)' }}
                        aria-hidden="true"
                      />
                      <span
                        className="font-bold"
                        style={{ color: 'var(--ds-white)' }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: 'rgba(245, 243, 234, 0.78)' }}
                    >
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <ConsentFlowPreview />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 05 — OFFLINE-FIRST ROADMAP
         ==================================================================== */}
      <section
        id="offline-architecture"
        aria-labelledby="offline-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="ds-eyebrow mb-4">
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Connectivity Engineering</span>
              </div>
              <h2
                id="offline-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Progressive Offline Readiness{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  for Weak-Signal Villages.
                </span>
              </h2>
              <p
                className="ds-body mb-4"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                While current center onboarding operates online using standard
                web forms and idempotency keys, rural mobile coverage drops
                frequently across Bharatpur panchayats.
              </p>
              <p
                className="ds-body"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Our engineering roadmap builds cleanly on the repository’s
                existing PWA manifests and service-worker scaffolding toward
                safe offline draft storage and retry-based synchronization.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  status: 'LIVE TODAY',
                  cls: 'ds-status-live',
                  title: 'Idempotent Online Submissions',
                  desc: 'Prevents duplicate farmer records during unstable 3G/4G retries.',
                },
                {
                  status: 'IN CODEBASE (SCAFFOLD)',
                  cls: 'ds-status-dev',
                  title: 'PWA Manifests & SW File',
                  desc: 'Center and Admin manifest configurations present prior to full offline activation.',
                },
                {
                  status: 'IN DEVELOPMENT',
                  cls: 'ds-status-dev',
                  title: 'Local Draft Persistence',
                  desc: 'Resilient browser-side form draft queueing during intermittent network drops.',
                },
                {
                  status: 'PLANNED',
                  cls: 'ds-status-planned',
                  title: 'Encrypted Sync & Conflict Queue',
                  desc: 'Automated background synchronization with operator reconciliation status.',
                },
              ].map((card) => (
                <article key={card.title} className="ds-card-info p-4">
                  <span className={`ds-badge ${card.cls} mb-2.5`}>
                    <span>{card.status}</span>
                  </span>
                  <h3
                    className="text-sm font-extrabold mb-1"
                    style={{
                      color: 'var(--ds-charcoal)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    {card.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 06 — PLATFORM FAQ
         ==================================================================== */}
      <section
        id="platform-faq"
        aria-labelledby="platform-faq-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="ds-eyebrow mb-4">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Technical Questions</span>
              </div>
              <h2
                id="platform-faq-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Architecture &amp; Governance FAQ.
              </h2>
              <p
                className="ds-body mb-4"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Direct answers grounded in DharaSetu’s actual implementation.
              </p>
              <Link
                href="/partnerships"
                className="text-xs font-bold underline underline-offset-4"
                style={{ color: 'var(--ds-forest)' }}
              >
                Explore FPO &amp; Institutional Partnerships →
              </Link>
            </div>

            <div className="lg:col-span-8">
              <PlatformFaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 07 — FINAL TECHNICAL CTA
         ==================================================================== */}
      <section
        id="platform-cta"
        aria-labelledby="platform-cta-heading"
        className="ds-section ds-section-white"
      >
        <div className="ds-container">
          <div
            className="rounded-3xl p-8 sm:p-12 text-center"
            style={{
              backgroundColor: 'var(--ds-forest)',
              color: 'var(--ds-ivory)',
              border: '1px solid rgba(212, 160, 23, 0.35)',
              boxShadow: 'var(--ds-shadow-lg)',
            }}
          >
            <div className="max-w-2xl mx-auto">
              <h2
                id="platform-cta-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-white)' }}
              >
                Evaluate or Build With Our Bharatpur Team.
              </h2>
              <p
                className="ds-body-lg mb-7"
                style={{ color: 'rgba(245, 243, 234, 0.88)' }}
              >
                Connect with us to review data governance workflows, pilot
                interoperability concepts, or rural service integrations.
              </p>
              <div className="ds-cta-group justify-center mb-5">
                <InquiryModalButton
                  className="ds-btn ds-btn-gold ds-btn-lg"
                  category="AgriTech Partner"
                >
                  <span>Discuss Technical Collaboration</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </InquiryModalButton>
                <Link
                  href="/partnerships"
                  className="ds-btn ds-btn-ghost-dark ds-btn-lg"
                >
                  <span>Explore Partnerships</span>
                </Link>
              </div>
              <a
                href="tel:+918619152422"
                className="inline-flex items-center gap-1.5 text-xs font-semibold no-underline transition-colors text-[rgba(245,243,234,0.86)] hover:text-[#D4A017]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Direct Helpline: +91 8619152422</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicPageChrome>
  );
}
