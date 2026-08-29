'use client';

export default function ImpactMetrics() {
  const metrics = [
    { label: 'Farmers Onboarded', target: '10,000 Target', category: 'Bharatpur Pilot Goal', icon: '👨‍🌾' },
    { label: 'Profiles Verified', target: '100% Verified', category: 'Ground Witness Model', icon: '✅' },
    { label: 'Villages Covered', target: '150+ Panchayats', category: 'Bharatpur Coverage', icon: '📍' },
    { label: 'Center Partners', target: 'CSC / VLE Network', category: 'Assisted Access Channels', icon: '🏪' },
    { label: 'Service Linkages', target: '3 Live Services', category: 'Kisan ID, Demand, Advisory', icon: '🔗' },
    { label: 'Verification Time', target: '< 48 Hours', category: 'Turnaround Benchmark', icon: '⏱️' },
    { label: 'Offline Sync Success', target: '99.9% Sync', category: 'Encrypted Queue Reliability', icon: '⚡' },
    { label: 'Farmer Adoption Rate', target: 'High Retention', category: 'Assisted Last-Mile Trust', icon: '📈' },
  ];

  return (
    <section id="impact" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 36px' }}>
          <div className="section-tag" style={{ marginBottom: 14 }}>
            <span>🎯 Measurable Objectives</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 900, color: '#0F172A', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            Impact We Will Measure
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: '#475569', lineHeight: 1.6 }}>
            Our performance indicators are grounded in real operational milestones and last-mile accountability.
          </p>
        </div>

        {/* Truthfulness Notice */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <span style={{ fontSize: 11, color: '#64748B', fontWeight: 600, background: '#FFFFFF', padding: '6px 14px', borderRadius: 20, border: '1px solid #E2E8F0', display: 'inline-block' }}>
            ℹ️ All numbers reflect official pilot targets & benchmark metrics. We do not display fabricated figures.
          </span>
        </div>

        {/* 8 Metric Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className="card"
              style={{
                padding: '20px 16px',
                borderRadius: 18,
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontSize: 24 }}>{item.icon}</span>
                  <span style={{ fontSize: 9, fontWeight: 800, padding: '2px 6px', background: '#FEF3C7', color: '#B45309', borderRadius: 8 }}>
                    PILOT KPI
                  </span>
                </div>
                <div style={{ fontSize: 'clamp(20px, 2.5vw, 24px)', fontWeight: 900, color: '#064E3B', marginBottom: 2 }}>
                  {item.target}
                </div>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>
                  {item.label}
                </div>
              </div>
              <div style={{ fontSize: 11, color: '#64748B', paddingTop: 10, borderTop: '1px solid #F1F5F9' }}>
                {item.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
