'use client';

export default function ProblemSection() {
  const problems = [
    {
      icon: '🗂️',
      title: 'Fragmented Information',
      description: 'Relevant farmer information can exist across different systems and stakeholders, creating friction during service delivery.',
      metric: 'Multi-Silo Data',
    },
    {
      icon: '📋',
      title: 'Repeated Verification',
      description: 'Farmers can face repeated documentation and verification requirements for every agricultural scheme or service.',
      metric: 'Redundant Effort',
    },
    {
      icon: '📡',
      title: 'Connectivity Barriers',
      description: 'Intermittent internet connectivity in rural panchayats can disrupt real-time digital registration workflows.',
      metric: 'Rural Edge Reality',
    },
    {
      icon: '🤝',
      title: 'Digital Literacy',
      description: 'Many smallholder farmers benefit from assisted access through local operators instead of fully self-service portals.',
      metric: 'Assisted Access Need',
    },
  ];

  return (
    <section id="problem" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 40px' }}>
          <div className="section-tag" style={{ marginBottom: 14 }}>
            <span>⚠️ Last-Mile Challenges</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900, color: '#0F172A', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            Digital Agriculture Needs a Stronger Last Mile
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: '#475569', lineHeight: 1.6 }}>
            Digital infrastructure becomes meaningful only when farmers can access, verify and use it easily in their daily agricultural workflows.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {problems.map((card, i) => (
            <div
              key={i}
              className="card"
              style={{
                padding: '24px 20px',
                borderRadius: 18,
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, background: '#FEF3C7', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                    {card.icon}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', background: '#F1F5F9', color: '#64748B', borderRadius: 10 }}>
                    {card.metric}
                  </span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A', marginBottom: 8 }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>
                  {card.description}
                </p>
              </div>

              <div style={{ marginTop: 20, paddingTop: 14, borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#064E3B' }}>
                <span>Solved by DharaSetu Access Layer</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
