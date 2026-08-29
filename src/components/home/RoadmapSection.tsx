'use client';

export default function RoadmapSection() {
  const expansionTimeline = [
    {
      phase: 'Phase 1 (Current)',
      title: 'Bharatpur Pilot',
      target: '10,000 Farmers Onboarding Target',
      desc: 'Establishing initial center operator network in Bharatpur district, verifying Kisan IDs, and aggregating seed & fertilizer demands.',
      status: 'ACTIVE PILOT',
      color: '#059669',
    },
    {
      phase: 'Phase 2 (Next)',
      title: 'District Expansion',
      target: '50,000 Farmers Target across Eastern Rajasthan',
      desc: 'Expanding VLE center coverage to Alwar, Dholpur, & Karauli districts while launching Phase 2 financial & insurance services.',
      status: 'PLANNED',
      color: '#D97706',
    },
    {
      phase: 'Phase 3',
      title: 'Multi-District Deployment',
      target: '250,000 Farmers Target',
      desc: 'Integrating real-time weather & mandi price alerts, farm equipment matchmaking, and FPO direct buyer connections.',
      status: 'ROADMAP',
      color: '#2563EB',
    },
    {
      phase: 'Phase 4',
      title: 'Statewide Rajasthan Scale',
      target: '1,000,000+ Farmers Network',
      desc: 'Full interoperability with authorized state digital public infrastructure and institutional credit partners.',
      status: 'FUTURE VISION',
      color: '#7C3AED',
    },
  ];

  const futureServices = [
    { name: 'KCC / Crop Loan Facilitation', phase: 'Phase 2', desc: 'Pre-filled Kisan Credit Card application assistance.', icon: '🏦' },
    { name: 'JLG (Joint Liability Group) Facilitation', phase: 'Phase 2', desc: 'Group formation for smallholder credit access.', icon: '👨‍🌾' },
    { name: 'Warehouse & Cold Storage Financing', phase: 'Phase 2', desc: 'Pledge financing links against stored agricultural produce.', icon: '📦' },
    { name: 'Crop Insurance (PMFBY)', phase: 'Phase 2', desc: 'Assistance with seasonal crop insurance enrolment & claim tracking.', icon: '🛡️' },
    { name: 'FPO & Market Linkage', phase: 'Phase 2', desc: 'Direct trade matching between village clusters and bulk buyers.', icon: '📈' },
    { name: 'Farm Equipment Matchmaking', phase: 'Phase 3', desc: 'Custom hiring center equipment rental matching.', icon: '🚜' },
    { name: 'Weather Alerts (SMS / WhatsApp)', phase: 'Phase 3', desc: 'Hyperlocal weather notices for irrigation and spraying decisions.', icon: '⛅' },
    { name: 'Price Alerts (Mandi Bhav)', phase: 'Phase 3', desc: 'Real-time daily prices across regional Rajasthan mandis.', icon: '🏷️' },
    { name: 'Land & Tenancy (Batai) Services', phase: 'Future', desc: 'Structured tenant farmer lease documentation support.', icon: '🏞️' },
  ];

  return (
    <section id="roadmap" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#FFFFFF' }}>
      <div className="container-custom">
        {/* District Expansion Section */}
        <div style={{ marginBottom: 60 }}>
          <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 40px' }}>
            <div className="section-tag" style={{ marginBottom: 14 }}>
              <span>📍 Expansion Roadmap</span>
            </div>
            <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 900, color: '#064E3B', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
              From Bharatpur to Rajasthan
            </h2>
            <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: '#475569', lineHeight: 1.6 }}>
              A disciplined, phased rollout starting with our pilot target of 10,000 farmers in Bharatpur district.
            </p>
          </div>

          {/* Timeline Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {expansionTimeline.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: '#F8FAFC',
                  borderRadius: 20,
                  padding: '24px 20px',
                  border: `1px solid #CBD5E1`,
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: idx === 0 ? '0 10px 25px rgba(5, 150, 105, 0.12)' : 'none',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <span style={{ fontSize: 11, fontWeight: 800, color: item.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {item.phase}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        padding: '2px 7px',
                        borderRadius: 8,
                        background: idx === 0 ? '#DCFCE7' : '#F1F5F9',
                        color: idx === 0 ? '#15803D' : '#64748B',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: 18, fontWeight: 900, color: '#0F172A', marginBottom: 4 }}>
                    {item.title}
                  </h3>

                  <div style={{ fontSize: 12, fontWeight: 800, color: '#D97706', marginBottom: 12 }}>
                    🎯 {item.target}
                  </div>

                  <p style={{ fontSize: 12, color: '#475569', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>

                <div style={{ marginTop: 20, paddingTop: 12, borderTop: '1px solid #E2E8F0', fontSize: 10, color: '#94A3B8', fontWeight: 600 }}>
                  {idx === 0 ? '⚠️ Labeled as Pilot Target (Not Achieved)' : 'Planned Roadmap Phase'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Services Roadmap Grid */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
            borderRadius: 24,
            padding: 'clamp(24px, 4vw, 40px) clamp(16px, 3vw, 32px)',
            color: '#FFFFFF',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 32px' }}>
            <div style={{ display: 'inline-flex', padding: '4px 12px', background: 'rgba(59, 130, 246, 0.2)', border: '1px solid rgba(59, 130, 246, 0.4)', borderRadius: 20, marginBottom: 12 }}>
              <span style={{ color: '#93C5FD', fontSize: 11, fontWeight: 800, letterSpacing: '0.08em' }}>
                FUTURE SERVICES • ROADMAP UNLOCKS
              </span>
            </div>
            <h3 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 900, color: '#FFFFFF', marginBottom: 10 }}>
              Building the Next Layer of Farmer Services
            </h3>
            <p style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.6 }}>
              Once the verified Kisan profile foundation is established in a district, these high-value financial, credit, and market linkage services unlock.
            </p>
          </div>

          {/* Services Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            {futureServices.map((service, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 16,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 22 }}>{service.icon}</span>
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: 8,
                        fontSize: 9,
                        fontWeight: 800,
                        background: service.phase === 'Phase 2' ? 'rgba(59, 130, 246, 0.2)' : service.phase === 'Phase 3' ? 'rgba(168, 85, 247, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                        color: service.phase === 'Phase 2' ? '#93C5FD' : service.phase === 'Phase 3' ? '#C4B5FD' : '#FDE68A',
                      }}
                    >
                      {service.phase}
                    </span>
                  </div>
                  <h4 style={{ fontSize: 14, fontWeight: 800, color: '#FFFFFF', marginBottom: 4 }}>{service.name}</h4>
                  <p style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.65)', lineHeight: 1.5 }}>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
