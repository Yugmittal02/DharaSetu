'use client';

import Link from 'next/link';
import { Lock, MapPin, ShieldCheck } from 'lucide-react';
import type { PartnerModalCategory } from './PartnerModal';

interface FooterProps {
  onOpenPartnerModal?: (category?: PartnerModalCategory) => void;
}

const FOOTER_LINK_CLASS =
  'inline-flex min-h-[28px] items-center text-[13px] no-underline transition-colors text-[rgba(245,243,234,0.74)] hover:text-[#D4A017]';

export default function Footer({ onOpenPartnerModal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: 'var(--ds-forest-deep)',
        color: 'rgba(245, 243, 234, 0.8)',
        borderTop: '1px solid rgba(212, 160, 23, 0.28)',
      }}
    >
      <div className="ds-container py-12 lg:py-16">
        {/* 5-Column Responsive Footer Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 mb-10">
          {/* COLUMN 01 — BRAND IDENTITY */}
          <div className="md:col-span-2 lg:col-span-4 space-y-4 pr-0 lg:pr-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 no-underline group"
              aria-label="DharaSetu Home"
            >
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold shadow-sm"
                style={{
                  backgroundColor: 'var(--ds-forest)',
                  color: 'var(--ds-gold)',
                  border: '1px solid rgba(212, 160, 23, 0.35)',
                  fontFamily: 'var(--ds-font-hindi)',
                }}
              >
                ध
              </div>
              <div className="flex flex-col leading-tight">
                <span
                  className="text-lg font-extrabold tracking-tight transition-colors group-hover:text-[#D4A017]"
                  style={{
                    color: 'var(--ds-white)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  DharaSetu
                </span>
                <span
                  className="text-[11px] font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--ds-gold-light)' }}
                >
                  Zameen Se Samriddhi Tak
                </span>
              </div>
            </Link>

            <p
              className="text-sm leading-relaxed max-w-sm"
              style={{ color: 'rgba(245, 243, 234, 0.8)' }}
            >
              Connecting farmers, local networks and agricultural opportunities
              through accessible technology and trusted collaboration.
            </p>

            <div className="flex items-center gap-2 text-xs">
              <MapPin
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: 'var(--ds-gold-light)' }}
                aria-hidden="true"
              />
              <span style={{ color: 'rgba(245, 243, 234, 0.78)' }}>
                Bharatpur, Rajasthan, India
              </span>
            </div>
          </div>

          {/* COLUMN 02 — PLATFORM */}
          <div className="lg:col-span-2">
            <h3
              className="text-xs font-extrabold uppercase tracking-wider mb-3.5"
              style={{
                color: 'var(--ds-white)',
                fontFamily: 'var(--ds-font-display)',
              }}
            >
              Platform
            </h3>
            <ul className="list-none p-0 m-0 space-y-2.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'Our Solution', href: '/#solution' },
                { label: 'Farmer Services', href: '/farmer-services' },
                { label: 'Platform / Technology', href: '/platform' },
                { label: 'How It Works', href: '/#journey' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 03 — FOR PARTNERS */}
          <div className="lg:col-span-2">
            <h3
              className="text-xs font-extrabold uppercase tracking-wider mb-3.5"
              style={{
                color: 'var(--ds-white)',
                fontFamily: 'var(--ds-font-display)',
              }}
            >
              For Partners
            </h3>
            <ul className="list-none p-0 m-0 space-y-2.5">
              <li>
                <Link href="/become-a-center" className={FOOTER_LINK_CLASS}>
                  Become a Center
                </Link>
              </li>
              <li>
                <Link
                  href="/partnerships#fpo-collaboration"
                  className={FOOTER_LINK_CLASS}
                >
                  FPO Partnerships
                </Link>
              </li>
              <li>
                <Link
                  href="/partnerships#institutional-facilitation"
                  className={FOOTER_LINK_CLASS}
                >
                  Institutional Partnerships
                </Link>
              </li>
              <li>
                {onOpenPartnerModal ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPartnerModal('FPO / Farmer Cooperative')
                    }
                    className={`${FOOTER_LINK_CLASS} bg-transparent border-0 p-0 cursor-pointer text-left`}
                  >
                    Partner With Us
                  </button>
                ) : (
                  <Link href="/partnerships" className={FOOTER_LINK_CLASS}>
                    Partner With Us
                  </Link>
                )}
              </li>
              <li>
                <Link
                  href="/center/login"
                  rel="nofollow"
                  className={FOOTER_LINK_CLASS}
                >
                  Center Login
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 04 — COMPANY */}
          <div className="lg:col-span-2">
            <h3
              className="text-xs font-extrabold uppercase tracking-wider mb-3.5"
              style={{
                color: 'var(--ds-white)',
                fontFamily: 'var(--ds-font-display)',
              }}
            >
              Company
            </h3>
            <ul className="list-none p-0 m-0 space-y-2.5">
              <li>
                <Link href="/about" className={FOOTER_LINK_CLASS}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className={FOOTER_LINK_CLASS}>
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/about#about-founder" className={FOOTER_LINK_CLASS}>
                  Founder
                </Link>
              </li>
              <li>
                {onOpenPartnerModal ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPartnerModal('Institutional / Ecosystem Inquiry')
                    }
                    className={`${FOOTER_LINK_CLASS} bg-transparent border-0 p-0 cursor-pointer text-left`}
                  >
                    Contact Us
                  </button>
                ) : (
                  <Link href="/#final-cta" className={FOOTER_LINK_CLASS}>
                    Contact Us
                  </Link>
                )}
              </li>
              <li>
                <Link
                  href="/admin/login"
                  rel="nofollow"
                  className="inline-flex min-h-[28px] items-center text-xs no-underline transition-colors text-[rgba(245,243,234,0.56)] hover:text-[#D4A017]"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 05 — LEGAL */}
          <div className="lg:col-span-2">
            <h3
              className="text-xs font-extrabold uppercase tracking-wider mb-3.5"
              style={{
                color: 'var(--ds-white)',
                fontFamily: 'var(--ds-font-display)',
              }}
            >
              Legal &amp; Trust
            </h3>
            <ul className="list-none p-0 m-0 space-y-2.5">
              <li>
                <Link
                  href="/platform#data-governance"
                  className={FOOTER_LINK_CLASS}
                >
                  Data Governance
                </Link>
              </li>
              <li>
                <span
                  className="block text-[12px] leading-snug"
                  style={{ color: 'rgba(245, 243, 234, 0.56)' }}
                >
                  Privacy Policy — Pending Publication
                </span>
              </li>
              <li>
                <span
                  className="block text-[12px] leading-snug"
                  style={{ color: 'rgba(245, 243, 234, 0.56)' }}
                >
                  Terms &amp; Conditions — Pending Publication
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Independent Platform & Governance Notice */}
        <div
          className="rounded-xl px-4 py-3.5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
          style={{
            backgroundColor: 'rgba(245, 243, 234, 0.05)',
            border: '1px solid rgba(245, 243, 234, 0.12)',
          }}
        >
          <div className="flex items-start sm:items-center gap-2.5">
            <ShieldCheck
              className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0"
              style={{ color: 'var(--ds-gold-light)' }}
              aria-hidden="true"
            />
            <span style={{ color: 'rgba(245, 243, 234, 0.8)' }}>
              DharaSetu is an independent AgriTech access platform (not a
              government portal). Farmer access is free; DharaSetu does not sell
              products, lend directly, or hold farmer money.
            </span>
          </div>
          <span
            lang="hi"
            className="ds-hindi text-xs shrink-0 font-semibold"
            style={{ color: 'var(--ds-gold-light)' }}
          >
            ज़मीन से समृद्धि तक
          </span>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
          style={{
            borderTop: '1px solid rgba(245, 243, 234, 0.12)',
            color: 'rgba(245, 243, 234, 0.62)',
          }}
        >
          <p>
            © <span suppressHydrationWarning>{currentYear}</span> DharaSetu. All
            rights reserved. • Bharatpur, Rajasthan, India
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link
              href="/platform#data-governance"
              className="inline-flex items-center gap-1.5 no-underline transition-colors text-[rgba(245,243,234,0.7)] hover:text-[#D4A017]"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Consent &amp; Data Governance</span>
            </Link>
            <span aria-hidden="true" className="opacity-30">
              •
            </span>
            <span>Formal Privacy &amp; Terms routes pending</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
