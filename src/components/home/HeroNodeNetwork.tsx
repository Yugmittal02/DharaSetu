'use client';

import { useState } from 'react';
import Link from 'next/link';

interface NodeItem {
  id: string;
  name: string;
  category: 'core' | 'infra' | 'lastmile' | 'service';
  desc: string;
  status: 'LIVE' | 'PROPOSED' | 'DESIGNED FOR';
  icon: string;
  x: number;
  y: number;
}

const NODES: NodeItem[] = [
  { id: 'farmer', name: 'Farmer', category: 'lastmile', desc: 'Central beneficiary of structured profiles, simplified verification & consent-based service delivery.', status: 'LIVE', icon: '👨‍🌾', x: 50, y: 50 },
  { id: 'dharasetu', name: 'DharaSetu Layer', category: 'core', desc: 'Offline-first access layer handling profile aggregation, consent tracking, & service interoperability.', status: 'LIVE', icon: '🏛️', x: 50, y: 30 },
  { id: 'registry', name: 'Farmer Registry', category: 'infra', desc: 'Designed to integrate with state farmer registries upon official authorization.', status: 'PROPOSED', icon: '📁', x: 22, y: 18 },
  { id: 'land', name: 'Land Information', category: 'infra', desc: 'Designed for compatibility with digital land record systems (e.g. Apna Khata / DLRMP).', status: 'DESIGNED FOR', icon: '🏞️', x: 78, y: 18 },
  { id: 'crop', name: 'Crop Information', category: 'infra', desc: 'Captures ground crop data for advisory and village-level input demand aggregation.', status: 'LIVE', icon: '🌾', x: 18, y: 50 },
  { id: 'consent', name: 'Consent Manager', category: 'core', desc: 'Purpose-specific consent authorization ensuring farmers own and control their data access.', status: 'LIVE', icon: '🔒', x: 82, y: 50 },
  { id: 'vle', name: 'CSC / VLE Network', category: 'lastmile', desc: 'Assisted access centers operating across village Panchayats to assist offline onboarding.', status: 'LIVE', icon: '🏪', x: 25, y: 82 },
  { id: 'fpo', name: 'FPO / Cooperatives', category: 'lastmile', desc: 'Aggregates seed & fertilizer demands for local farmers and links with village clusters.', status: 'LIVE', icon: '🤝', x: 75, y: 82 },
  { id: 'services', name: 'Agri Services', category: 'service', desc: 'Enables authorized schemes, input planning, KCC facilitation, & advisory services.', status: 'LIVE', icon: '⚡', x: 50, y: 88 },
];

