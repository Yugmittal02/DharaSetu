import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  Handshake,
  HelpCircle,
  Info,
  Landmark,
  Layers,
  Lock,
  MapPin,
  Phone,
  Shield,
  ShieldCheck,
  Sprout,
  Warehouse,
} from 'lucide-react';
import {
  InquiryModalButton,
  PublicPageChrome,
} from '@/components/public/PublicPageChrome';
import PartnerFaqAccordion from '@/components/partnerships/PartnerFaqAccordion';
import JsonLd from '@/components/seo/JsonLd';
import { PARTNER_FAQS } from '@/data/faqs';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  createPageMetadata,
  ORG_ID,
  SITE_URL,
} from '@/lib/seo';
import fpoMeetingPhoto from '../../../public/images/fpo-collaboration.jpg';
import bharatpurLandscape from '../../../public/images/bharatpur-landscape.jpg';

export const metadata: Metadata = createPageMetadata({
  title: 'FPO & Institutional Rural Agri Partnerships',
  description:
    'Collaborate with DharaSetu on FPO farmer member profiling, seasonal input demand capture, and compliant rural service facilitation starting in Bharatpur, Rajasthan.',
  path: '/partnerships',
  ogDescription:
    'Partner with a structured, consent-aware rural access network for FPO coordination and agricultural facilitation in Rajasthan.',
});

const READINESS_MATRIX = [
  {
    capability: 'Assisted Farmer & FPO Member Profile Intake',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    detail:
      'Center onboarding captures demographics, FPO membership flags, landholding category, seasonal crop plans, and current requirements.',
  },
  {
    capability: 'Structured Spreadsheet Exports (.xlsx)',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    detail:
      'Authenticated role-scoped report exports for pilot review and cluster-level agricultural coordination.',
  },
  {
    capability: 'FPO Demand Cluster Workflows',
    status: 'IN DEVELOPMENT',
    badgeClass: 'ds-status-dev',
    detail:
      'Dedicated multi-village FPO demand aggregation views and cluster procurement planning interfaces.',
  },
  {
    capability: 'Institutional Credit, Insurance & Market Linkages',
    status: 'PLANNED',
    badgeClass: 'ds-status-planned',
    detail:
      'External partner routing for KCC inquiries, warehouse receipt finance, PMFBY insurance support, and buyer coordination.',
  },
];

const PILOT_STAGES = [
  {
    step: '01',
    title: 'Scope & District Alignment',
    desc: 'Identify target villages, FPO member clusters, or institutional service readiness goals in Bharatpur.',
  },
  {
    step: '02',
    title: 'Structured Center Intake',
    desc: 'Coordinate local DharaSetu desks to organize consented farmer profiles, crop plans, and service interests.',
  },
  {
    step: '03',
    title: 'Verified Review & Reporting',
    desc: 'Generate clean status-checked exports and evaluate operational learnings with complete status honesty.',
  },
  {
    step: '04',
    title: 'Gradual Regional Expansion',
    desc: 'Expand pilot templates thoughtfully across neighboring Eastern Rajasthan agricultural clusters.',
  },
];

