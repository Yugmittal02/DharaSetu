'use client';

import { useState } from 'react';

export default function ConsentSimulator() {
  const [permissions, setPermissions] = useState({
    kccLoan: true,
    inputDemand: true,
    cropAdvisory: true,
    marketLinkage: false,
    insuranceClaim: false,
  });

  const togglePermission = (key: keyof typeof permissions) => {
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const features = [
    { title: 'Purpose-Specific Consent', desc: 'Farmers grant permission only for explicit agricultural services (e.g. Soil Health Advisory, KCC Loan Facilitation).', icon: '🎯' },
    { title: 'Role-Based Access (RBAC)', desc: 'Strict access control ensuring VLE operators, FPOs, and partners access only authorized data scopes.', icon: '🔑' },
    { title: 'Authentication', desc: 'Secure phone OTP and Sarpanch/VLE witness verification prior to profile authorization.', icon: '🛡️' },
    { title: 'Cryptographic Audit Trail', desc: 'Every data viewing and authorization action generates an immutable audit record.', icon: '📑' },
    { title: 'Consent History', desc: 'Farmers can inspect past permissions and active data tokens anytime at their local center.', icon: '📜' },
    { title: 'Data Minimization', desc: 'Only requested parameters are shared with external partners — sensitive identifiers remain protected.', icon: '✂️' },
    { title: 'Secure Communication', desc: 'End-to-end encrypted transport protocols protecting sensitive farmer data in transit.', icon: '🔒' },
  ];

  return (
    <section id="consent" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#FFFFFF' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 44px' }}>
          <div className="section-tag" style={{ marginBottom: 14 }}>
            <span>🔒 Farmer-Centric Data Governance</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 900, color: '#064E3B', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            Trust Is Built Into the Data Flow
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: '#475569', lineHeight: 1.6, maxWidth: 680, margin: '0 auto' }}>
            DharaSetu is designed around transparent, purpose-specific and authorized access to farmer information.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 28, alignItems: 'center' }}>
          {/* Left Column: 7 Features Grid */}
          <div className="col-span-12 lg:col-span-7" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } } as any}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {features.map((item, idx) => (
                <div key={idx} style={{ background: '#F8FAFC', borderRadius: 16, padding: '18px 16px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>{item.icon}</div>
                  <h3 style={{ fontSize: 15, fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>{item.title}</h3>
                  <p style={{ fontSize: 12, color: '#475569', lineHeight: 1.55 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Farmer Consent Control Simulator */}
          <div className="col-span-12 lg:col-span-5" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } } as any}>
            <div
              style={{
                background: 'linear-gradient(135deg, #022C22 0%, #064E3B 100%)',
                borderRadius: 24,
                padding: 22,
                color: '#FFFFFF',
                boxShadow: '0 20px 40px rgba(6, 78, 59, 0.3)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <h3 style={{ fontSize: 15, fontWeight: 800, color: '#FDE68A' }}>
                    📱 Farmer Consent Simulator
                  </h3>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>Toggle data permissions below</p>
                </div>
                <span style={{ fontSize: 10, padding: '3px 8px', background: 'rgba(245, 158, 11, 0.2)', color: '#FDE68A', borderRadius: 10, fontWeight: 700 }}>
                  Demo Control
                </span>
              </div>

              {/* Farmer Profile Snapshot */}
              <div style={{ background: 'rgba(255, 255, 255, 0.08)', borderRadius: 14, padding: 12, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: '#FFFFFF', flexShrink: 0 }}>
                  👨‍🌾
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#FFFFFF' }}>Ramcharan Saini</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>Kisan ID: DS-RJ-BTP-8842 • Kumher, Bharatpur</div>
                </div>
              </div>

              {/* Permission Switches */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                {[
                  { key: 'kccLoan', label: 'Bank KCC Loan Processing', scope: 'Land Size + Crop Data' },
                  { key: 'inputDemand', label: 'Fertilizer & Seed Aggregation', scope: 'Acreage + Seasonal Demand' },
                  { key: 'cropAdvisory', label: 'Krishi Vigyan Kendra Advisory', scope: 'Location + Crop Category' },
                  { key: 'marketLinkage', label: 'FPO Trader Price Bidding', scope: 'Yield Estimate' },
                  { key: 'insuranceClaim', label: 'PMFBY Crop Damage Assessment', scope: 'Geo-tagged Crop Damage' },
                ].map((item) => {
                  const permKey = item.key as keyof typeof permissions;
                  const isChecked = permissions[permKey];
                  return (
                    <div
                      key={item.key}
                      onClick={() => togglePermission(permKey)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: isChecked ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                        border: isChecked ? '1px solid #10B981' : '1px solid rgba(255,255,255,0.1)',
                        padding: '10px 12px',
                        borderRadius: 12,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        minHeight: '44px',
                        gap: 8,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF' }}>{item.label}</div>
                        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>Scope: {item.scope}</div>
                      </div>
                      <div
                        style={{
                          width: 44,
                          height: 24,
                          borderRadius: 12,
                          background: isChecked ? '#10B981' : 'rgba(255,255,255,0.2)',
                          padding: 2,
                          transition: 'all 0.2s',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: isChecked ? 'flex-end' : 'flex-start',
                          flexShrink: 0,
                        }}
                      >
                        <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#FFFFFF', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Security Token Output */}
              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 10, border: '1px dashed rgba(255,255,255,0.2)', fontFamily: 'monospace', fontSize: 10, color: '#A7F3D0' }}>
                <div>STATUS: {Object.values(permissions).some(Boolean) ? 'ACTIVE AUTHORIZED TOKEN' : 'REVOKED (NO PERMISSIONS)'}</div>
                <div>ACTIVE SCOPES: {Object.entries(permissions).filter(([_, v]) => v).length} of 5 Granted</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
