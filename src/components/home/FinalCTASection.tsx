'use client';

import Link from 'next/link';

export default function FinalCTASection({ onOpenPartnerModal }: { onOpenPartnerModal: () => void }) {
  return (
    <section id="final-cta" style={{ background: 'linear-gradient(135deg, #022C22 0%, #064E3B 50%, #047857 100%)', padding: 'clamp(44px, 6vw, 88px) 16px', color: '#FFFFFF', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div className="container-custom" style={{ maxWidth: 900, position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'inline-flex', padding: '6px 14px', background: 'rgba(245, 158, 11, 0.2)', border: '1px solid rgba(245, 158, 11, 0.4)', borderRadius: 30, marginBottom: 16 }}>
          <span style={{ color: '#FDE68A', fontSize: 11, fontWeight: 800, letterSpacing: '0.08em' }}>
            JOIN THE LAST-MILE REVOLUTION
          </span>
        </div>

        <h2 style={{ fontSize: 'clamp(28px, 5vw, 50px)', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.12, letterSpacing: '-0.02em', marginBottom: 16 }}>
          Let&apos;s Build a More Connected Rural Agriculture Ecosystem
        </h2>

        <p style={{ fontSize: 'clamp(14px, 1.8vw, 17px)', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.6, maxWidth: 680, margin: '0 auto 32px' }}>
          Whether you are a CSC operator in Bharatpur, an FPO leader, an agritech innovator, or an institutional evaluator — DharaSetu provides the rural access layer.
        </p>

        {/* 3 Action Buttons */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={onOpenPartnerModal}
            className="btn btn-gold"
            style={{
              padding: '14px 28px',
              fontSize: 15,
              fontWeight: 800,
              flex: '1 1 auto',
              maxWidth: '280px',
            }}
          >
            <span>Partner with DharaSetu</span>
            <span>🤝</span>
          </button>

          <Link
            href="/center/login"
            className="btn"
            style={{
              padding: '14px 28px',
              background: '#FFFFFF',
              color: '#064E3B',
              fontSize: 15,
              fontWeight: 800,
              textDecoration: 'none',
              flex: '1 1 auto',
              maxWidth: '280px',
            }}
          >
            <span>Become a DharaSetu Center</span>
            <span>🏪</span>
          </Link>

          <a
            href="#solution"
            className="btn btn-outline-dark"
            style={{
              padding: '14px 24px',
              fontSize: 15,
              fontWeight: 700,
              flex: '1 1 auto',
              maxWidth: '240px',
            }}
          >
            <span>Explore Platform</span>
            <span>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
