'use client';

import { useState } from 'react';

export default function FarmerJourneyStepper() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Register Profile',
      tagline: 'Create a structured farmer profile',
      description: 'The CSC/VLE operator enters basic farmer details, village location, land holdings, and active crop categories through assisted onboarding.',
      deliverable: 'Unique DharaSetu Kisan ID Generated',
      icon: '📝',
      highlights: ['Farmer Demographics', 'Land Holding Record', 'Crop Details', 'Contact Verification'],
    },
    {
      number: '02',
      title: 'Verify Ground Details',
      tagline: 'Support authorized identity, land and crop verification',
      description: 'Verification workflows cross-check identity details with village records and Sarpanch/VLE endorsement for ground truth accuracy.',
      deliverable: 'Verified Kisan Profile Status',
      icon: '🔍',
      highlights: ['Aadhaar OTP / Biometric Witness', 'Khasra Land Ownership Check', 'Ground Crop Photo Verification', 'Sarpanch Witness Signoff'],
    },
    {
      number: '03',
      title: 'Give Consent',
      tagline: 'Control how information is accessed for specific purposes',
      description: 'Farmers retain ownership of their profile. They can grant or revoke consent for specific service providers (banks, input dealers, insurance).',
      deliverable: 'Purpose-Bound Digital Consent Token',
      icon: '🔒',
      highlights: ['Purpose-Limited Authorization', 'Time-Bound Validity', 'Revocable Permission', 'Transparent Audit Log'],
    },
    {
      number: '04',
      title: 'Connect Services',
      tagline: 'Connect with authorized agricultural services',
      description: 'The platform matches verified farmer profiles with eligible schemes, PM-KISAN, KCC credit options, and local input demand clusters.',
      deliverable: 'Matched Agricultural Opportunities',
      icon: '🔗',
      highlights: ['Scheme Eligibility Check', 'Village Input Demand Match', 'KCC Credit Processing', 'FPO Market Access'],
    },
    {
      number: '05',
      title: 'Access Assistance',
      tagline: 'Receive assisted access to relevant services',
      description: 'Farmers receive continuous assisted access at their local DharaSetu center with printed receipts, SMS updates, and physical guidance.',
      deliverable: 'Last-Mile Benefit Delivery',
      icon: '🌾',
      highlights: ['Assisted Center Support', 'Physical Printed Receipts', 'SMS & Advisory Alerts', 'Doorstep Verification Support'],
    },
  ];

  return (
    <section id="journey" style={{ padding: 'clamp(44px, 6vw, 88px) 16px', background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 40px' }}>
          <div className="section-tag" style={{ marginBottom: 14 }}>
            <span>🗺️ Step-by-Step Experience</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 900, color: '#0F172A', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 14 }}>
            A Simpler Farmer Journey
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: '#475569', lineHeight: 1.6 }}>
            Designed to transform complex agricultural documentation into a simple, transparent 5-step assisted workflow.
          </p>
        </div>

        {/* Step Selector Buttons */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'stretch',
            gap: 10,
            overflowX: 'auto',
            paddingBottom: 12,
            marginBottom: 28,
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {steps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                style={{
                  flex: '0 0 auto',
                  minWidth: 160,
                  padding: '14px 16px',
                  borderRadius: 14,
                  background: isActive ? 'linear-gradient(135deg, #064E3B, #047857)' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#334155',
                  border: isActive ? '2px solid #F59E0B' : '1px solid #E2E8F0',
                  boxShadow: isActive ? '0 10px 25px rgba(6, 78, 59, 0.25)' : '0 2px 4px rgba(0,0,0,0.03)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  minHeight: '44px',
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: isActive ? '#F59E0B' : '#F1F5F9',
                    color: isActive ? '#FFFFFF' : '#064E3B',
                    fontWeight: 900,
                    fontSize: 13,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {step.number}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, whiteSpace: 'nowrap' }}>{step.title}</div>
                  <div style={{ fontSize: 10, color: isActive ? 'rgba(255,255,255,0.75)' : '#64748B' }}>Step {step.number} of 05</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Panel */}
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
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: '#ECFDF5', color: '#047857', borderRadius: 20, fontSize: 11, fontWeight: 800, marginBottom: 14 }}>
              <span>STEP {steps[activeStep].number} IN DETAIL</span>
            </div>
            <h3 style={{ fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 900, color: '#0F172A', marginBottom: 6 }}>
              {steps[activeStep].icon} {steps[activeStep].title}
            </h3>
            <p style={{ fontSize: 'clamp(14px, 1.8vw, 16px)', fontWeight: 700, color: '#D97706', marginBottom: 14 }}>
              {steps[activeStep].tagline}
            </p>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.65, marginBottom: 20 }}>
              {steps[activeStep].description}
            </p>

            <div style={{ background: '#F8FAFC', borderRadius: 14, padding: 16, border: '1px solid #E2E8F0', marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: '#064E3B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>
                Core Deliverable Output
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#0F172A' }}>
                ✨ {steps[activeStep].deliverable}
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5" style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } } as any}>
            <div style={{ background: 'linear-gradient(135deg, #064E3B, #022C22)', borderRadius: 18, padding: 20, color: '#FFFFFF' }}>
              <h4 style={{ fontSize: 13, fontWeight: 800, color: '#FDE68A', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>
                Verification & Audit Checkpoints
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {steps[activeStep].highlights.map((h, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.08)', padding: '8px 12px', borderRadius: 10 }}>
                    <span style={{ color: '#10B981', fontWeight: 900 }}>✓</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#E2E8F0' }}>{h}</span>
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
