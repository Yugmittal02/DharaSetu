'use client';

import { useState } from 'react';

interface LayerDef {
  id: string;
  name: string;
  badge: 'PROPOSED ARCHITECTURE' | 'CURRENT PLATFORM' | 'LAST MILE NETWORK' | 'SERVICES ADAPTER';
  statusType: 'proposed' | 'live' | 'live' | 'live';
  desc: string;
  items: { label: string; type: 'LIVE' | 'PROPOSED' | 'COMPATIBLE' }[];
  bg: string;
  border: string;
}

export default function ArchitectureLayerExplorer() {
  const layers: LayerDef[] = [
    {
      id: 'infrastructure',
      name: '01. Digital Agriculture Infrastructure',
      badge: 'PROPOSED ARCHITECTURE',
      statusType: 'proposed',
      desc: 'Institutional state and national digital infrastructure registries. (Subject to authorized API integrations)',
      items: [
        { label: 'Farmer Registry', type: 'PROPOSED' },
        { label: 'Land Records (DLRMP / Apna Khata)', type: 'COMPATIBLE' },
        { label: 'Crop Information Systems', type: 'COMPATIBLE' },
        { label: 'Authorized Identity Systems', type: 'COMPATIBLE' },
      ],
      bg: '#F8FAFC',
      border: '#CBD5E1',
    },
    {
      id: 'dharasetu',
      name: '02. DharaSetu Access & Interoperability Layer',
      badge: 'CURRENT PLATFORM',
      statusType: 'live',
      desc: 'Core proprietary platform logic providing offline synchronization, consent tracking, profile schemas, and audit logs.',
      items: [
        { label: 'Farmer Profile Engine', type: 'LIVE' },
        { label: 'Ground Verification Workflow', type: 'LIVE' },
        { label: 'Consent Manager', type: 'LIVE' },
        { label: 'Offline Sync & Local Encrypt', type: 'LIVE' },
        { label: 'Interoperability Adapter', type: 'LIVE' },
        { label: 'Audit Log Trail', type: 'LIVE' },
      ],
      bg: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)',
      border: '#F59E0B',
    },
    {
      id: 'lastmile',
      name: '03. Last-Mile Delivery Network',
      badge: 'LAST MILE NETWORK',
      statusType: 'live',
      desc: 'Physical assisted delivery network across village panchayats in Bharatpur district.',
      items: [
        { label: 'Individual Farmer Access', type: 'LIVE' },
        { label: 'CSC / VLE Operator Centers', type: 'LIVE' },
        { label: 'FPO Demand Clusters', type: 'LIVE' },
        { label: 'Village Cooperatives', type: 'LIVE' },
      ],
      bg: '#F0FDF4',
      border: '#86EFAC',
    },
    {
      id: 'services',
      name: '04. Agricultural Services Ecosystem',
      badge: 'SERVICES ADAPTER',
      statusType: 'live',
      desc: 'Agricultural services linked through verified Kisan profile context.',
      items: [
        { label: 'Government Scheme Eligibility', type: 'LIVE' },
        { label: 'Crop Advisory', type: 'LIVE' },
        { label: 'Input Demand Aggregation', type: 'LIVE' },
        { label: 'Financial Credit (KCC Facilitation)', type: 'PROPOSED' },
        { label: 'Crop Insurance (PMFBY)', type: 'PROPOSED' },
        { label: 'Market Linkage', type: 'PROPOSED' },
      ],
      bg: '#FFFBEB',
      border: '#FDE68A',
    },
  ];

  const [selectedLayer, setSelectedLayer] = useState<LayerDef>(layers[1]);

  return (
    <section id="architecture" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#0F172A', color: '#FFFFFF' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto 40px' }}>
          <div className="section-tag-gold" style={{ marginBottom: 14 }}>
            <span>🏛️ System Architecture</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            Designed as a Digital Agriculture Access Layer
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.65 }}>
            A modular 4-tier access model connecting top-level government digital infrastructure with physical last-mile delivery.
          </p>
        </div>

        {/* Truthfulness Notice Box */}
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            borderRadius: 16,
            padding: '12px 16px',
            marginBottom: 32,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 18, flexShrink: 0 }}>ℹ️</span>
          <p style={{ fontSize: 12, color: '#FDE68A', lineHeight: 1.5 }}>
            <strong style={{ color: '#FFFFFF' }}>Integration Transparency Notice:</strong> DharaSetu explicitly distinguishes currently operational platform features (<span style={{ color: '#10B981', fontWeight: 800 }}>LIVE</span>) from planned or proposed government registry integrations (<span style={{ color: '#C084FC', fontWeight: 800 }}>PROPOSED / DESIGNED FOR</span>).
          </p>
        </div>

        {/* Layer Cards Stack */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 24 }}>
          {/* Left Column: Stack */}
          <div className="col-span-12 lg:col-span-7" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } } as any}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {layers.map((layer) => {
                const isSelected = selectedLayer.id === layer.id;
                const isDharaSetuLayer = layer.id === 'dharasetu';
                return (
                  <div
                    key={layer.id}
                    onClick={() => setSelectedLayer(layer)}
                    style={{
                      background: isDharaSetuLayer ? layer.bg : isSelected ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                      border: isSelected ? `2px solid #F59E0B` : `1px solid rgba(255, 255, 255, 0.12)`,
                      borderRadius: 18,
                      padding: '18px 20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: isSelected ? '0 10px 30px rgba(0,0,0,0.4)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
                      <h3 style={{ fontSize: 'clamp(15px, 2vw, 18px)', fontWeight: 900, color: isDharaSetuLayer ? '#FFFFFF' : '#F1F5F9' }}>
                        {layer.name}
                      </h3>
                      <span
                        className={
                          layer.statusType === 'proposed'
                            ? 'badge-proposed'
                            : 'badge-live'
                        }
                      >
                        {layer.badge}
                      </span>
                    </div>
                    <p style={{ fontSize: 12, color: isDharaSetuLayer ? 'rgba(255,255,255,0.85)' : 'rgba(255, 255, 255, 0.65)', lineHeight: 1.5, marginBottom: 12 }}>
                      {layer.desc}
                    </p>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {layer.items.map((item, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            padding: '3px 8px',
                            borderRadius: 8,
                            background: isDharaSetuLayer ? 'rgba(255, 255, 255, 0.18)' : 'rgba(255, 255, 255, 0.08)',
                            color: '#FFFFFF',
                            border: '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          {item.label}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Layer Detail Inspector */}
          <div className="col-span-12 lg:col-span-5" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } } as any}>
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, padding: 22, border: '1px solid rgba(255, 255, 255, 0.15)', position: 'sticky', top: 90 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 18 }}>🔍</span>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#FDE68A', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Layer Deep Dive
                </span>
              </div>

              <h4 style={{ fontSize: 'clamp(18px, 2.5vw, 22px)', fontWeight: 900, color: '#FFFFFF', marginBottom: 10 }}>
                {selectedLayer.name}
              </h4>

              <p style={{ fontSize: 13, color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6, marginBottom: 16 }}>
                {selectedLayer.desc}
              </p>

              <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.12)', paddingTop: 14 }}>
                <h5 style={{ fontSize: 11, fontWeight: 800, color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>
                  Layer Components & Operational Status
                </h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {selectedLayer.items.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 10 }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#FFFFFF' }}>{item.label}</span>
                      <span
                        style={{
                          fontSize: 9,
                          fontWeight: 800,
                          padding: '2px 6px',
                          borderRadius: 6,
                          background: item.type === 'LIVE' ? '#DCFCE7' : item.type === 'PROPOSED' ? '#F3E8FF' : '#E0F2FE',
                          color: item.type === 'LIVE' ? '#15803D' : item.type === 'PROPOSED' ? '#6B21A8' : '#0369A1',
                        }}
                      >
                        {item.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
