'use client';

import { useState } from 'react';

export default function StakeholderTabs() {
  const [activeTab, setActiveTab] = useState(0);

  const stakeholders = [
    {
      id: 'farmers',
      name: 'Farmers',
      icon: '👨‍🌾',
      headline: 'Simpler registration, verification and access to relevant services',
      valueProp: 'Farmers eliminate repeated document submissions. One verified Kisan ID profile unlocks scheme eligibility, input aggregation benefits, and direct assisted support at their village center.',
      benefits: [
        'Single digital Kisan ID accepted across village services',
        'Transparent consent management for data privacy',
        'Physical printed receipts for every transaction',
        'SMS advisory alerts in Hindi and local regional dialects',
        'Zero digital barrier — 100% assisted through local VLEs',
      ],
      color: '#064E3B',
      accent: '#D1FAE5',
    },
    {
      id: 'government',
      name: 'Government Ecosystem',
      icon: '🏛️',
      headline: 'Structured workflows and potential interoperability with authorized systems',
      valueProp: 'Designed as a standardized access adapter capable of linking ground-truth farmer profiles with state digital infrastructure while maintaining full authorization compliance.',
      benefits: [
        'Structured last-mile verification ground data capture',
        'Compatible schema designed for Agristack alignment',
        'Reduced documentation overhead for field officers',
        'Village Panchayat cluster-level demand analytics',
        'Full cryptographic audit trail for compliance',
      ],
      color: '#0F172A',
      accent: '#E2E8F0',
    },
    {
      id: 'fpos',
      name: 'FPOs & Cooperatives',
      icon: '🤝',
      headline: 'Assisted onboarding and organized farmer engagement',
      valueProp: 'FPOs and village cooperatives use DharaSetu to aggregate seasonal fertilizer & seed demands accurately pre-season, boosting collective purchasing power.',
      benefits: [
        'Pre-sowing input demand aggregation per village cluster',
        'Direct digital onboarding of member farmer holdings',
        'Clear visibility into crop types and land acreage',
        'Exportable demand reports for vendor negotiations',
        'Streamlined member communication & notices',
      ],
      color: '#B45309',
      accent: '#FEF3C7',
    },
    {
      id: 'agritech',
      name: 'AgriTech Partners',
      icon: '🚀',
      headline: 'A rural access layer for authorized service delivery',
      valueProp: 'AgriTech companies, credit providers, and insurers can plug into a verified last-mile access network instead of building expensive ground infrastructure from scratch.',
      benefits: [
        'Ready assisted distribution network via CSC/VLEs',
        'Verified farmer identity and land-holding context',
        'Consent-driven authorization protocol',
        'Faster customer acquisition & onboarding time',
        'Interoperable API integration architecture',
      ],
      color: '#1D4ED8',
      accent: '#DBEAFE',
    },
  ];

  return (
    <section id="stakeholders" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 40px' }}>
          <div className="section-tag" style={{ marginBottom: 14 }}>
            <span>👥 Ecosystem Value</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900, color: '#0F172A', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            One Platform. Multiple Stakeholders.
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: '#475569', lineHeight: 1.6 }}>
            Creating tangible value for every participant in the rural digital agriculture value chain.
          </p>
        </div>

        {/* Tab Buttons */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 28 }}>
          {stakeholders.map((stk, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={stk.id}
                onClick={() => setActiveTab(idx)}
                style={{
                  padding: '10px 18px',
                  borderRadius: 30,
                  background: isActive ? stk.color : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#334155',
                  border: isActive ? `2px solid ${stk.color}` : '1px solid #CBD5E1',
                  fontSize: 13,
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  boxShadow: isActive ? '0 8px 20px rgba(0,0,0,0.15)' : 'none',
                  transition: 'all 0.25s ease',
                  minHeight: '44px',
                }}
              >
                <span style={{ fontSize: 16 }}>{stk.icon}</span>
                <span>{stk.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Stakeholder Content Card */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 24,
            border: '1px solid #CBD5E1',
            padding: 'clamp(20px, 4vw, 36px)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.06)',
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: 28,
            alignItems: 'center',
          }}
        >
          <div className="col-span-12 lg:col-span-7" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } } as any}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: stakeholders[activeTab].accent, color: stakeholders[activeTab].color, borderRadius: 20, fontSize: 11, fontWeight: 800, marginBottom: 14 }}>
              <span>{stakeholders[activeTab].icon} FOR {stakeholders[activeTab].name.toUpperCase()}</span>
            </div>
            <h3 style={{ fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 900, color: '#0F172A', marginBottom: 12, lineHeight: 1.2 }}>
              {stakeholders[activeTab].headline}
            </h3>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.65, marginBottom: 20 }}>
              {stakeholders[activeTab].valueProp}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } } as any}>
            <div style={{ background: '#F8FAFC', borderRadius: 18, padding: 20, border: '1px solid #E2E8F0' }}>
              <h4 style={{ fontSize: 12, fontWeight: 800, color: '#064E3B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
                Key Impact Benefits
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {stakeholders[activeTab].benefits.map((b, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, fontSize: 12, color: '#334155', fontWeight: 600 }}>
                    <span style={{ color: '#059669', fontWeight: 900, flexShrink: 0 }}>✓</span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