export default function PartnershipsPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Partnerships', path: '/partnerships' },
      ]),
      buildFaqSchema(PARTNER_FAQS),
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/partnerships#webpage`,
        url: `${SITE_URL}/partnerships`,
        name: 'FPO & Institutional Rural Agri Partnerships | DharaSetu',
        description:
          'Collaboration pathways for Farmer Producer Organizations (FPOs), cooperatives, AgriTech teams, and institutional partners in Bharatpur, Rajasthan.',
        about: { '@id': ORG_ID },
        inLanguage: 'en-IN',
      },
    ],
  };

  return (
    <PublicPageChrome defaultModalCategory="FPO / Farmer Cooperative">
      <JsonLd data={structuredData} />
      {/* ====================================================================
          SECTION 01 — PARTNERSHIPS HERO
         ==================================================================== */}
      <section
        id="partners-hero"
        aria-labelledby="partners-hero-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ECOSYSTEM &amp; FPO COLLABORATION</span>
              </div>

              <h1
                id="partners-hero-heading"
                className="ds-display mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Partner With a Structured{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Rural Access Network.
                </span>
              </h1>

              <p
                className="ds-body-lg max-w-2xl mb-6"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                DharaSetu collaborates with Farmer Producer Organizations (FPOs),
                cooperatives, AgriTech teams, and external financial or insurance
                institutions to organize ground-level agricultural access
                around real village needs.
              </p>

              <div className="ds-cta-group mb-5">
                <InquiryModalButton
                  className="ds-btn ds-btn-primary ds-btn-lg"
                  category="FPO / Farmer Cooperative"
                >
                  <span>Partner as an FPO</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </InquiryModalButton>

                <InquiryModalButton
                  className="ds-btn ds-btn-secondary ds-btn-lg"
                  category="Institutional / Ecosystem Inquiry"
                >
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Institutional Inquiry</span>
                </InquiryModalButton>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
                <span
                  className="inline-flex items-center gap-1.5"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  <MapPin
                    className="h-4 w-4"
                    style={{ color: 'var(--ds-gold-ink)' }}
                    aria-hidden="true"
                  />
                  <span>Pilot Origin: Bharatpur, Rajasthan</span>
                </span>
                <span
                  className="inline-flex items-center gap-1.5"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  <ShieldCheck
                    className="h-4 w-4"
                    style={{ color: 'var(--ds-forest)' }}
                    aria-hidden="true"
                  />
                  <span>Consent-Aware • Strictly Non-Lending Access Layer</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={fpoMeetingPhoto}
                  alt="Farmers and an FPO coordinator reviewing mustard grain samples and seasonal plans in rural Rajasthan"
                  fill
                  priority
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="ds-media-img object-cover object-center"
                />
                <figcaption
                  className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl px-4 py-2.5 shadow-md backdrop-blur-md flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.94)',
                    border: '1px solid var(--ds-border)',
                  }}
                >
                  <span
                    className="text-xs font-bold"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    FPO &amp; Village Cluster Collaboration
                  </span>
                  <span
                    className="ds-hindi text-xs font-bold shrink-0"
                    style={{ color: 'var(--ds-forest)' }}
                  >
                    सामूहिक कृषि समन्वय
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 02 — FOR FPOs & COOPERATIVES
         ==================================================================== */}
      <section
        id="fpo-collaboration"
        aria-labelledby="fpo-collaboration-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="ds-eyebrow mb-4">
                <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                <span>For FPOs &amp; Cooperatives</span>
              </div>

              <h2
                id="fpo-collaboration-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Organize Village-Level{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Member Profiles &amp; Demand.
                </span>
              </h2>

              <p
                className="ds-body-lg mb-5"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                FPOs often spend weeks collecting scattered paper lists before
                every Rabi or Kharif season. DharaSetu helps structure member
                information cleanly at assisted local desks.
              </p>

              <ul className="space-y-3 mb-6 list-none p-0">
                {[
                  'Consistent farmer profile records with village, block, landholding type, and FPO member indicators',
                  'Pre-season capture of crop names, seasons (Rabi/Kharif/Zaid), expected quantities, and current requirements',
                  'Structured spreadsheet exports (.xlsx) supporting collective member planning and institutional discussions',
                  'Transparent non-retail role: DharaSetu supports organization only and does not sell seeds/fertilizers or promise discounts',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 mt-1"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <InquiryModalButton
                className="ds-btn ds-btn-primary"
                category="FPO / Farmer Cooperative"
              >
                <span>Explore FPO Collaboration</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </InquiryModalButton>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  badge: 'LIVE',
                  badgeClass: 'ds-status-live',
                  title: 'Member Profile Organization',
                  text: 'Capture farmer & guardian information, village/GP hierarchy, and FPO affiliation consistently.',
                  icon: Layers,
                },
                {
                  badge: 'LIVE INTAKE',
                  badgeClass: 'ds-status-live',
                  title: 'Seasonal Crop & Need Logging',
                  text: 'Record crop type, season, expected output, and input requirements during assisted center visits.',
                  icon: Sprout,
                },
                {
                  badge: 'LIVE',
                  badgeClass: 'ds-status-live',
                  title: 'Structured Excel Reporting',
                  text: 'Generate spreadsheet exports of verified village entries to aid cluster coordination.',
                  icon: FileSpreadsheet,
                },
                {
                  badge: 'IN DEVELOPMENT',
                  badgeClass: 'ds-status-dev',
                  title: 'Dedicated FPO Cluster Views',
                  text: 'Interactive multi-village aggregation dashboards and supplier linkage workflows remain under development.',
                  icon: Handshake,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.title}
                    className="ds-card-info p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="ds-icon-box ds-icon-box-sage !bg-white !h-9 !w-9"
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.9} />
                        </span>
                        <span className={`ds-badge ${card.badgeClass}`}>
                          <span className="ds-status-dot" aria-hidden="true" />
                          <span>{card.badge}</span>
                        </span>
                      </div>
                      <h3
                        className="text-sm font-extrabold mb-1.5"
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
                        {card.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 03 — FOR FINANCIAL, INSURANCE & AGRITECH INSTITUTIONS
         ==================================================================== */}
      <section
        id="institutional-facilitation"
        aria-labelledby="institutional-heading"
        className="ds-section ds-section-sage"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mb-10 lg:mb-12">
            <div className="ds-eyebrow mb-4">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Institutional &amp; AgriTech Pathways</span>
            </div>

            <h2
              id="institutional-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Compliant Last-Mile Facilitation—{' '}
              <span style={{ color: 'var(--ds-forest)' }}>
                Built Around Real Consent.
              </span>
            </h2>

            <p
              className="ds-body-lg"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              Agricultural banks, insurers, warehouse providers, and AgriTechs
              struggle with fragmented rural reach. DharaSetu prepares structured
              farmer interest pathways while leaving institutional decisions
              strictly with regulated partners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {[
              {
                title: 'Credit & KCC Readiness',
                tag: 'PLANNED • FACILITATION',
                desc: 'Captures farmer bank/KCC interest indicators to prepare structured inquiries for partner banks—never lending directly.',
                icon: Landmark,
              },
              {
                title: 'Warehouse Financing Links',
                tag: 'PLANNED • FACILITATION',
                desc: 'Coordinates farmer warehouse storage interest toward participating external warehousing and credit partners.',
                icon: Warehouse,
              },
              {
                title: 'Crop Insurance Awareness',
                tag: 'PLANNED • FACILITATION',
                desc: 'Supports seasonal scheme education and documentation preparation without underwriting risk or issuing policies.',
                icon: Shield,
              },
              {
                title: 'AgriTech & Advisory Pilots',
                tag: 'IN DEVELOPMENT',
                desc: 'Ground-level distribution pilots connecting verified advisory or technology workflows via village centers.',
                icon: Cpu,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="ds-card-service p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <span
                        className="ds-icon-box ds-icon-box-blue"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <span className="ds-badge ds-status-planned">
                        <span>{item.tag}</span>
                      </span>
                    </div>
                    <h3
                      className="text-base font-extrabold mb-2"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="ds-info-panel flex items-start gap-3">
            <Info
              className="h-5 w-5 shrink-0 mt-0.5"
              style={{ color: 'var(--ds-trust-blue-ink)' }}
              aria-hidden="true"
            />
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong>Strict Non-Guarantee Principle:</strong> DharaSetu does
              not hold farmer money, act as an NBFC/lender, claim government
              ownership, or guarantee credit, insurance, or scheme approvals. No
              unverified partner logos or live bank integrations are claimed.
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 04 — READINESS & GOVERNANCE MATRIX
         ==================================================================== */}
      <section
        id="partnership-readiness"
        aria-labelledby="readiness-heading"
        className="ds-section ds-section-forest"
        style={{ borderBottom: '1px solid var(--ds-border-dark-surface)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mb-10">
            <div className="ds-eyebrow-dark mb-4">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Honest Capability Matrix</span>
            </div>
            <h2
              id="readiness-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-white)' }}
            >
              What Partners Can Rely On{' '}
              <span style={{ color: 'var(--ds-gold-light)' }}>
                Today vs. Roadmap.
              </span>
            </h2>
            <p
              className="ds-body-lg"
              style={{ color: 'rgba(245, 243, 234, 0.84)' }}
            >
              Institutional trust begins with transparent engineering status and
              explicit boundaries around farmer consent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {READINESS_MATRIX.map((row) => (
              <article
                key={row.capability}
                className="rounded-2xl p-6 flex flex-col justify-between"
                style={{
                  backgroundColor: 'rgba(17, 42, 31, 0.78)',
                  border: '1px solid rgba(245, 243, 234, 0.16)',
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3
                      className="text-base font-extrabold"
                      style={{
                        color: 'var(--ds-white)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      {row.capability}
                    </h3>
                    <span className={`ds-badge ${row.badgeClass}`}>
                      <span className="ds-status-dot" aria-hidden="true" />
                      <span>{row.status}</span>
                    </span>
                  </div>
                  <p
                    className="text-xs sm:text-sm leading-relaxed"
                    style={{ color: 'rgba(245, 243, 234, 0.8)' }}
                  >
                    {row.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 05 — BHARATPUR PILOT COLLABORATION SCOPE
         ==================================================================== */}
      <section
        id="pilot-collaboration"
        aria-labelledby="pilot-collab-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={bharatpurLandscape}
                  alt="Morning sunlight over yellow mustard and winter wheat fields in Bharatpur, Rajasthan"
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="ds-media-img object-cover object-center"
                />
                <figcaption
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
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    Bharatpur Pilot Origin
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <span>Structured Pilot Execution</span>
              </div>
              <h2
                id="pilot-collab-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                How Pilot Collaborations Begin in{' '}
                <span style={{ color: 'var(--ds-forest)' }}>Bharatpur.</span>
              </h2>
              <p
                className="ds-body mb-6"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                We focus on disciplined ground-level execution with local FPOs
                and ecosystem partners before scaling district by district.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PILOT_STAGES.map((stage) => (
                  <div key={stage.step} className="ds-card-info p-4">
                    <span
                      className="text-xs font-extrabold uppercase tracking-wider block mb-1"
                      style={{
                        color: 'var(--ds-gold-ink)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      Stage {stage.step}
                    </span>
                    <h3
                      className="text-sm font-extrabold mb-1"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      {stage.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      {stage.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 06 — PARTNERSHIP FAQ
         ==================================================================== */}
      <section
        id="partners-faq"
        aria-labelledby="partners-faq-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="ds-eyebrow mb-4">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Partner Questions</span>
              </div>
              <h2
                id="partners-faq-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Collaboration &amp; Governance FAQ.
              </h2>
              <p
                className="ds-body mb-5"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Clear answers for FPO leaders, rural institutions, and technical
                evaluators.
              </p>
              <Link
                href="/become-a-center"
                className="text-xs font-bold underline underline-offset-4"
                style={{ color: 'var(--ds-forest)' }}
              >
                Looking to operate a local village center instead? →
              </Link>
            </div>

            <div className="lg:col-span-8">
              <PartnerFaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 07 — FINAL PARTNERSHIP CTA
         ==================================================================== */}
      <section
        id="partners-final-cta"
        aria-labelledby="partners-cta-heading"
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
                id="partners-cta-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-white)' }}
              >
                Let&apos;s Build Trusted Rural Linkages Together.
              </h2>
              <p
                className="ds-body-lg mb-7"
                style={{ color: 'rgba(245, 243, 234, 0.88)' }}
              >
                Start a conversation with our Bharatpur partnerships team about
                FPO onboarding, seasonal demand capture, or institutional
                pilots.
              </p>

              <div className="ds-cta-group justify-center mb-5">
                <InquiryModalButton
                  className="ds-btn ds-btn-gold ds-btn-lg"
                  category="FPO / Farmer Cooperative"
                >
                  <span>FPO / Cooperative Inquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </InquiryModalButton>

                <InquiryModalButton
                  className="ds-btn ds-btn-ghost-dark ds-btn-lg"
                  category="Financial / Insurance Institution"
                >
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Institutional / AgriTech Inquiry</span>
                </InquiryModalButton>
              </div>

              <a
                href="tel:+918619152422"
                className="inline-flex items-center gap-1.5 text-xs font-semibold no-underline transition-colors text-[rgba(245,243,234,0.86)] hover:text-[#D4A017]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bharatpur Partnerships Desk: +91 8619152422</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicPageChrome>
  );
}