export default function HeroNodeNetwork() {
  const [activeNode, setActiveNode] = useState<NodeItem>(NODES[0]);

  return (
    <section
      id="hero"
      style={{
        background: 'linear-gradient(135deg, #022C22 0%, #064E3B 45%, #047857 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(40px, 6vw, 80px) 16px',
      }}
    >
      {/* Subtle Background Glow Elements */}
      <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="container-custom">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 32, alignItems: 'center' }}>
          {/* Left Column: Storytelling */}
          <div className="col-span-12 lg:col-span-7" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } } as any}>
            {/* Eyebrow */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: 'rgba(245, 158, 11, 0.18)', border: '1px solid rgba(245, 158, 11, 0.35)', borderRadius: 30, marginBottom: 20 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B' }} className="animate-pulse" />
              <span style={{ color: '#FDE68A', fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                RAJASTHAN • DIGITAL AGRICULTURE • LAST MILE
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: 'clamp(32px, 6vw, 56px)',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                marginBottom: 20,
              }}
            >
              Connecting Digital Agriculture Infrastructure with Farmers{' '}
              <span style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #FDE68A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                at the Last Mile
              </span>
            </h1>

            {/* Description */}
            <p style={{ fontSize: 'clamp(15px, 1.8vw, 18px)', color: 'rgba(255, 255, 255, 0.88)', lineHeight: 1.65, marginBottom: 28, maxWidth: 640 }}>
              DharaSetu is an offline-first, consent-driven platform designed to connect farmer-centric workflows, verification and authorized agricultural services through a trusted rural access network.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}>
              <a
                href="#solution"
                className="btn btn-gold"
                style={{
                  padding: '14px 28px',
                  fontSize: 15,
                  fontWeight: 800,
                  flex: '1 1 auto',
                  maxWidth: '300px',
                }}
              >
                <span>Explore DharaSetu</span>
                <span>↓</span>
              </a>

              <Link
                href="/center/login"
                className="btn btn-outline-dark"
                style={{
                  padding: '14px 24px',
                  fontSize: 15,
                  fontWeight: 700,
                  flex: '1 1 auto',
                  maxWidth: '300px',
                }}
              >
                <span>Become a DharaSetu Center</span>
                <span>→</span>
              </Link>
            </div>

            {/* Micro Trust Indicators */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12, borderTop: '1px solid rgba(255, 255, 255, 0.15)', paddingTop: 20 }}>
              {[
                { label: 'Bharatpur, Rajasthan', icon: '📍', sub: 'Starting Pilot Origin' },
                { label: 'Offline-First', icon: '⚡', sub: 'Low Connectivity Ready' },
                { label: 'Consent-Driven', icon: '🔒', sub: 'Farmer Data Security' },
                { label: 'Assisted Access', icon: '🏪', sub: 'CSC / VLE Operator Network' },
              ].map((item, i) => (
                <div key={i} style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '10px 12px', borderRadius: 10, border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span style={{ fontSize: 13 }}>{item.icon}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF' }}>{item.label}</span>
                  </div>
                  <span style={{ fontSize: 10, color: 'rgba(255, 255, 255, 0.65)' }}>{item.sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Ecosystem Node Network Diagram */}
          <div className="col-span-12 lg:col-span-5" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } } as any}>
            <div
              style={{
                background: 'rgba(2, 44, 34, 0.85)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                borderRadius: 24,
                padding: '20px 16px',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <h3 style={{ fontSize: 13, fontWeight: 800, color: '#FDE68A', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Interactive Access Diagram
                  </h3>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>Click any node to inspect data flow role</p>
                </div>
                <span style={{ padding: '3px 8px', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid rgba(16, 185, 129, 0.4)', borderRadius: 10, fontSize: 10, fontWeight: 700, color: '#A7F3D0' }}>
                  Live Interactive
                </span>
              </div>

              {/* Mobile Reflow View (< 768px): Responsive Node Grid Selector */}
              <div className="md:hidden" style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: '#A7F3D0', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Tap a node to inspect:
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                  {NODES.map((node) => {
                    const isSelected = activeNode.id === node.id;
                    return (
                      <button
                        key={`m-${node.id}`}
                        onClick={() => setActiveNode(node)}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 12,
                          background: isSelected ? 'linear-gradient(135deg, #F59E0B, #D97706)' : 'rgba(255, 255, 255, 0.08)',
                          color: '#FFFFFF',
                          border: isSelected ? '2px solid #FFFFFF' : '1px solid rgba(255, 255, 255, 0.15)',
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          textAlign: 'left',
                          transition: 'all 0.2s',
                        }}
                      >
                        <span style={{ fontSize: 16 }}>{node.icon}</span>
                        <span style={{ flex: 1, minWidth: 0, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{node.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop Canvas View (>= 768px) */}
              <div className="hidden md:block" style={{ position: 'relative', width: '100%', height: '360px', background: 'rgba(6, 78, 59, 0.3)', borderRadius: 16, border: '1px dashed rgba(255,255,255,0.15)', overflow: 'hidden', marginBottom: 16 }}>
                {/* Connection lines SVG */}
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                  {NODES.filter(n => n.id !== 'dharasetu').map((node) => (
                    <line
                      key={`line-${node.id}`}
                      x1="50%"
                      y1="30%"
                      x2={`${node.x}%`}
                      y2={`${node.y}%`}
                      stroke={activeNode.id === node.id ? '#F59E0B' : 'rgba(255, 255, 255, 0.2)'}
                      strokeWidth={activeNode.id === node.id ? '2.5' : '1.5'}
                      strokeDasharray={activeNode.id === node.id ? '4 2' : 'none'}
                    />
                  ))}
                </svg>

                {/* Nodes rendered */}
                {NODES.map((node) => {
                  const isSelected = activeNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      onClick={() => setActiveNode(node)}
                      style={{
                        position: 'absolute',
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: 'translate(-50%, -50%)',
                        background: isSelected
                          ? 'linear-gradient(135deg, #F59E0B, #D97706)'
                          : node.id === 'dharasetu'
                          ? 'linear-gradient(135deg, #064E3B, #047857)'
                          : 'rgba(15, 23, 42, 0.9)',
                        border: isSelected
                          ? '2px solid #FFFFFF'
                          : node.id === 'dharasetu'
                          ? '2px solid #F59E0B'
                          : '1px solid rgba(255, 255, 255, 0.25)',
                        borderRadius: 14,
                        padding: node.id === 'dharasetu' || node.id === 'farmer' ? '10px 14px' : '6px 10px',
                        color: '#FFFFFF',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        boxShadow: isSelected ? '0 0 20px rgba(245, 158, 11, 0.6)' : '0 4px 10px rgba(0,0,0,0.3)',
                        transition: 'all 0.25s ease',
                        zIndex: isSelected ? 10 : 2,
                      }}
                      aria-label={`Node: ${node.name}`}
                    >
                      <span style={{ fontSize: node.id === 'dharasetu' || node.id === 'farmer' ? 18 : 14 }}>{node.icon}</span>
                      <span style={{ fontSize: node.id === 'dharasetu' || node.id === 'farmer' ? 13 : 11, fontWeight: 800, whiteSpace: 'nowrap' }}>
                        {node.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Detail Inspector Card */}
              <div style={{ background: 'rgba(255, 255, 255, 0.06)', borderRadius: 14, padding: 14, border: '1px solid rgba(255, 255, 255, 0.15)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{activeNode.icon}</span>
                    <span style={{ fontSize: 14, fontWeight: 800, color: '#FFFFFF' }}>{activeNode.name}</span>
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: 10,
                      background: activeNode.status === 'LIVE' ? '#DCFCE7' : '#FEF3C7',
                      color: activeNode.status === 'LIVE' ? '#15803D' : '#B45309',
                    }}
                  >
                    {activeNode.status}
                  </span>
                </div>
                <p style={{ fontSize: 12, color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                  {activeNode.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
