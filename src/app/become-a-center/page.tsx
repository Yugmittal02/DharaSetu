import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  HelpCircle,
  Info,
  KeyRound,
  LogIn,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  Smartphone,
  Store,
  UserCheck,
  Wallet,
} from 'lucide-react';
import {
  BecomeCenterChrome,
  CenterApplyButton,
} from '@/components/become-a-center/BecomeCenterChrome';
import CenterFaqAccordion from '@/components/become-a-center/CenterFaqAccordion';
import JsonLd from '@/components/seo/JsonLd';
import { CENTER_FAQS } from '@/data/faqs';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  createPageMetadata,
  ORG_ID,
  SITE_URL,
} from '@/lib/seo';
import centerDeskPhoto from '../../../public/images/center-assisted-desk.jpg';

export const metadata: Metadata = createPageMetadata({
  title: 'Become a Center | CSC & VLE Rural Access Network',
  description:
    'Join DharaSetu as a local village access center in Rajasthan. Assist farmers with structured profiles, receipts, and agricultural service workflows from your CSC or VLE desk.',
  path: '/become-a-center',
  ogDescription:
    'Operate a local assisted DharaSetu Center with structured farmer onboarding tools, transparent tracking, and Bharatpur pilot support.',
});

const PORTAL_CAPABILITIES = [
  {
    title: '6-Step Assisted Farmer Intake',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    description:
      'Guided web workflow capturing basic details, masked ID references, land/crop information, service interests, and consent confirmation.',
    icon: UserCheck,
  },
  {
    title: 'Duplicate Prevention & Receipts',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    description:
      'Automatic duplicate checks before submission along with printable and shareable profile receipts referencing platform IDs.',
    icon: Printer,
  },
  {
    title: 'Directory Tracking & Excel Exports',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    description:
      'Review onboarded farmer statuses in My Farmers and export clean spreadsheet summaries for cluster reporting.',
    icon: FileSpreadsheet,
  },
  {
    title: 'Wallet & Commission Ledger',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    description:
      'Transparent visibility into center wallet balances, commission settlements, and transaction history inside the operator dashboard.',
    icon: Wallet,
  },
  {
    title: 'PIN-Protected Access & Support',
    status: 'LIVE',
    badgeClass: 'ds-status-live',
    description:
      'Operator ID verification, first-login PIN setup, and dedicated Bharatpur helpline coordination for active centers.',
    icon: KeyRound,
  },
  {
    title: 'Offline Local Draft Queueing',
    status: 'IN DEVELOPMENT',
    badgeClass: 'ds-status-dev',
    description:
      'Encrypted local queueing and resilient background sync for areas with weak cellular signal remain under active development.',
    icon: Smartphone,
  },
];

const ONBOARDING_STAGES = [
  {
    step: '01',
    title: 'Submit Center Inquiry',
    detail:
      'Share your name, shop or CSC/VLE name, village/gram panchayat, block, and contact details via our onboarding form.',
  },
  {
    step: '02',
    title: 'Local Desk Verification',
    detail:
      'Our Bharatpur coordination team reviews regional fit, desk readiness, and explains applicable center guidelines.',
  },
  {
    step: '03',
    title: 'Operator Provisioning & PIN',
    detail:
      'Once approved, Admin provisions your unique Operator ID and you set a secure 4-digit PIN on first login at /center/login.',
  },
  {
    step: '04',
    title: 'Start Assisted Onboarding',
    detail:
      'Use /center/dashboard to assist local farmers with structured Kisan profiles, crop demand capture, and printed receipts.',
  },
];

