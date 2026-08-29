'use client';

import Link from 'next/link';

export default function CurrentPlatformServices() {
  const liveServices = [
    {
      id: 'kisan-id',
      badge: 'LIVE',
      title: 'Verified Kisan ID',
      tagline: 'Digital farmer profile and verification workflow',
      icon: '🆔',
      features: [
        'Structured digital farmer profile creation in 2 minutes',
        'Land record (Khasra/Khata) ground parameter linkage',
        'VLE + Sarpanch witness verification signoff option',
        'Printable physical Kisan ID card and receipt generation',
        'Encrypted local offline storage capability',
      ],
      cta: 'Register Farmer Now',
      ctaLink: '/center/login',
    },
    {
      id: 'input-demand',
      badge: 'LIVE',
      title: 'Input Demand Aggregation',
      tagline: 'Village-wise seed and fertilizer demand collection',
      icon: '📊',
      features: [
        'Pre-season seed and fertilizer demand collection per village',
        'Cluster-based quantity calculation for FPOs and local dealers',
        'Bulk procurement planning to lower input costs for farmers',
        'Real-time demand tracking dashboard for center operators',
        'Exportable CSV/Excel reports for district agricultural officers',
      ],
      cta: 'Explore Center Dashboard',
      ctaLink: '/center/login',
    },
    {
      id: 'crop-advisory',
      badge: 'LIVE',
      title: 'Crop & Scheme Advisory',
      tagline: 'Crop information, reminders and scheme eligibility support',
      icon: '🌾',
      features: [
        'Automated scheme eligibility checks (PM-KISAN, PMFBY, KCC)',
        'Sowing season & harvest calendar alerts via SMS/WhatsApp',
        'Soil test awareness & basic fertilizer application guidance',
        'Multilingual assistance in Hindi and English',
        'Direct link with local Krishi Vigyan Kendra (KVK) advisory',
      ],
      cta: 'Check Services',
      ctaLink: '/center/login',
    },
  ];

  return (
    <section id="services-live" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#064E3B', color: '#FFFFFF' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 44px' }}>
          <div style={{ display: 'inline-flex', padding: '6px 14px', background: 'rgba(245, 158, 11, 0.2)', border: '1px solid rgba(245, 158, 11, 0.4)', borderRadius: 30, marginBottom: 14 }}>
            <span style={{ color: '#FDE68A', fontSize: 11, fontWeight: 800, letterSpacing: '0.08em' }}>
              CURRENT PLATFORM • OPERATIONAL TODAY
            </span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            What DharaSetu Already Provides
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6, maxWidth: 640, margin: '0 auto' }}>
            These operational services are actively available today through our DharaSetu Center operator network in Rajasthan.
          </p>
        </div>

        {/* 3 Live Service Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {liveServices.map((service) => (
            <div
              key={service.id}
              style={{
                background: 'rgba(255, 255, 255, 0.07)',
                borderRadius: 22,
                padding: '24px 20px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div style={{ fontSize: 32 }}>{service.icon}</div>
                  <span className="badge-live">
                    ✓ {service.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: 'clamp(20px, 3vw, 24px)', fontWeight: 900, color: '#FFFFFF', marginBottom: 6 }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#FDE68A', marginBottom: 16 }}>
                  {service.tagline}
                </p>

                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                  {service.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', gap: 8, fontSize: 12, color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.5 }}>
                      <span style={{ color: '#10B981', fontWeight: 900, flexShrink: 0 }}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={service.ctaLink}
                className="btn btn-gold"
                style={{
                  width: '100%',
                  padding: '12px 20px',
                  fontSize: 13,
                  fontWeight: 800,
                  textDecoration: 'none',
                  textAlign: 'center',
                }}
              >
                {service.cta} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
