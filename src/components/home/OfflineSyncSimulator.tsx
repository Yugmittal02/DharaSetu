'use client';

import { useState } from 'react';

export default function OfflineSyncSimulator() {
  const [syncState, setSyncState] = useState<'offline' | 'syncing' | 'online'>('offline');
  const [syncProgress, setSyncProgress] = useState(0);

  const flowSteps = [
    { num: '01', title: 'Capture Data Offline', desc: 'Center operators onboard farmers even with 0% cellular signal.' },
    { num: '02', title: 'Secure Locally', desc: 'Data is encrypted locally in browser storage using AES-256 standards.' },
    { num: '03', title: 'Continue Workflow', desc: 'Receipts & basic documents generate offline without interruption.' },
    { num: '04', title: 'Network Detected', desc: 'Background sync automatically checks for mobile or Wi-Fi network restoration.' },
    { num: '05', title: 'Synchronize Payload', desc: 'Queued records stream securely to DharaSetu servers with retry fallback.' },
    { num: '06', title: 'Validate Schema', desc: 'Server verifies records against Kisan ID rules and deduplication checks.' },
    { num: '07', title: 'Audit Completed', desc: 'Final synchronization confirmation recorded in operator dashboard.' },
  ];

  const handleSimulateSync = () => {
    if (syncState === 'syncing') return;
    setSyncState('syncing');
    setSyncProgress(0);

    const interval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setSyncState('online');
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  const handleResetOffline = () => {
    setSyncState('offline');
    setSyncProgress(0);
  };

  return (
    <section id="offline" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#0F172A', color: '#FFFFFF' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 44px' }}>
          <div className="section-tag-gold" style={{ marginBottom: 14 }}>
            <span>📡 Rural Resilient Architecture</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            Built for Real Rural Connectivity
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.6, maxWidth: 680, margin: '0 auto' }}>
            Essential agricultural workflows should never stall due to intermittent cellular internet in remote villages.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 28, alignItems: 'center' }}>
          {/* Left Column: 7 Flow Steps */}
          <div className="col-span-12 lg:col-span-7" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } } as any}>
            <h3 style={{ fontSize: 16, fontWeight: 800, color: '#FDE68A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>
              7-Stage Offline-to-Online Sync Pipeline
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {flowSteps.map((step, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 12,
                    padding: '12px 14px',
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: 'rgba(245, 158, 11, 0.2)',
                      color: '#F59E0B',
                      fontSize: 12,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#FFFFFF' }}>{step.title}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255, 255, 255, 0.65)' }}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Mobile Device Simulator */}
          <div className="col-span-12 lg:col-span-5" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } } as any}>
            <div
              style={{
                maxWidth: 360,
                width: '100%',
                margin: '0 auto',
                background: '#022C22',
                borderRadius: 32,
                border: '4px solid #334155',
                padding: 16,
                boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
                position: 'relative',
              }}
            >
              {/* Phone Speaker Notch */}
              <div style={{ width: 80, height: 10, background: '#1E293B', borderRadius: 8, margin: '0 auto 14px' }} />

              {/* Status Header */}
              <div
                style={{
                  background: syncState === 'offline' ? '#7F1D1D' : syncState === 'syncing' ? '#B45309' : '#065F46',
                  color: '#FFFFFF',
                  borderRadius: 14,
                  padding: '10px 14px',
                  textAlign: 'center',
                  marginBottom: 16,
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>
                  Current Device Mode
                </div>
                <div style={{ fontSize: 14, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <span>{syncState === 'offline' ? '🔴 OFFLINE MODE' : syncState === 'syncing' ? '⏳ SYNCING DATA...' : '🟢 ONLINE & SYNCED'}</span>
                </div>
              </div>

              {/* Offline Queue Contents Screen */}
              <div style={{ background: 'rgba(255, 255, 255, 0.06)', borderRadius: 14, padding: 14, border: '1px solid rgba(255,255,255,0.1)', marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#FDE68A', marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                  <span>LOCAL ENCRYPTED QUEUE</span>
                  <span>3 Records Pending</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[
                    { name: 'Kishan ID: DS-8842', type: 'Farmer Profile', status: syncState === 'online' ? 'Synced ✓' : 'Stored Offline' },
                    { name: 'Wheat Demand: 500kg', type: 'Input Request', status: syncState === 'online' ? 'Synced ✓' : 'Stored Offline' },
                    { name: 'PM-KISAN Verification', type: 'Scheme Record', status: syncState === 'online' ? 'Synced ✓' : 'Stored Offline' },
                  ].map((r, i) => (
                    <div key={i} style={{ background: 'rgba(0,0,0,0.3)', padding: '6px 8px', borderRadius: 8, fontSize: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ color: '#FFFFFF', fontWeight: 700 }}>{r.name}</div>
                        <div style={{ color: 'rgba(255,255,255,0.5)' }}>{r.type}</div>
                      </div>
                      <span style={{ color: syncState === 'online' ? '#10B981' : '#F59E0B', fontWeight: 800 }}>{r.status}</span>
                    </div>
                  ))}
                </div>

                {/* Progress bar during sync */}
                {syncState === 'syncing' && (
                  <div style={{ marginTop: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: '#FDE68A', marginBottom: 2 }}>
                      <span>Sync Progress</span>
                      <span>{syncProgress}%</span>
                    </div>
                    <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${syncProgress}%`, background: '#F59E0B', transition: 'width 0.3s' }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Action Simulator Controls */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {syncState === 'offline' ? (
                  <button
                    onClick={handleSimulateSync}
                    className="btn btn-gold"
                    style={{
                      width: '100%',
                      padding: '12px',
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    📡 Simulate Connectivity Restored
                  </button>
                ) : (
                  <button
                    onClick={handleResetOffline}
                    className="btn btn-outline-dark"
                    style={{
                      width: '100%',
                      padding: '12px',
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    🔄 Reset to Offline Mode
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
