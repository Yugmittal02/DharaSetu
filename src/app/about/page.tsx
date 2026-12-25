import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  MapPin,
  Phone,
  ShieldCheck,
  Sprout,
  Store,
  Target,
  User,
} from 'lucide-react';
import {
  InquiryModalButton,
  PublicPageChrome,
} from '@/components/public/PublicPageChrome';
import JsonLd from '@/components/seo/JsonLd';
import {
  buildBreadcrumbSchema,
  createPageMetadata,
  ORG_ID,
  SITE_URL,
} from '@/lib/seo';
import bharatpurLandscape from '../../../public/images/bharatpur-landscape.jpg';
import problemFarmPhoto from '../../../public/images/problem-rural-farm.jpg';

export const metadata: Metadata = createPageMetadata({
  title: 'About DharaSetu | Founded in Bharatpur, Rajasthan',
  description:
    'Learn about DharaSetu’s mission, Bharatpur origin, founder Yug Mittal, and five operating commitments for free, honest rural agricultural access in Rajasthan.',
  path: '/about',
  absoluteTitle: true,
  ogDescription:
    'One village at a time, starting from Bharatpur, Rajasthan. Zameen Se Samriddhi Tak.',
});

const FIVE_COMMITMENTS = [
  {
    number: '01',
    title: 'Free for Farmers',
    detail:
      'Farmers are never charged for profile onboarding or asking for basic local center assistance.',
  },
  {
    number: '02',
    title: 'No Agricultural Product Sales',
    detail:
      'DharaSetu is an access and coordination platform—not an e-commerce store selling seeds, fertilizers, or hardware.',
  },
  {
    number: '03',
    title: 'No Direct Lending',
    detail:
      'We do not act as a bank or lender, and we never issue credit approvals or promise loan guarantees.',
  },
  {
    number: '04',
    title: 'No Holding Farmer Funds',
    detail:
      'DharaSetu does not act as a wallet or custodian holding farmers’ money or deposits.',
  },
  {
    number: '05',
    title: 'Honest Capability Reporting',
    detail:
      'Live features, in-development tools, and planned partnerships are always labeled transparently—and Kisan IDs are never presented as government IDs.',
  },
];

