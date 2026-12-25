'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Handshake,
  Layers,
  Store,
  UserCheck,
} from 'lucide-react';
import { usePublicInquiry } from '@/components/public/PublicPageChrome';
import ScrollReveal from './ScrollReveal';
import heroFarmerPhoto from '../../../public/images/hero-rajasthan-farmer.jpg';
import centerDeskPhoto from '../../../public/images/center-assisted-desk.jpg';
import fpoMeetingPhoto from '../../../public/images/fpo-collaboration.jpg';

interface EcosystemSectionProps {
  onOpenPartnerModal?: () => void;
}

export default function EcosystemSection({
  onOpenPartnerModal,
}: EcosystemSectionProps) {
  const inquiryCtx = usePublicInquiry();

  const handleOpenPartner = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onOpenPartnerModal) {
      e.preventDefault();
      onOpenPartnerModal();
    } else if (inquiryCtx) {
      e.preventDefault();
      inquiryCtx.openInquiryModal('FPO / Farmer Cooperative');
    }
  };

  return (
    <section
      id="stakeholders"
      aria-labelledby="ecosystem-heading"
      className="ds-section ds-section-ivory"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          {/* Section Header */}
          <div className="max-w-3xl mb-12 lg:mb-14">
            <div className="ds-eyebrow mb-4">
              <span>DharaSetu Ecosystem</span>
            </div>

            <h2
              id="ecosystem-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-charcoal)' }}
            >
              Built for Everyone in the{' '}
              <span style={{ color: 'var(--ds-forest)' }}>
                Agricultural Ecosystem.
              </span>
            </h2>

            <p
              className="ds-body-lg"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              DharaSetu aims to bring farmers, local access networks and
              agricultural institutions closer through a connected service
              ecosystem.
            </p>
          </div>

          <div className="space-y-8">
            {/* ==============================================================
                AUDIENCE 01 — FARMERS (Warm Editorial Feature Split)
               ============================================================== */}
            <article className="ds-card-audience overflow-hidden !p-0">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="ds-icon-box" aria-hidden="true">
                        <UserCheck className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--ds-forest)' }}
                      >
                        For Farmers
                      </span>
                    </div>

                    <h3
                      className="ds-h2 mb-3"
                      style={{ color: 'var(--ds-charcoal)' }}
                    >
                      More Accessible Agricultural Services.
                    </h3>

                    <p
                      className="ds-body mb-6"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      Connect with the DharaSetu network to create a structured
                      farmer profile and explore relevant agricultural
                      assistance and services.
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 list-none p-0">
                      {[
                        'Structured farmer profile access (free for farmers)',
                        'Assisted onboarding without complex portals',
                        'Relevant agricultural & seasonal information',
                        'Personal support at participating local centers',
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
                  </div>

                  <div>
                    <Link
                      href="/farmer-services"
                      className="ds-btn ds-btn-primary"
                    >
                      <span>Explore Farmer Services</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[var(--ds-ivory-deep)]">
                  <Image
                    src={heroFarmerPhoto}
                    alt="Indian farmer inspecting mustard blossoms in morning sunlight in Rajasthan"
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className="ds-media-img object-cover object-[50%_20%]"
                  />
                </div>
              </div>
            </article>

            {/* ==============================================================
                AUDIENCE 02 — CENTER OPERATORS (Photo Left, Details Right)
               ============================================================== */}
            <article
              id="center-network"
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: 'var(--ds-white)',
                border: '1px solid var(--ds-border)',
                boxShadow: 'var(--ds-shadow-sm)',
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full order-2 lg:order-1 bg-[var(--ds-ivory-deep)]">
                  <Image
                    src={centerDeskPhoto}
                    alt="Village center operator assisting a senior farmer with digital profile intake at a local rural center"
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className="ds-media-img object-cover object-center"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 order-1 lg:order-2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <span
                        className="ds-icon-box ds-icon-box-gold"
                        aria-hidden="true"
                      >
                        <Store className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--ds-gold-ink)' }}
                      >
                        For Center Operators (CSC / VLE)
                      </span>
                    </div>

                    <h3
                      className="ds-h2 mb-3"
                      style={{ color: 'var(--ds-charcoal)' }}
                    >
                      Become a Part of the Rural Access Network.
                    </h3>

                    <p
                      className="ds-body mb-6"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      Connect local communities with digital agricultural
                      services through a participating DharaSetu center.
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 list-none p-0">
                      {[
                        'Local farmer assistance and receipt issuance',
                        'Guided 6-step farmer onboarding workflows',
                        'Profile review & verification support',
                        'Participation in the DharaSetu center network',
                        'Applicable commercial terms shared transparently during onboarding',
                      ].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm"
                          style={{ color: 'var(--ds-charcoal)' }}
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 mt-0.5"
                            style={{ color: 'var(--ds-gold-ink)' }}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="ds-cta-group">
                    <Link
                      href="/become-a-center"
                      className="ds-btn ds-btn-gold"
                    >
                      <span>Become a DharaSetu Center</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      href="/center/login"
                      rel="nofollow"
                      className="ds-btn ds-btn-secondary"
                    >
                      <span>Existing Center Login</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* ==============================================================
                AUDIENCE 03 & 04 — FPOs + INSTITUTIONS (Asymmetric Pair)
               ============================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* AUDIENCE 03 — FPOs AND COOPERATIVES */}
              <article
                className="lg:col-span-6 rounded-2xl overflow-hidden flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--ds-sage-soft)',
                  border: '1px solid var(--ds-sage-light)',
                }}
              >
                <div className="relative aspect-[16/9] w-full bg-[var(--ds-ivory-deep)]">
                  <Image
                    src={fpoMeetingPhoto}
                    alt="Smallholder farmers and an FPO coordinator reviewing grain and mustard samples together in rural Rajasthan"
                    fill
                    placeholder="blur"
                    sizes="(max-width: 1023px) 100vw, 46vw"
                    className="ds-media-img object-cover object-center"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-3">
                      <span
                        className="ds-icon-box ds-icon-box-sage !bg-white"
                        aria-hidden="true"
                      >
                        <Handshake className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--ds-sage-dark)' }}
                      >
                        For FPOs &amp; Cooperatives
                      </span>
                    </div>

                    <h3
                      className="ds-h3 mb-2.5"
                      style={{ color: 'var(--ds-charcoal)' }}
                    >
                      Strengthen Farmer-Level Coordination.
                    </h3>

                    <p
                      className="ds-body-sm leading-relaxed mb-5"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      Explore collaboration opportunities around structured
                      farmer information, village-level demand aggregation and
                      agricultural service access.
                    </p>

                    <ul className="space-y-2 mb-6 list-none p-0">
                      {[
                        'Farmer network collaboration & member organization',
                        'Seasonal input demand coordination',
                        'Structured village-level agricultural records',
                        'Institutional and cluster collaboration',
                      ].map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-sm"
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

                  <div>
                    <Link
                      href="/partnerships"
                      className="ds-btn ds-btn-primary"
                    >
                      <span>Explore FPO Partnerships</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* AUDIENCE 04 — INSTITUTIONS AND ECOSYSTEM PARTNERS */}
              <article
                className="lg:col-span-6 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--ds-forest)',
                  color: 'var(--ds-ivory)',
                  border: '1px solid rgba(212, 160, 23, 0.32)',
                }}
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'rgba(46, 134, 171, 0.22)',
                        color: '#A9D4E6',
                      }}
                      aria-hidden="true"
                    >
                      <Building2 className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--ds-gold-light)' }}
                    >
                      For Institutions &amp; Ecosystem Partners
                    </span>
                  </div>

                  <h3
                    className="ds-h3 mb-3"
                    style={{ color: 'var(--ds-white)' }}
                  >
                    Build Better Agricultural Connections.
                  </h3>

                  <p
                    className="ds-body-sm leading-relaxed mb-6"
                    style={{ color: 'rgba(245, 243, 234, 0.85)' }}
                  >
                    Explore opportunities to collaborate with DharaSetu on
                    accessible rural technology and agricultural service
                    delivery.
                  </p>

                  {/* Sophisticated Institutional Connection Visual */}
                  <div
                    className="rounded-xl p-4 sm:p-5 mb-6"
                    style={{
                      backgroundColor: 'rgba(17, 42, 31, 0.72)',
                      border: '1px solid rgba(245, 243, 234, 0.14)',
                    }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Layers
                        className="h-4 w-4"
                        style={{ color: 'var(--ds-gold-light)' }}
                        aria-hidden="true"
                      />
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: 'var(--ds-gold-light)' }}
                      >
                        Facilitation &amp; Collaboration Scope
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        'Institutional engagement & pilots',
                        'External service facilitation',
                        'Rural technology partnerships',
                        'Last-mile access initiatives',
                      ].map((item) => (
                        <div
                          key={item}
                          className="rounded-lg px-3 py-2 text-xs font-medium"
                          style={{
                            backgroundColor: 'rgba(245, 243, 234, 0.07)',
                            border: '1px solid rgba(245, 243, 234, 0.12)',
                            color: 'var(--ds-ivory)',
                          }}
                        >
                          {item}
                        </div>
                      ))}
                    </div>

                    <p
                      className="text-[11px] leading-relaxed mt-3 pt-3 border-t border-[rgba(245,243,234,0.12)]"
                      style={{ color: 'rgba(245, 243, 234, 0.7)' }}
                    >
                      DharaSetu acts as an independent rural access layer.
                      Financial, credit, or insurance offerings, where
                      applicable, are facilitated through external partner
                      institutions.
                    </p>
                  </div>
                </div>

                <div className="ds-cta-group">
                  <Link
                    href="/partnerships#institutional-facilitation"
                    onClick={handleOpenPartner}
                    className="ds-btn ds-btn-gold"
                  >
                    <span>Partner With DharaSetu</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/platform"
                    className="ds-btn ds-btn-ghost-dark"
                  >
                    <span>View Architecture</span>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

