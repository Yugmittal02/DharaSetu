import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardEdit,
  ClipboardList,
  FileCheck,
  Handshake,
  HelpCircle,
  Info,
  Lock,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sprout,
  Store,
  UserCheck,
} from 'lucide-react';
import {
  FarmerConnectButton,
  FarmerServicesChrome,
} from '@/components/farmer-services/FarmerServicesChrome';
import FarmerFaqAccordion from '@/components/farmer-services/FarmerFaqAccordion';
import JsonLd from '@/components/seo/JsonLd';
import { FARMER_FAQS } from '@/data/faqs';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  createPageMetadata,
  ORG_ID,
  SITE_URL,
} from '@/lib/seo';
import heroFarmerPhoto from '../../../public/images/hero-rajasthan-farmer.jpg';
import centerDeskPhoto from '../../../public/images/center-assisted-desk.jpg';

export const metadata: Metadata = createPageMetadata({
  title: 'Farmer Services & Kisan Profile in Rajasthan',
  description:
    'Explore DharaSetu’s free assisted farmer profiles, Kisan ID reference workflows, seasonal crop intake, and local village center support starting in Bharatpur, Rajasthan.',
  path: '/farmer-services',
  ogDescription:
    'Free assisted farmer profiles, transparent verification workflows, and local agricultural service access starting from Bharatpur, Rajasthan.',
});

const ONBOARDING_STEPS = [
  {
    number: '01',
    title: 'Connect With a Participating Center',
    description:
      'Visit a participating DharaSetu Center near your village or request local assistance from our Bharatpur coordination team.',
    icon: Store,
  },
  {
    number: '02',
    title: 'Share Relevant Farmer Information',
    description:
      'An authorized operator helps enter basic contact, village, landholding type, seasonal crop plans, and service interests.',
    icon: ClipboardEdit,
  },
  {
    number: '03',
    title: 'Complete Applicable Verification and Consent',
    description:
      'Consent confirmation is recorded before submission, duplicate checks run cleanly, and sensitive ID display fields remain masked.',
    icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'Explore Relevant Available Services',
    description:
      'Receive your platform profile reference and receipt, track review status, and stay connected for agricultural guidance and future pathways.',
    icon: Handshake,
  },
];

const TRUST_HIGHLIGHTS = [
  {
    title: 'Free Farmer Access',
    description:
      'Farmers are not charged to create a profile or ask for basic local guidance through DharaSetu.',
  },
  {
    title: 'Local Assisted Support',
    description:
      'Face-to-face help through local center operators removes complex English-only self-service hurdles.',
  },
  {
    title: 'Clear Information Handling',
    description:
      'Profile records follow structured intake checks with masked display fields for sensitive identity numbers.',
  },
  {
    title: 'Permission and Authorization',
    description:
      'Farmer onboarding records explicit consent confirmation and limits dashboard views by authenticated role.',
  },
  {
    title: 'Transparent Service Status',
    description:
      'We clearly separate what operates live today from capabilities currently under development or planned.',
  },
  {
    title: 'Easy-to-Understand Communication',
    description:
      'Plain language explanations, clear printed/shared receipts, and farmer-friendly local guidance.',
  },
];

