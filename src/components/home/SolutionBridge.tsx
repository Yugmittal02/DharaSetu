'use client';

export default function SolutionBridge() {
  const pillars = [
    { title: 'Farmer-Centric Profile', desc: 'Single structured digital profile aggregating core farmer context with unique Kisan ID.', icon: '👨‍🌾' },
    { title: 'Verification Workflows', desc: 'Standardized ground verification mechanisms for identity, crop, and land details.', icon: '✅' },
    { title: 'Consent Management', desc: 'Granular, farmer-authorized purpose consent before sharing data with any service.', icon: '🛡️' },
    { title: 'Offline-First Access', desc: 'Seamless offline data capture with cryptographic local encryption & sync validation.', icon: '⚡' },
    { title: 'Interoperability Layer', desc: 'Modular schemas compatible with state registries, bank APIs, and agritech systems.', icon: '🔗' },
    { title: 'Assisted Rural Access', desc: 'On-ground execution via CSC/VLE operators, FPOs, and village cooperatives.', icon: '🏪' },
  ];

  return (
    <section id="solution" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#FFFFFF' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 44px' }}>
          <div className="section-tag" style={{ marginBottom: 14 }}>
            <span>🌱 The DharaSetu Solution</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 900, color: '#064E3B', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            DharaSetu Bridges the Gap
          </h2>
          <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', fontWeight: 700, color: '#D97706', marginBottom: 10 }}>
            From digital infrastructure to real farmer access.
          </p>
          <p style={{ fontSize: 'clamp(13px, 1.6vw, 15px)', color: '#475569', lineHeight: 1.6, maxWidth: 640, margin: '0 auto' }}>
            We provide a trust layer that enables farmers, village operators, government ecosystems, and agritech partners to exchange authorized data effortlessly.
          </p>
        </div>

        {/* Central Bridge Diagram Visual */}
        <div
          style={{
            background: 'linear-gradient(180deg, #F8FAFC 0%, #ECFDF5 50%, #F8FAFC 100%)',
            border: '1px solid #A7F3D0',
            borderRadius: 24,
            padding: '24px 16px',
            marginBottom: 44,
            boxShadow: '0 10px 30px rgba(6, 78, 59, 0.05)',
          }}
        >
          <h3 style={{ fontSize: 12, fontWeight: 800, color: '#064E3B', textTransform: 'uppercase', letterSpacing: '0.08em', textAlign: 'center', marginBottom: 20 }}>
            DharaSetu Architecture & Access Bridge
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Top Layer: Digital Agriculture Infrastructure */}
            <div style={{ background: '#FFFFFF', borderRadius: 16, padding: '16px', border: '1px solid #CBD5E1', textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 18 }}>🏛️</span>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#1E293B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Top Layer: Digital Agriculture Infrastructure & Registries
                </span>
                <span className="badge-proposed">Compatible Architecture</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                {['Farmer Registry', 'Land Records (DLRMP)', 'Crop Information Systems', 'Authorized Identity'].map((item, idx) => (
                  <span key={idx} style={{ padding: '5px 10px', background: '#F1F5F9', color: '#475569', borderRadius: 8, fontSize: 11, fontWeight: 700 }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Downward Connector Arrow */}
            <div style={{ textAlign: 'center', fontSize: 18, color: '#059669', fontWeight: 900 }}>
              ↓
            </div>

            {/* Middle Layer: DharaSetu Trust & Interoperability Access Layer */}
            <div
              style={{
                background: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)',
                borderRadius: 18,
                padding: '20px 16px',
                color: '#FFFFFF',
                textAlign: 'center',
                boxShadow: '0 8px 25px rgba(6, 78, 59, 0.25)',
                position: 'relative',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px', background: 'rgba(245, 158, 11, 0.25)', borderRadius: 20, marginBottom: 10 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#FDE68A' }}>DharaSetu Access & Interoperability Layer</span>
              </div>
              <h4 style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', fontWeight: 900, marginBottom: 8 }}>
                Offline Sync • Verification Engine • Consent Manager • Audit Trail
              </h4>
              <p style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.85)', maxWidth: 700, margin: '0 auto' }}>
                Bridging institutional databases with ground-level rural realities through simple, consent-driven workflows.
              </p>
            </div>

            {/* Downward Connector Arrow */}
            <div style={{ textAlign: 'center', fontSize: 18, color: '#059669', fontWeight: 900 }}>
              ↓
            </div>

            {/* Bottom Layer: Last Mile Access & Services */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 14 }}>
              <div style={{ background: '#FFFFFF', borderRadius: 16, padding: '16px', border: '1px solid #A7F3D0' }}>
                <h5 style={{ fontSize: 13, fontWeight: 800, color: '#064E3B', marginBottom: 6 }}>🏪 Last-Mile Access Layer</h5>
                <p style={{ fontSize: 12, color: '#475569' }}>CSC / VLE Operators • FPOs • Village Cooperatives • Farmers</p>
              </div>
              <div style={{ background: '#FFFFFF', borderRadius: 16, padding: '16px', border: '1px solid #FDE68A' }}>
                <h5 style={{ fontSize: 13, fontWeight: 800, color: '#D97706', marginBottom: 6 }}>🌾 Agri-Services Ecosystem</h5>
                <p style={{ fontSize: 12, color: '#475569' }}>Input Aggregation • Advisory • KCC Credit • Insurance • Markets</p>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Core Pillars Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {pillars.map((pillar, idx) => (
            <div key={idx} className="card" style={{ padding: '24px 20px', borderRadius: 16, background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{pillar.icon}</div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>{pillar.title}</h3>
              <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
