'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function CenterNetworkSection() {
  const centerFeatures = [
    { title: 'Center Login & PIN Auth', desc: 'Secure operator access with instant self-set PIN verification.', icon: '🔐' },
    { title: 'Farmer Registration Workflow', desc: '2-minute streamlined onboarding with Basic (₹149) or Complete (₹249) packages.', icon: '✍️' },
    { title: 'Real-Time Wallet Management', desc: 'Instant credit balance tracking, commission top-up, & deduction logs.', icon: '💰' },
    { title: 'Commission Tracking', desc: 'Earn ₹50–₹100 commission per farmer registered, viewable live on operator dashboard.', icon: '📈' },
    { title: 'Printable Digital Receipts', desc: 'Instant thermal & PDF receipt generation for physical farmer documentation.', icon: '🧾' },
    { title: 'Village Analytics', desc: 'Breakdown of onboarded farmers by village, crop type, and land size.', icon: '📊' },
    { title: 'CSV & Excel Export', desc: 'One-click export of verified farmer lists for district agricultural reporting.', icon: '📥' },
  ];

  return (
    <section id="center-network" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#FFFFFF' }}>
      <div className="container-custom">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 32, alignItems: 'center' }}>
          {/* Left Column */}
          <div className="col-span-12 lg:col-span-6" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 6' } } as any}>
            <div className="section-tag" style={{ marginBottom: 14 }}>
              <span>🏪 Rural Distribution Model</span>
            </div>
            <h2 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900, color: '#064E3B', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
              Technology Meets the Village
            </h2>
            <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: '#475569', lineHeight: 1.65, marginBottom: 20 }}>
              DharaSetu uses assisted rural access to help farmers who may face connectivity or digital-literacy barriers. Local CSC/VLE operators act as trusted digital bridge nodes in every Panchayat.
            </p>

            {/* Assisted Access Channels */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
              {['CSC / VLE Operators', 'FPO Managers', 'Village Cooperatives', 'Authorized Rural Institutions'].map((ch, idx) => (
                <span key={idx} style={{ padding: '5px 12px', background: '#ECFDF5', border: '1px solid #A7F3D0', color: '#047857', borderRadius: 20, fontSize: 11, fontWeight: 800 }}>
                  ✓ {ch}
                </span>
              ))}
            </div>

            {/* Generated Visual Image */}
            <div style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid #CBD5E1', boxShadow: '0 12px 30px rgba(0,0,0,0.1)' }}>
              <Image
                src="/center-vle.png"
                alt="DharaSetu Assisted Center Operator in Bharatpur Rajasthan"
                width={600}
                height={400}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>

          {/* Right Column: Center Features List & CTA */}
          <div className="col-span-12 lg:col-span-6" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 6' } } as any}>
            <div style={{ background: '#F8FAFC', borderRadius: 24, padding: '24px 20px', border: '1px solid #E2E8F0', boxShadow: '0 10px 25px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontSize: 'clamp(18px, 2.5vw, 20px)', fontWeight: 900, color: '#0F172A', marginBottom: 6 }}>
                DharaSetu Center Operator Portal Capabilities
              </h3>
              <p style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>
                Fully operational suite preserved for VLE center management
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                {centerFeatures.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', background: '#FFFFFF', padding: '10px 12px', borderRadius: 12, border: '1px solid #E2E8F0' }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{f.icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A' }}>{f.title}</div>
                      <div style={{ fontSize: 11, color: '#475569' }}>{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/center/login"
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '14px 24px',
                  fontSize: 14,
                  fontWeight: 800,
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                🏪 Become a DharaSetu Center Operator →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