export default function FarmerServicesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Farmer Services', path: '/farmer-services' },
      ]),
      buildFaqSchema(FARMER_FAQS),
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/farmer-services#service`,
        name: 'Assisted Farmer Profile & Local Agricultural Access',
        serviceType: 'Digital Agriculture Access & Farmer Onboarding',
        provider: { '@id': ORG_ID },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Bharatpur, Rajasthan, India',
        },
        description:
          'Free assisted farmer profile creation, verification review workflows, seasonal crop requirement intake, and local center support through participating DharaSetu Centers.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
          description: 'Free for farmers at participating local centers.',
        },
      },
    ],
  };

  return (
    <FarmerServicesChrome>
      <JsonLd data={structuredData} />
      {/* ====================================================================
          SECTION 01 — FARMER SERVICES HERO
         ==================================================================== */}
      <section
        id="farmer-hero"
        aria-labelledby="farmer-hero-heading"
        className="ds-section ds-section-ivory relative overflow-hidden"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <span>BUILT AROUND FARMERS</span>
              </div>

              <h1
                id="farmer-hero-heading"
                className="ds-display mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Bringing Farmers Closer to{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Agricultural Opportunities.
                </span>
              </h1>

              <p
                className="ds-body-lg max-w-2xl mb-4"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Discover how DharaSetu aims to simplify farmer information, local
                assistance and access to relevant agricultural services through
                trusted rural networks.
              </p>

              <p
                className="ds-hindi text-sm sm:text-base font-semibold mb-7"
                style={{ color: 'var(--ds-forest)' }}
              >
                किसानों के लिए सरल, निःशुल्क और स्थानीय केंद्र-सहायता आधारित कृषि जानकारी एवं सेवाएं।
              </p>

              <div className="ds-cta-group mb-6">
                <a href="#services" className="ds-btn ds-btn-primary ds-btn-lg">
                  <span>Explore Farmer Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <FarmerConnectButton className="ds-btn ds-btn-secondary ds-btn-lg">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Connect With Us</span>
                </FarmerConnectButton>
              </div>

              {/* Subtle Grounded Trust Strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
                <span
                  className="inline-flex items-center gap-1.5"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  <CheckCircle2
                    className="h-4 w-4"
                    style={{ color: 'var(--ds-forest)' }}
                    aria-hidden="true"
                  />
                  <span>Free Farmer Access</span>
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
                  <span>Local Assisted Centers</span>
                </span>
                <span
                  className="inline-flex items-center gap-1.5"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  <MapPin
                    className="h-4 w-4"
                    style={{ color: 'var(--ds-gold-ink)' }}
                    aria-hidden="true"
                  />
                  <span>Bharatpur, Rajasthan Pilot</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={heroFarmerPhoto}
                  alt="Indian farmer standing beside blooming yellow mustard fields in warm morning sunlight in Rajasthan"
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
                    Assisted Village Access • Free for Farmers
                  </span>
                  <span
                    className="ds-hindi text-xs font-bold shrink-0"
                    style={{ color: 'var(--ds-forest)' }}
                  >
                    निःशुल्क किसान सहायता
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 02 — INTRODUCTION TO DHARASETU
         ==================================================================== */}
      <section
        id="introduction"
        aria-labelledby="farmer-intro-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={centerDeskPhoto}
                  alt="Local service center representative assisting a farmer with digital agricultural paperwork at a village desk"
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="ds-media-img object-cover object-center"
                />
              </figure>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="ds-eyebrow mb-4">
                <span>Understanding DharaSetu</span>
              </div>

              <h2
                id="farmer-intro-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                A Simpler Way to Connect With{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Agricultural Services.
                </span>
              </h2>

              <p
                className="ds-body-lg mb-5"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                DharaSetu aims to bring structured farmer information, assisted
                local access and relevant agricultural services into one
                connected rural platform.
              </p>

              <p
                className="ds-body mb-6"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Instead of asking farmers to manage unfamiliar websites or
                repeated paperwork alone, DharaSetu works through participating
                village centers where trained operators help record accurate
                farmer and crop details inside structured platform workflows.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="ds-card-info p-4">
                  <h3
                    className="text-sm font-extrabold mb-1"
                    style={{
                      color: 'var(--ds-charcoal)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    Connect Through Local Centers
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    No separate smartphone app or self-service password is
                    needed by farmers—assistance happens in person at
                    participating access points.
                  </p>
                </div>

                <div className="ds-card-info p-4">
                  <h3
                    className="text-sm font-extrabold mb-1"
                    style={{
                      color: 'var(--ds-charcoal)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    Independent AgriTech Platform
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    DharaSetu is an independent platform built in Bharatpur,
                    Rajasthan—not a government portal or direct lender.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 03 — DHARASETU KISAN PROFILE
         ==================================================================== */}
      <section
        id="kisan-profile"
        aria-labelledby="kisan-profile-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="ds-eyebrow mb-4">
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>DharaSetu Kisan Profile</span>
              </div>

              <h2
                id="kisan-profile-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Your Agricultural Profile.{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Organized in One Place.
                </span>
              </h2>

              <p
                className="ds-body-lg mb-5"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                During assisted center onboarding, relevant farmer, location,
                and crop details are organized into one structured DharaSetu
                profile so information does not have to be rebuilt from scratch.
              </p>

              <ul className="space-y-3 mb-6 list-none p-0">
                {[
                  'Farmer profile creation with basic contact, village, gram panchayat, and block details',
                  'Structured landholding category (owner, batai, or tenant), seasonal crop plans, and irrigation context where applicable',
                  'Duplicate checks, masked sensitive ID storage, explicit consent confirmation, and admin verification review workflows',
                  'Platform reference ID (e.g., DSF-BHR format) and printable receipt for center follow-up',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 mt-1"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Crucial Statutory Clarity Box */}
              <div className="ds-info-panel flex items-start gap-3">
                <Info
                  className="h-5 w-5 shrink-0 mt-0.5"
                  style={{ color: 'var(--ds-trust-blue-ink)' }}
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <strong>Important Identity Clarity:</strong> A DharaSetu Kisan
                  ID is strictly DharaSetu’s own platform identifier.{' '}
                  <strong>It is NOT an official government-issued Farmer ID</strong>
                  , and creating a profile does not automatically create
                  government recognition, entitlement, or scheme/loan approval.
                </div>
              </div>
            </div>

            {/* Right 6 Columns: Schematic Structure Visual (No fabricated identities) */}
            <div className="lg:col-span-6">
              <div
                className="rounded-2xl p-6 sm:p-8"
                style={{
                  backgroundColor: 'var(--ds-white)',
                  border: '1px solid var(--ds-border)',
                  boxShadow: 'var(--ds-shadow-md)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--ds-border-subtle)]">
                  <div>
                    <p
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: 'var(--ds-gold-ink)' }}
                    >
                      Schematic Record Overview
                    </p>
                    <h3
                      className="text-lg font-extrabold"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      Structure of a DharaSetu Kisan Profile
                    </h3>
                  </div>
                  <span className="ds-badge ds-status-verified">
                    Platform ID Format
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-5">
                  {[
                    {
                      heading: '1. Basic & Location Fields',
                      detail:
                        'Farmer name, guardian reference, village, gram panchayat, block, and district.',
                    },
                    {
                      heading: '2. Masked ID References',
                      detail:
                        'Optional Aadhaar/PAN display references stored in masked format alongside consent status.',
                    },
                    {
                      heading: '3. Land & Crop Context',
                      detail:
                        'Landowner / batai / tenant type, farm unit, crop name, Rabi/Kharif/Zaid season, and needs.',
                    },
                    {
                      heading: '4. Service & Review Status',
                      detail:
                        'Selected areas of interest, submission tracking, and platform reference receipt.',
                    },
                  ].map((field) => (
                    <div
                      key={field.heading}
                      className="rounded-xl p-4"
                      style={{
                        backgroundColor: 'var(--ds-ivory-soft)',
                        border: '1px solid var(--ds-border-subtle)',
                      }}
                    >
                      <p
                        className="text-xs font-extrabold mb-1"
                        style={{
                          color: 'var(--ds-forest)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        {field.heading}
                      </p>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        {field.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <p
                  className="text-[11px] leading-relaxed pt-3 border-t border-[var(--ds-border-subtle)]"
                  style={{ color: 'var(--ds-charcoal-subtle)' }}
                >
                  Illustrative schema summary reflecting actual onboarding
                  record fields; no synthetic farmer identity or sample Kisan ID
                  number is depicted above.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 04 — AGRICULTURAL SERVICES (4 Differentiated Editorial Blocks)
         ==================================================================== */}
      <section
        id="services"
        aria-labelledby="farmer-services-list-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mb-12 lg:mb-14">
            <div className="ds-eyebrow mb-4">
              <span>Service Architecture &amp; Honest Status</span>
            </div>

            <h2
              id="farmer-services-list-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Explore Services Designed Around{' '}
              <span style={{ color: 'var(--ds-forest)' }}>
                Agricultural Needs.
              </span>
            </h2>

            <p
              className="ds-body-lg"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              Each service below carries an explicit implementation badge so
              farmers and partners know exactly what operates live today versus
              what is in active development.
            </p>
          </div>

          <div className="space-y-8">
            {/* SERVICE 01 — FARMER PROFILE & VERIFICATION (Wide Top-Ruled Feature Card • LIVE) */}
            <article className="ds-card-service p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="ds-icon-box" aria-hidden="true">
                      <FileCheck className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="ds-badge ds-status-live">
                      <span className="ds-status-dot" aria-hidden="true" />
                      <span>LIVE</span>
                    </span>
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--ds-charcoal-subtle)' }}
                    >
                      Service 01
                    </span>
                  </div>

                  <h3
                    className="ds-h2 mb-3"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    Farmer Profile &amp; Verification
                  </h3>

                  <p
                    className="ds-body mb-5"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Create a structured farmer profile and complete applicable
                    verification workflows through participating access
                    channels.
                  </p>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Authorized center operators walk through the 6-step intake
                    process, check for duplicate records, confirm farmer consent,
                    and submit entries into DharaSetu’s administrative verification
                    review pipeline with a printable reference receipt.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div
                    className="rounded-xl p-5 space-y-2.5"
                    style={{
                      backgroundColor: 'var(--ds-ivory)',
                      border: '1px solid var(--ds-border)',
                    }}
                  >
                    <p
                      className="text-xs font-extrabold uppercase tracking-wider mb-1"
                      style={{ color: 'var(--ds-forest)' }}
                    >
                      Actual Workflow Coverage
                    </p>
                    {[
                      'Assisted 6-step center intake & duplicate check',
                      'Consent acknowledgement recorded before submission',
                      'Masked sensitive display fields & admin status review',
                      'Clarification: Statutory Aadhaar OTP / gov eKYC is not live',
                    ].map((line) => (
                      <div
                        key={line}
                        className="flex items-start gap-2 text-xs leading-relaxed"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 mt-0.5"
                          style={{ color: 'var(--ds-forest)' }}
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* SERVICES 02 & 03 — ASYMMETRIC SPLIT PAIR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* SERVICE 02 — INPUT DEMAND AGGREGATION (IN DEVELOPMENT) */}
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
                      className="text-xs font-bold uppercase tracking-wider"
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
                    Organize village-level requirements for agricultural inputs
                    such as seeds and fertilizers.
                  </p>

                  <ul className="space-y-2 mb-5 list-none p-0 text-xs sm:text-sm">
                    {[
                      'Capture crop season, expected yield, and current input needs during intake (LIVE)',
                      'Structured village-level exports for planning review (LIVE)',
                      'Dedicated FPO and potential dealer/cluster coordination workflows (IN DEVELOPMENT)',
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--ds-sage-dark)' }}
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
                    backgroundColor: 'var(--ds-white)',
                    border: '1px solid var(--ds-border)',
                    color: 'var(--ds-charcoal-muted)',
                  }}
                >
                  <strong>Clear Boundary:</strong> Recording input needs helps
                  planning and FPO coordination only. DharaSetu does not sell
                  inputs directly or guarantee supply, pricing discounts, or
                  procurement.
                </div>
              </article>

              {/* SERVICE 03 — CROP & SCHEME INFORMATION (IN DEVELOPMENT / PLANNED) */}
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
                    <span className="ds-badge ds-status-planned">
                      <span>ADVISORY PLANNED</span>
                    </span>
                  </div>

                  <h3
                    className="ds-h2 mb-3"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    Crop &amp; Scheme Information
                  </h3>

                  <p
                    className="ds-body-sm leading-relaxed mb-5"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Access relevant agricultural information and assistance
                    understanding available schemes.
                  </p>

                  <ul className="space-y-2 mb-5 list-none p-0 text-xs sm:text-sm">
                    {[
                      'Record farmer interest areas (scheme awareness, market/FPO linkage, guidance) at intake (LIVE)',
                      'Assisted explanation of required documentation at local centers',
                      'Automated eligibility guidance, weather, and mandi updates remain on the planned roadmap (PLANNED)',
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2"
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
                  <strong>Information vs. Decision:</strong> Information support
                  and documentation guidance help farmers prepare—official
                  scheme eligibility and approvals are made strictly by the
                  respective authorities.
                </div>
              </article>
            </div>

            {/* SERVICE 04 — LOCAL SERVICE ACCESS (Forest Highlight Anchor • LIVE) */}
            <article className="ds-card-highlight p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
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
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'rgba(245, 243, 234, 0.72)' }}
                    >
                      Service 04
                    </span>
                  </div>

                  <h3
                    className="ds-h2 mb-3"
                    style={{ color: 'var(--ds-white)' }}
                  >
                    Local Service Access
                  </h3>

                  <p
                    className="ds-body mb-5"
                    style={{ color: 'rgba(245, 243, 234, 0.88)' }}
                  >
                    Connect with participating local centers and relevant
                    agricultural service networks.
                  </p>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'rgba(245, 243, 234, 0.8)' }}
                  >
                    Through trained local operators in Bharatpur, farmers
                    receive face-to-face assistance completing onboarding,
                    printing/sharing receipts, and staying reachable for future
                    partner-facilitated credit, insurance, and market
                    initiatives (currently planned).
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <div
                    className="rounded-xl p-5 space-y-3"
                    style={{
                      backgroundColor: 'rgba(17, 42, 31, 0.72)',
                      border: '1px solid rgba(245, 243, 234, 0.16)',
                    }}
                  >
                    <p
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: 'var(--ds-gold-light)' }}
                    >
                      How Farmers Access Local Help Today
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: 'rgba(245, 243, 234, 0.84)' }}
                    >
                      Send a Farmer Assistance Request to coordinate with our
                      Bharatpur team, or speak directly on our helpline.
                    </p>
                    <div className="pt-1 flex flex-wrap gap-3">
                      <FarmerConnectButton className="ds-btn ds-btn-gold ds-btn-sm">
                        <span>Request Assistance</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </FarmerConnectButton>
                      <a
                        href="tel:+918619152422"
                        className="ds-btn ds-btn-ghost-dark ds-btn-sm"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>+91 8619152422</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 05 — HOW FARMERS CONNECT
         ==================================================================== */}
      <section
        id="how-farmers-connect"
        aria-labelledby="how-connect-heading"
        className="ds-section ds-section-sage"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-14">
            <div className="ds-eyebrow mb-4">
              <span>Simple Onboarding Journey</span>
            </div>

            <h2
              id="how-connect-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Getting Started Is{' '}
              <span style={{ color: 'var(--ds-forest)' }}>Simple.</span>
            </h2>

            <p
              className="ds-body-lg mx-auto"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              Based on the actual assisted center workflow used in DharaSetu’s
              pilot operations—no self-service forms or login hurdles for farmers.
            </p>
          </div>

          {/* Connected Timeline (4 Columns Desktop / Vertical Stack Mobile) */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-[2px]"
              style={{ backgroundColor: 'var(--ds-border-strong)' }}
            />

            <ol className="grid grid-cols-1 lg:grid-cols-4 gap-6 list-none p-0 m-0 relative">
              {ONBOARDING_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <li key={step.number} className="flex flex-col">
                    <div className="flex items-center gap-3 mb-4 relative z-10">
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

                    <div
                      className="flex-1 rounded-2xl p-6"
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
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <h3
                        className="text-base font-extrabold mb-2"
                        style={{
                          color: 'var(--ds-charcoal)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        {step.title}
                      </h3>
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
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 06 — FARMER ACCESS & TRUST
         ==================================================================== */}
      <section
        id="farmer-trust"
        aria-labelledby="farmer-trust-heading"
        className="ds-section ds-section-forest"
        style={{
          borderBottom: '1px solid var(--ds-border-dark-surface)',
          backgroundImage:
            'radial-gradient(circle at 12% 22%, rgba(212, 160, 23, 0.08) 0%, transparent 42%), radial-gradient(circle at 86% 80%, rgba(107, 142, 104, 0.14) 0%, transparent 45%)',
        }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="ds-eyebrow-dark mb-4">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Access &amp; Accountability</span>
              </div>

              <h2
                id="farmer-trust-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-white)' }}
              >
                Designed Around Accessibility and{' '}
                <span style={{ color: 'var(--ds-gold-light)' }}>
                  Transparency.
                </span>
              </h2>

              <p
                className="ds-body mb-6"
                style={{ color: 'rgba(245, 243, 234, 0.85)' }}
              >
                Farmers deserve clarity around who handles their information,
                what is free, and what DharaSetu actually does—without fine print
                or exaggerated promises.
              </p>

              {/* Non-Negotiable Platform Boundaries */}
              <div
                className="rounded-2xl p-5 sm:p-6 space-y-3"
                style={{
                  backgroundColor: 'rgba(17, 42, 31, 0.8)',
                  border: '1px solid rgba(212, 160, 23, 0.35)',
                }}
              >
                <p
                  className="text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: 'var(--ds-gold-light)' }}
                >
                  Clear Operating Boundaries
                </p>
                <ul className="space-y-2 list-none p-0 text-xs sm:text-sm">
                  {[
                    'DharaSetu does not sell agricultural products.',
                    'DharaSetu does not directly lend money.',
                    'DharaSetu does not store farmers’ money.',
                    'External financial services, where applicable later, are facilitated strictly through relevant external institutions.',
                  ].map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-2"
                      style={{ color: 'rgba(245, 243, 234, 0.9)' }}
                    >
                      <ShieldCheck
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

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TRUST_HIGHLIGHTS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl p-5"
                  style={{
                    backgroundColor: 'rgba(245, 243, 234, 0.06)',
                    border: '1px solid rgba(245, 243, 234, 0.14)',
                  }}
                >
                  <h3
                    className="text-base font-extrabold mb-1.5"
                    style={{
                      color: 'var(--ds-white)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed"
                    style={{ color: 'rgba(245, 243, 234, 0.78)' }}
                  >
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 07 — FREQUENTLY ASKED QUESTIONS
         ==================================================================== */}
      <section
        id="faq"
        aria-labelledby="farmer-faq-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="ds-eyebrow mb-4">
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Common Questions</span>
              </div>

              <h2
                id="farmer-faq-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Answers in Plain Language.
              </h2>

              <p
                className="ds-body mb-6"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Clear answers about farmer access, platform ID boundaries,
                verification workflows, and how to reach our Bharatpur team.
              </p>

              <div className="ds-quote-panel">
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--ds-forest)' }}
                >
                  Still Have a Question?
                </p>
                <p
                  className="text-xs leading-relaxed mb-3"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Request a callback or speak with our local team in Bharatpur.
                </p>
                <FarmerConnectButton className="ds-btn ds-btn-primary ds-btn-sm">
                  <span>Send Farmer Question</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </FarmerConnectButton>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FarmerFaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 08 — FINAL FARMER CTA
         ==================================================================== */}
      <section
        id="farmer-final-cta"
        aria-labelledby="farmer-cta-heading"
        className="ds-section ds-section-white"
      >
        <div className="ds-container">
          <div
            className="rounded-3xl p-8 sm:p-12 lg:p-14 text-center relative overflow-hidden"
            style={{
              backgroundColor: 'var(--ds-forest)',
              color: 'var(--ds-ivory)',
              border: '1px solid rgba(212, 160, 23, 0.35)',
              boxShadow: 'var(--ds-shadow-lg)',
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(212, 160, 23, 0.14) 0%, transparent 45%)',
            }}
          >
            <div className="max-w-2xl mx-auto relative z-10">
              <div className="ds-eyebrow-dark mb-4">
                <span>Bharatpur, Rajasthan • Zameen Se Samriddhi Tak</span>
              </div>

              <h2
                id="farmer-cta-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-white)' }}
              >
                Take the First Step Towards Better Agricultural Access.
              </h2>

              <p
                className="ds-body-lg mb-7"
                style={{ color: 'rgba(245, 243, 234, 0.88)' }}
              >
                Connect with DharaSetu to explore farmer profiles, local
                assistance and relevant agricultural service opportunities.
              </p>

              <div className="ds-cta-group justify-center mb-6">
                <FarmerConnectButton
                  className="ds-btn ds-btn-gold ds-btn-lg"
                  category="Farmer Assistance Request"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </FarmerConnectButton>

                <FarmerConnectButton
                  className="ds-btn ds-btn-ghost-dark ds-btn-lg"
                  category="Farmer Assistance Request"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Contact DharaSetu</span>
                </FarmerConnectButton>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-xs">
                <a
                  href="tel:+918619152422"
                  className="inline-flex items-center gap-1.5 font-semibold no-underline transition-colors text-[rgba(245,243,234,0.88)] hover:text-[#D4A017]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Direct Helpline: +91 8619152422</span>
                </a>
                <span className="hidden sm:inline opacity-35" aria-hidden="true">
                  •
                </span>
                <Link
                  href="/center/login"
                  rel="nofollow"
                  className="font-semibold no-underline transition-colors text-[rgba(245,243,234,0.82)] hover:text-[#D4A017]"
                >
                  Authorized Center Operator Login →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FarmerServicesChrome>
  );
}

