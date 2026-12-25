'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  LogIn,
  Sprout,
  Store,
  UserCheck,
} from 'lucide-react';
import { usePublicInquiry } from '@/components/public/PublicPageChrome';
import ScrollReveal from './ScrollReveal';
import type { PartnerModalCategory } from './PartnerModal';

interface FinalCTASectionProps {
  onOpenPartnerModal?: (category?: PartnerModalCategory) => void;
}

export default function FinalCTASection({
  onOpenPartnerModal,
}: FinalCTASectionProps) {
  const inquiryCtx = usePublicInquiry();

  const triggerModal = (category: PartnerModalCategory) => {
    if (onOpenPartnerModal) {
      onOpenPartnerModal(category);
    } else {
      inquiryCtx?.openInquiryModal(category);
    }
  };
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="ds-section ds-section-forest relative overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 18% 22%, rgba(212, 160, 23, 0.12) 0%, transparent 44%), radial-gradient(circle at 84% 78%, rgba(107, 142, 104, 0.15) 0%, transparent 48%)',
      }}
    >
      {/* Restrained geometric texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F5F3EA 1px, transparent 1px), linear-gradient(to bottom, #F5F3EA 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="ds-container relative z-10">
        <ScrollReveal>
          {/* Centered Editorial Header */}
          <div className="max-w-3xl mx-auto text-center mb-10 lg:mb-12">
            <div className="ds-eyebrow-dark mb-5">
              <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Take the Next Step</span>
            </div>

            <h2
              id="final-cta-heading"
              className="ds-h1 mb-4"
              style={{ color: 'var(--ds-white)' }}
            >
              Let&apos;s Make Agricultural Opportunities{' '}
              <span style={{ color: 'var(--ds-gold-light)' }}>
                More Accessible.
              </span>
            </h2>

            <p
              className="ds-body-lg max-w-2xl mx-auto"
              style={{ color: 'rgba(245, 243, 234, 0.86)' }}
            >
              Join us in building a more connected, accessible and trusted
              agricultural ecosystem.
            </p>
          </div>

          {/* Three Primary Audience Pathways */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-8">
            {/* A. Farmers */}
            <article
              className="rounded-2xl p-6 flex flex-col justify-between transition-colors"
              style={{
                backgroundColor: 'rgba(17, 42, 31, 0.72)',
                border: '1px solid rgba(245, 243, 234, 0.16)',
              }}
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'rgba(107, 142, 104, 0.24)',
                      color: '#D5E5D4',
                    }}
                    aria-hidden="true"
                  >
                    <UserCheck className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider"
                    style={{ color: 'var(--ds-gold-light)' }}
                  >
                    For Farmers
                  </span>
                </div>

                <h3
                  className="text-lg font-extrabold mb-2"
                  style={{
                    color: 'var(--ds-white)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  Free Local Center Assistance
                </h3>

                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: 'rgba(245, 243, 234, 0.78)' }}
                >
                  Understand how structured Kisan profiles, crop requirement
                  intake, and local village center support work today.
                </p>
              </div>

              <Link
                href="/farmer-services"
                className="ds-btn ds-btn-ghost-dark w-full justify-between"
              >
                <span>Explore Farmer Services</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </article>

            {/* B. Center Operators */}
            <article
              className="rounded-2xl p-6 flex flex-col justify-between"
              style={{
                backgroundColor: 'rgba(17, 42, 31, 0.88)',
                border: '1px solid rgba(212, 160, 23, 0.45)',
                boxShadow: 'var(--ds-shadow-md)',
              }}
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'rgba(212, 160, 23, 0.2)',
                      color: 'var(--ds-gold-light)',
                    }}
                    aria-hidden="true"
                  >
                    <Store className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider"
                    style={{ color: 'var(--ds-gold-light)' }}
                  >
                    For Center Operators
                  </span>
                </div>

                <h3
                  className="text-lg font-extrabold mb-2"
                  style={{
                    color: 'var(--ds-white)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  Operate a Village Access Desk
                </h3>

                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: 'rgba(245, 243, 234, 0.82)' }}
                >
                  Connect with our Bharatpur onboarding team to inquire about
                  setting up an assisted CSC / VLE access center.
                </p>
              </div>

              <button
                type="button"
                onClick={() => triggerModal('CSC / VLE Center Operator')}
                className="ds-btn ds-btn-gold w-full justify-between"
              >
                <span>Become a DharaSetu Center</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>

            {/* C. FPOs & Institutions */}
            <article
              className="rounded-2xl p-6 flex flex-col justify-between transition-colors"
              style={{
                backgroundColor: 'rgba(17, 42, 31, 0.72)',
                border: '1px solid rgba(245, 243, 234, 0.16)',
              }}
            >
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'rgba(46, 134, 171, 0.24)',
                      color: '#A9D4E6',
                    }}
                    aria-hidden="true"
                  >
                    <Building2 className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider"
                    style={{ color: 'var(--ds-gold-light)' }}
                  >
                    FPOs &amp; Institutions
                  </span>
                </div>

                <h3
                  className="text-lg font-extrabold mb-2"
                  style={{
                    color: 'var(--ds-white)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  Pilot &amp; Ecosystem Partnerships
                </h3>

                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: 'rgba(245, 243, 234, 0.78)' }}
                >
                  Collaborate on FPO demand aggregation, rural technology pilots,
                  and consent-conscious farmer access initiatives.
                </p>
              </div>

              <button
                type="button"
                onClick={() => triggerModal('FPO / Farmer Cooperative')}
                className="ds-btn ds-btn-ghost-dark w-full justify-between"
              >
                <span>Partner With DharaSetu</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          </div>

          {/* Quiet Existing Center Utility + Hindi Reassurance */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs sm:text-sm pt-2">
            <Link
              href="/center/login"
              rel="nofollow"
              className="inline-flex items-center gap-1.5 font-semibold no-underline transition-colors text-[rgba(245,243,234,0.85)] hover:text-[#D4A017]"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Existing Center Operator Login</span>
            </Link>
            <span
              className="hidden sm:inline opacity-30"
              style={{ color: 'var(--ds-ivory)' }}
              aria-hidden="true"
            >
              •
            </span>
            <p
              className="ds-hindi text-center"
              style={{ color: 'rgba(245, 243, 234, 0.76)' }}
            >
              किसानों के लिए पंजीकरण एवं सहायता निःशुल्क है
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
