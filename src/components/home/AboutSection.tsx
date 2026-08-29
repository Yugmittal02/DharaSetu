'use client';

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#FFFFFF' }}>
      <div className="container-custom">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 32, alignItems: 'center' }}>
          {/* Left Column: Mission & Identity */}
          <div className="col-span-12 lg:col-span-7" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } } as any}>
            <div className="section-tag" style={{ marginBottom: 14 }}>
              <span>🇮🇳 Rural AgriTech / Digital Agriculture</span>
            </div>
            <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 900, color: '#064E3B', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 16 }}>
              About DharaSetu
            </h2>
            <p style={{ fontSize: 'clamp(16px, 2vw, 18px)', fontWeight: 700, color: '#D97706', marginBottom: 14 }}>
              “Zameen Se Samriddhi Tak”
            </p>
            <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: '#475569', lineHeight: 1.65, marginBottom: 20 }}>
              DharaSetu is building a rural-first digital agriculture platform focused on making agricultural digital infrastructure more accessible, interoperable and trusted at the last mile.
            </p>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.65, marginBottom: 24 }}>
              Founded in Bharatpur, Rajasthan, our mission is to eliminate documentation barriers for smallholder farmers by combining offline-first technology with local CSC/VLE assisted access centers.
            </p>

            {/* Core Values */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
              {[
                { title: 'Last-Mile First', desc: 'Designed specifically for low-connectivity rural panchayats.' },
                { title: 'Farmer Ownership', desc: 'Purpose-bound consent ensures farmers retain data control.' },
                { title: 'Interoperable Architecture', desc: 'Modular schemas built for Agristack alignment.' },
              ].map((v, idx) => (
                <div key={idx} style={{ background: '#F8FAFC', padding: 16, borderRadius: 14, border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#064E3B', marginBottom: 4 }}>{v.title}</div>
                  <div style={{ fontSize: 11, color: '#64748B', lineHeight: 1.5 }}>{v.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Founder & Origin Card */}
          <div className="col-span-12 lg:col-span-5" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } } as any}>
            <div
              style={{
                background: 'linear-gradient(135deg, #022C22 0%, #064E3B 100%)',
                borderRadius: 24,
                padding: '24px 20px',
                color: '#FFFFFF',
                boxShadow: '0 20px 40px rgba(6, 78, 59, 0.25)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 800, color: '#FDE68A', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                FOUNDER & ORIGIN
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
                    flexShrink: 0,
                  }}
                >
                  YM
                </div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 900, color: '#FFFFFF' }}>Yug Mittal</h3>
                  <p style={{ fontSize: 13, color: '#FDE68A', fontWeight: 700 }}>Founder, DharaSetu</p>
                  <p style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.7)' }}>Bharatpur, Rajasthan</p>
                </div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: 16, border: '1px solid rgba(255,255,255,0.12)' }}>
                <div style={{ fontSize: 12, fontStyle: 'italic', color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.6, marginBottom: 12 }}>
                  “Digital agricultural infrastructure becomes meaningful only when the last farmer in the last village can access, understand, and benefit from it seamlessly.”
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'rgba(255,255,255,0.6)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 8 }}>
                  <span>Origin: Bharatpur, Rajasthan</span>
                  <span>Category: Rural AgriTech Layer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