export default function BecomeACenterPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Become a Center', path: '/become-a-center' },
      ]),
      buildFaqSchema(CENTER_FAQS),
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/become-a-center#service`,
        name: 'DharaSetu Village Access Center Network',
        serviceType: 'Assisted Rural Digital Agriculture Center Program',
        provider: { '@id': ORG_ID },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Bharatpur and Eastern Rajasthan, India',
        },
        description:
          'Onboarding program for CSC/VLE operators and village entrepreneurs to provide free assisted farmer profiling, consent recording, and receipt issuance.',
      },
    ],
  };

  return (
    <BecomeCenterChrome>
      <JsonLd data={structuredData} />
      {/* ====================================================================
          SECTION 01 — BECOME A CENTER HERO
         ==================================================================== */}
      <section
        id="center-hero"
        aria-labelledby="center-hero-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <Store className="h-3.5 w-3.5" aria-hidden="true" />
                <span>VILLAGE ACCESS NETWORK</span>
              </div>

              <h1
                id="center-hero-heading"
                className="ds-display mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Serve Your Farming Community as a{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  DharaSetu Center.
                </span>
              </h1>

              <p
                className="ds-body-lg max-w-2xl mb-4"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Partner with DharaSetu to turn your local CSC, VLE, or village
                service desk into a trusted agricultural access point—backed by
                structured onboarding tools, receipts, and clear operational
                tracking.
              </p>

              <p
                className="ds-hindi text-sm sm:text-base font-semibold mb-7"
                style={{ color: 'var(--ds-forest)' }}
              >
                अपने गाँव के किसानों को सरल डिजिटल कृषि सहायता प्रदान करने वाला विश्वसनीय केंद्र बनें।
              </p>

              <div className="ds-cta-group mb-5">
                <CenterApplyButton
                  className="ds-btn ds-btn-primary ds-btn-lg"
                  category="CSC / VLE Center Operator"
                >
                  <span>Apply to Become a Center</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </CenterApplyButton>

                <Link
                  href="/center/login"
                  rel="nofollow"
                  className="ds-btn ds-btn-secondary ds-btn-lg"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Existing Center Login</span>
                </Link>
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
                  <span>Pilot Focus: Bharatpur &amp; Eastern Rajasthan</span>
                </span>
                <span
                  className="inline-flex items-center gap-1.5"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  <CheckCircle2
                    className="h-4 w-4"
                    style={{ color: 'var(--ds-forest)' }}
                    aria-hidden="true"
                  />
                  <span>Free Farmer Access Model</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={centerDeskPhoto}
                  alt="Local rural service center operator helping a farmer register digital agricultural details at a sunlit village desk"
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
                    Assisted Rural Center Network
                  </span>
                  <span className="ds-badge ds-status-live">
                    <span className="ds-status-dot" aria-hidden="true" />
                    <span>LIVE PORTAL</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 02 — ROLE OF A DHARASETU CENTER
         ==================================================================== */}
      <section
        id="center-role"
        aria-labelledby="center-role-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="ds-eyebrow mb-4">
                <span>Why Local Desks Matter</span>
              </div>
              <h2
                id="center-role-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                The Human Bridge Between{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Technology and Villages.
                </span>
              </h2>
              <p
                className="ds-body-lg mb-4"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Self-service mobile apps often fail farmers at the last mile due
                to form complexity, language hurdles, and uncertainty around
                digital consent.
              </p>
              <p
                className="ds-body"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                DharaSetu Centers fill that gap through face-to-face assistance.
                Operators help farmers organize accurate agricultural profiles,
                document pre-season crop and input requirements, and understand
                relevant service pathways honestly.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Face-to-Face Farmer Intake',
                  desc: 'Guide farmers clearly through demographics, landholding category, crop season, and consent confirmation.',
                },
                {
                  title: 'Zero Product-Sale Pressure',
                  desc: 'Centers serve as neutral agricultural access desks—DharaSetu does not push seeds, fertilizers, or retail mandates.',
                },
                {
                  title: 'Organized Documentation Readiness',
                  desc: 'Reduce incomplete submissions with duplicate verification checks and instant reference receipts.',
                },
                {
                  title: 'Clear Role & Governance',
                  desc: 'Admin-supervised provisioning keeps center data scoped strictly to each authorized operator.',
                },
              ].map((item) => (
                <article key={item.title} className="ds-card-info p-5">
                  <h3
                    className="text-sm font-extrabold mb-1.5"
                    style={{
                      color: 'var(--ds-charcoal)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 03 — OPERATOR PORTAL CAPABILITIES
         ==================================================================== */}
      <section
        id="portal-capabilities"
        aria-labelledby="portal-capabilities-heading"
        className="ds-section ds-section-sage"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mb-10 lg:mb-12">
            <div className="ds-eyebrow mb-4">
              <span>Built &amp; Operational Today</span>
            </div>
            <h2
              id="portal-capabilities-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Inside the DharaSetu{' '}
              <span style={{ color: 'var(--ds-forest)' }}>Center Portal.</span>
            </h2>
            <p
              className="ds-body-lg"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              Authorized operators work inside a dedicated web workspace
              designed for fast intake, clear tracking, and transparent records.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PORTAL_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.title}
                  className="ds-card-service p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <span className="ds-icon-box" aria-hidden="true">
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <span className={`ds-badge ${cap.badgeClass}`}>
                        <span className="ds-status-dot" aria-hidden="true" />
                        <span>{cap.status}</span>
                      </span>
                    </div>

                    <h3
                      className="text-base font-extrabold mb-2"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      {cap.title}
                    </h3>

                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      {cap.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 04 — READINESS & ELIGIBILITY
         ==================================================================== */}
      <section
        id="eligibility"
        aria-labelledby="eligibility-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="ds-eyebrow mb-4">
                <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Center Eligibility</span>
              </div>

              <h2
                id="eligibility-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Simple Requirements to{' '}
                <span style={{ color: 'var(--ds-forest)' }}>Get Started.</span>
              </h2>

              <p
                className="ds-body mb-6"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                DharaSetu works with practical village desks—whether an
                established CSC/VLE point or an accessible local entrepreneur
                committed to accurate, honest farmer service.
              </p>

              <ul className="space-y-3 list-none p-0">
                {[
                  'Accessible village or gram panchayat desk where farmers can visit comfortably',
                  'Basic internet-enabled smartphone, laptop, or desktop setup for accessing /center/login',
                  'Ability to print or share profile receipts clearly with visiting farmers',
                  'Commitment to collecting explicit farmer consent and never charging farmers for registration',
                ].map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 mt-1"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="ds-info-panel flex items-start gap-3">
                <Info
                  className="h-5 w-5 shrink-0 mt-0.5"
                  style={{ color: 'var(--ds-trust-blue-ink)' }}
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <strong>No Hardware Lock-In or Franchise Quotas:</strong>{' '}
                  You do not need to purchase proprietary devices to inquire.
                  Existing CSC / VLE ID holders can include their CSC ID during
                  verification review.
                </div>
              </div>

              <div className="ds-quote-panel space-y-2">
                <p
                  className="text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: 'var(--ds-forest)' }}
                >
                  Commercial &amp; Settlement Clarity
                </p>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  While farmers receive free access, authorized operator wallet
                  settlements and applicable terms are configured per district
                  and shared directly by our Bharatpur team during center
                  approval—no speculative commission figures are advertised
                  before review.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 05 — 4-STAGE ONBOARDING PROCESS
         ==================================================================== */}
      <section
        id="center-onboarding"
        aria-labelledby="center-onboarding-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="ds-eyebrow mb-4">
              <span>Operator Provisioning Flow</span>
            </div>
            <h2
              id="center-onboarding-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              From Application Inquiry to{' '}
              <span style={{ color: 'var(--ds-forest)' }}>Active Center.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ONBOARDING_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="rounded-2xl p-6 flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--ds-white)',
                  border: '1px solid var(--ds-border)',
                  boxShadow: 'var(--ds-shadow-sm)',
                }}
              >
                <div>
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold mb-4"
                    style={{
                      backgroundColor: 'var(--ds-forest)',
                      color: 'var(--ds-gold-light)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    {stage.step}
                  </span>
                  <h3
                    className="text-base font-extrabold mb-2"
                    style={{
                      color: 'var(--ds-charcoal)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    {stage.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 06 — OPERATOR TRUST & PORTAL SPLIT
         ==================================================================== */}
      <section
        id="center-terms"
        aria-labelledby="center-terms-heading"
        className="ds-section ds-section-forest"
        style={{ borderBottom: '1px solid var(--ds-border-dark-surface)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="ds-eyebrow-dark mb-4">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Portal Separation</span>
              </div>

              <h2
                id="center-terms-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-white)' }}
              >
                Already Provisioned as an{' '}
                <span style={{ color: 'var(--ds-gold-light)' }}>
                  Active Center?
                </span>
              </h2>

              <p
                className="ds-body mb-6"
                style={{ color: 'rgba(245, 243, 234, 0.85)' }}
              >
                If you have already received your DharaSetu Operator ID from
                Admin, sign in directly to access farmer onboarding, receipt
                downloads, and center support. New applicants should submit a
                center onboarding inquiry first.
              </p>

              <div className="ds-cta-group">
                <Link
                  href="/center/login"
                  rel="nofollow"
                  className="ds-btn ds-btn-gold"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Go to Center Login</span>
                </Link>
                <CenterApplyButton
                  className="ds-btn ds-btn-ghost-dark"
                  category="CSC / VLE Center Operator"
                >
                  <span>New Applicant Inquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </CenterApplyButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="rounded-2xl p-6 space-y-3"
                style={{
                  backgroundColor: 'rgba(17, 42, 31, 0.78)',
                  border: '1px solid rgba(212, 160, 23, 0.35)',
                }}
              >
                <p
                  className="text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: 'var(--ds-gold-light)' }}
                >
                  Center Accountability Standard
                </p>
                <ul className="space-y-2 list-none p-0 text-xs sm:text-sm">
                  {[
                    'Farmer access remains free at participating desks',
                    'Consent confirmation must reflect genuine farmer permission',
                    'Platform IDs must never be presented as official govt IDs',
                    'DharaSetu does not lend money or hold farmer funds',
                  ].map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2"
                      style={{ color: 'rgba(245, 243, 234, 0.88)' }}
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 mt-0.5"
                        style={{ color: 'var(--ds-gold-light)' }}
                        aria-hidden="true"
                      />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 07 — OPERATOR FAQ
         ==================================================================== */}
      <section
        id="center-faq"
        aria-labelledby="center-faq-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="ds-eyebrow mb-4">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Operator Questions</span>
              </div>
              <h2
                id="center-faq-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Center Onboarding FAQ.
              </h2>
              <p
                className="ds-body mb-5"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Practical answers around eligibility, portal credentials, and
                how DharaSetu supports village centers.
              </p>
              <a
                href="tel:+918619152422"
                className="ds-btn ds-btn-secondary ds-btn-sm"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call +91 8619152422</span>
              </a>
            </div>

            <div className="lg:col-span-8">
              <CenterFaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 08 — FINAL CENTER CTA
         ==================================================================== */}
      <section
        id="center-final-cta"
        aria-labelledby="center-cta-heading"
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
                id="center-cta-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-white)' }}
              >
                Ready to Represent DharaSetu in Your Village?
              </h2>
              <p
                className="ds-body-lg mb-7"
                style={{ color: 'rgba(245, 243, 234, 0.88)' }}
              >
                Submit your center details to start verification with our
                Bharatpur pilot team—or log in directly if your center is
                already active.
              </p>
              <div className="ds-cta-group justify-center">
                <CenterApplyButton
                  className="ds-btn ds-btn-gold ds-btn-lg"
                  category="CSC / VLE Center Operator"
                >
                  <span>Apply as a Center</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </CenterApplyButton>
                <Link
                  href="/center/login"
                  rel="nofollow"
                  className="ds-btn ds-btn-ghost-dark ds-btn-lg"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Existing Center Login</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </BecomeCenterChrome>
  );
}