export default function AboutPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
      {
        '@type': 'AboutPage',
        '@id': `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: 'About DharaSetu | Founded in Bharatpur, Rajasthan',
        description:
          'Mission, vision, Bharatpur origin story, founder perspective, and five non-negotiable operating commitments of DharaSetu.',
        about: { '@id': ORG_ID },
        mainEntity: { '@id': ORG_ID },
        inLanguage: 'en-IN',
      },
    ],
  };

  return (
    <PublicPageChrome defaultModalCategory="Institutional / Ecosystem Inquiry">
      <JsonLd data={structuredData} />
      {/* ====================================================================
          SECTION 01 — ABOUT HERO
         ==================================================================== */}
      <section
        id="about-hero"
        aria-labelledby="about-hero-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ABOUT DHARASETU</span>
              </div>

              <h1
                id="about-hero-heading"
                className="ds-display mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                One Village at a Time,{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Starting From Bharatpur.
                </span>
              </h1>

              <p
                className="ds-body-lg max-w-2xl mb-4"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                DharaSetu is building the Rural Access Layer for Digital
                Agriculture—connecting farmers, local service centers, FPOs,
                and agricultural institutions through human-centered assistance
                and responsible technology.
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-7">
                <span
                  className="text-base font-extrabold"
                  style={{
                    color: 'var(--ds-gold-ink)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  Zameen Se Samriddhi Tak.
                </span>
                <span aria-hidden="true" className="opacity-30">
                  •
                </span>
                <span
                  className="ds-hindi text-sm font-bold"
                  style={{ color: 'var(--ds-forest)' }}
                >
                  ज़मीन से समृद्धि तक
                </span>
              </div>

              <div className="ds-cta-group">
                <Link
                  href="/partnerships"
                  className="ds-btn ds-btn-primary ds-btn-lg"
                >
                  <span>Explore Partnerships</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <InquiryModalButton
                  className="ds-btn ds-btn-secondary ds-btn-lg"
                  category="Institutional / Ecosystem Inquiry"
                >
                  <span>Connect With Our Team</span>
                </InquiryModalButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={bharatpurLandscape}
                  alt="Cultivated mustard and wheat fields at sunrise in Bharatpur, Rajasthan"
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
                  <div className="flex items-center gap-2">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <span
                      className="text-xs font-bold"
                      style={{ color: 'var(--ds-charcoal)' }}
                    >
                      Bharatpur, Rajasthan, India
                    </span>
                  </div>
                  <span className="ds-badge ds-status-verified">
                    Active Pilot Origin
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 02 — MISSION & VISION
         ==================================================================== */}
      <section
        id="mission-vision"
        aria-labelledby="mission-heading"
        className="ds-section ds-section-white"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mb-10">
            <div className="ds-eyebrow mb-4">
              <span>Purpose &amp; Direction</span>
            </div>
            <h2
              id="mission-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Bridging Infrastructure and{' '}
              <span style={{ color: 'var(--ds-forest)' }}>
                Everyday Village Reality.
              </span>
            </h2>
            <p
              className="ds-body-lg"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              Agricultural portals and ecosystem services fail to help
              smallholders when digital complexity stands in the way. DharaSetu
              exists to build practical human-and-digital bridges at the last
              mile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article
              className="rounded-2xl p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--ds-ivory)',
                border: '1px solid var(--ds-border)',
                borderLeft: '4px solid var(--ds-forest)',
              }}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span className="ds-icon-box" aria-hidden="true">
                  <Target className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span
                  className="text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: 'var(--ds-forest)' }}
                >
                  Our Mission
                </span>
              </div>
              <p
                className="text-lg font-bold leading-relaxed mb-3"
                style={{
                  color: 'var(--ds-charcoal)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                To make relevant agricultural information and services more
                accessible to farmers through trusted local networks and
                responsible technology.
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Practical assisted onboarding, consent-recorded profiles, and
                transparent follow-up in farmers’ own communities.
              </p>
            </article>

            <article
              className="rounded-2xl p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--ds-ivory)',
                border: '1px solid var(--ds-border)',
                borderLeft: '4px solid var(--ds-gold)',
              }}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span className="ds-icon-box ds-icon-box-gold" aria-hidden="true">
                  <Eye className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span
                  className="text-xs font-extrabold uppercase tracking-wider"
                  style={{ color: 'var(--ds-gold-ink)' }}
                >
                  Our Vision
                </span>
              </div>
              <p
                className="text-lg font-bold leading-relaxed mb-3"
                style={{
                  color: 'var(--ds-charcoal)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                To build a connected rural agricultural ecosystem where every
                farmer can access meaningful opportunities with greater clarity
                and convenience.
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Uniting village access desks, FPOs, and external institutional
                partners on a foundation of trust.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 03 — WHY BHARATPUR, RAJASTHAN
         ==================================================================== */}
      <section
        id="why-bharatpur"
        aria-labelledby="bharatpur-origin-heading"
        className="ds-section ds-section-sage"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={problemFarmPhoto}
                  alt="Rural farming fields in Bharatpur district illustrating smallholder cultivation in Eastern Rajasthan"
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="ds-media-img object-cover object-center"
                />
              </figure>
            </div>

            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Origin Story</span>
              </div>
              <h2
                id="bharatpur-origin-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Why We Started in{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Bharatpur, Rajasthan.
                </span>
              </h2>
              <p
                className="ds-body-lg mb-4"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Agricultural technology should be tested against real village
                schedules, seasonal harvests, and intermittent connectivity—not
                built solely in distant metros.
              </p>
              <p
                className="ds-body mb-6"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Starting from Bharatpur gives DharaSetu direct proximity to
                mustard and wheat farming communities, local CSC/VLE desks, and
                regional FPOs—helping us refine assisted onboarding workflows
                before expanding progressively across Eastern Rajasthan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {[
                  {
                    stage: 'Pilot Origin',
                    area: 'Bharatpur District',
                    icon: MapPin,
                  },
                  {
                    stage: 'Next Phase',
                    area: 'Eastern Rajasthan',
                    icon: Compass,
                  },
                  {
                    stage: 'Long-Term',
                    area: 'Broader Rural India',
                    icon: Sprout,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.stage} className="ds-card-feature p-4">
                      <Icon
                        className="h-4 w-4 mb-2"
                        style={{ color: 'var(--ds-forest)' }}
                        aria-hidden="true"
                      />
                      <p
                        className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: 'var(--ds-gold-ink)' }}
                      >
                        {item.stage}
                      </p>
                      <p
                        className="text-sm font-extrabold"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        {item.area}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 04 — FOUNDER NOTE
         ==================================================================== */}
      <section
        id="about-founder"
        aria-labelledby="about-founder-heading"
        className="ds-section ds-section-ivory"
        style={{ borderBottom: '1px solid var(--ds-border)' }}
      >
        <div className="ds-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div
                className="rounded-2xl p-6 sm:p-8"
                style={{
                  backgroundColor: 'var(--ds-forest)',
                  color: 'var(--ds-ivory)',
                  border: '1px solid rgba(212, 160, 23, 0.35)',
                  boxShadow: 'var(--ds-shadow-lg)',
                }}
              >
                <div
                  className="aspect-[4/3] rounded-xl mb-5 flex flex-col items-center justify-center p-6 text-center"
                  style={{
                    backgroundColor: 'rgba(17, 42, 31, 0.72)',
                    border: '1px dashed rgba(212, 160, 23, 0.45)',
                  }}
                >
                  {/* Replace this monogram block with an authentic verified portrait of Yug Mittal when provided */}
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-extrabold mb-3 shadow-md"
                    style={{
                      backgroundColor: 'var(--ds-gold)',
                      color: 'var(--ds-forest-deep)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                    aria-hidden="true"
                  >
                    YM
                  </div>
                  <p
                    className="text-base font-extrabold"
                    style={{ color: 'var(--ds-white)' }}
                  >
                    Yug Mittal
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: 'rgba(245, 243, 234, 0.75)' }}
                  >
                    Founder, DharaSetu • Bharatpur, Rajasthan
                  </p>
                </div>

                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'rgba(245, 243, 234, 0.8)' }}
                >
                  Focused on practical last-mile usability, assisted center
                  workflows, and farmer-first institutional trust.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Founder Perspective</span>
              </div>

              <h2
                id="about-founder-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Building Technology With a{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Ground-Level Perspective.
                </span>
              </h2>

              <div className="ds-quote-panel mb-6 space-y-3">
                <p
                  className="text-base sm:text-lg font-bold leading-relaxed"
                  style={{
                    color: 'var(--ds-charcoal)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  DharaSetu began with a simple observation: agricultural tools
                  create real value only when farmers at the last mile can
                  understand, trust, and actually reach them.
                </p>
                <p
                  className="ds-body"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Founded by Yug Mittal in Bharatpur, Rajasthan, our effort
                  centers on empowering local village desks and farmer collectives
                  with dependable software rather than leaving farmers to struggle
                  with complex self-service barriers.
                </p>
              </div>

              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--ds-charcoal-subtle)' }}
              >
                Note: We share only verified identity and platform facts; no
                fabricated rankings, unverified recognitions, or synthetic
                endorsements appear anywhere on DharaSetu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 05 — OUR 5 COMMITMENTS
         ==================================================================== */}
      <section
        id="commitments"
        aria-labelledby="commitments-heading"
        className="ds-section ds-section-forest"
        style={{ borderBottom: '1px solid var(--ds-border-dark-surface)' }}
      >
        <div className="ds-container">
          <div className="max-w-3xl mb-10">
            <div className="ds-eyebrow-dark mb-4">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Non-Negotiable Principles</span>
            </div>
            <h2
              id="commitments-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-white)' }}
            >
              Our Five Operating{' '}
              <span style={{ color: 'var(--ds-gold-light)' }}>
                Commitments.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FIVE_COMMITMENTS.map((c) => (
              <article
                key={c.number}
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: 'rgba(17, 42, 31, 0.78)',
                  border: '1px solid rgba(245, 243, 234, 0.16)',
                }}
              >
                <span
                  className="text-xs font-extrabold uppercase tracking-widest block mb-2"
                  style={{ color: 'var(--ds-gold-light)' }}
                >
                  Commitment {c.number}
                </span>
                <h3
                  className="text-base sm:text-lg font-extrabold mb-2"
                  style={{
                    color: 'var(--ds-white)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  {c.title}
                </h3>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: 'rgba(245, 243, 234, 0.8)' }}
                >
                  {c.detail}
                </p>
              </article>
            ))}

            {/* Explore Directory Card inside 6-slot balanced 3x2 grid */}
            <article
              className="rounded-2xl p-6 flex flex-col justify-between"
              style={{
                backgroundColor: 'rgba(212, 160, 23, 0.14)',
                border: '1px solid rgba(212, 160, 23, 0.42)',
              }}
            >
              <div>
                <span
                  className="text-xs font-extrabold uppercase tracking-widest block mb-2"
                  style={{ color: 'var(--ds-gold-light)' }}
                >
                  Explore Public Pathways
                </span>
                <h3
                  className="text-base sm:text-lg font-extrabold mb-3"
                  style={{
                    color: 'var(--ds-white)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  Go Deeper Across DharaSetu
                </h3>
              </div>

              <div className="flex flex-col gap-2 text-xs font-bold">
                <Link
                  href="/farmer-services"
                  className="no-underline text-[#F5F3EA] hover:text-[#D4A017]"
                >
                  → Farmer Services
                </Link>
                <Link
                  href="/become-a-center"
                  className="no-underline text-[#F5F3EA] hover:text-[#D4A017]"
                >
                  → Become a Center
                </Link>
                <Link
                  href="/partnerships"
                  className="no-underline text-[#F5F3EA] hover:text-[#D4A017]"
                >
                  → FPO &amp; Partnerships
                </Link>
                <Link
                  href="/platform"
                  className="no-underline text-[#F5F3EA] hover:text-[#D4A017]"
                >
                  → Platform &amp; Governance
                </Link>
                <Link
                  href="/team"
                  className="no-underline text-[#F5F3EA] hover:text-[#D4A017]"
                >
                  → Leadership &amp; Core Team
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 06 — FINAL ABOUT CTA
         ==================================================================== */}
      <section
        id="about-cta"
        aria-labelledby="about-cta-heading"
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
                id="about-cta-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-white)' }}
              >
                Let&apos;s Connect Across Bharatpur &amp; Beyond.
              </h2>
              <p
                className="ds-body-lg mb-7"
                style={{ color: 'rgba(245, 243, 234, 0.88)' }}
              >
                Reach out to learn more about DharaSetu’s assisted village
                network, center onboarding, or ecosystem pilots.
              </p>

              <div className="ds-cta-group justify-center mb-5">
                <InquiryModalButton
                  className="ds-btn ds-btn-gold ds-btn-lg"
                  category="Institutional / Ecosystem Inquiry"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </InquiryModalButton>

                <Link
                  href="/farmer-services"
                  className="ds-btn ds-btn-ghost-dark ds-btn-lg"
                >
                  <span>Explore Farmer Services</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                <Link
                  href="/become-a-center"
                  className="inline-flex items-center gap-1.5 font-semibold no-underline text-[rgba(245,243,234,0.85)] hover:text-[#D4A017]"
                >
                  <Store className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Become a Center</span>
                </Link>
                <span className="opacity-35" aria-hidden="true">
                  •
                </span>
                <Link
                  href="/partnerships"
                  className="inline-flex items-center gap-1.5 font-semibold no-underline text-[rgba(245,243,234,0.85)] hover:text-[#D4A017]"
                >
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Partnerships</span>
                </Link>
                <span className="opacity-35" aria-hidden="true">
                  •
                </span>
                <a
                  href="tel:+918619152422"
                  className="inline-flex items-center gap-1.5 font-semibold no-underline text-[rgba(245,243,234,0.85)] hover:text-[#D4A017]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>+91 8619152422</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicPageChrome>
  );
}
