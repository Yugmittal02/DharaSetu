'use client';

import { useState, useEffect } from 'react';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PartnerModal({ isOpen, onClose }: PartnerModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    stakeholderType: 'FPO / Cooperative',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="partner-modal-title">
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 540 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h3 id="partner-modal-title" style={{ fontSize: 'clamp(18px, 2.5vw, 22px)', fontWeight: 900, color: '#064E3B' }}>
              Partner with DharaSetu
            </h3>
            <p style={{ fontSize: 12, color: '#64748B' }}>
              Connect with our team for institutional collaboration or pilot evaluation
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#64748B', minHeight: '44px', minWidth: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '24px 10px' }}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>✅</div>
            <h4 style={{ fontSize: 18, fontWeight: 900, color: '#064E3B', marginBottom: 6 }}>
              Inquiry Submitted Successfully
            </h4>
            <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>
              Thank you for reaching out. Our partnerships team from Bharatpur will review your request and contact you promptly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label className="input-label" htmlFor="partner-name">Full Name *</label>
              <input
                id="partner-name"
                required
                className="input"
                placeholder="e.g. Ramesh Chandra"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label className="input-label" htmlFor="partner-org">Organization / Institution Name *</label>
              <input
                id="partner-org"
                required
                className="input"
                placeholder="e.g. Bharatpur Kisan Producer Co."
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              />
            </div>

            <div>
              <label className="input-label" htmlFor="partner-type">Stakeholder Category *</label>
              <select
                id="partner-type"
                className="input"
                value={formData.stakeholderType}
                onChange={(e) => setFormData({ ...formData, stakeholderType: e.target.value })}
              >
                <option value="FPO / Cooperative">FPO / Farmer Cooperative</option>
                <option value="AgriTech Partner">AgriTech Partner</option>
                <option value="Financial Institution / Bank">Financial Institution / Bank</option>
                <option value="Government Stakeholder / Evaluator">Government Stakeholder / SIH Evaluator</option>
                <option value="CSC / VLE Operator">CSC / VLE Operator Network</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
              <div>
                <label className="input-label" htmlFor="partner-email">Email Address *</label>
                <input
                  id="partner-email"
                  type="email"
                  required
                  className="input"
                  placeholder="name@organization.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="input-label" htmlFor="partner-phone">Phone Number *</label>
                <input
                  id="partner-phone"
                  type="tel"
                  required
                  className="input"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="input-label" htmlFor="partner-msg">Partnership / Pilot Inquiry Details</label>
              <textarea
                id="partner-msg"
                rows={3}
                className="input"
                placeholder="Describe your district, farmer count, or integration requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{ resize: 'none', height: 'auto' }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: 14, fontWeight: 800 }}>
              Submit Partnership Request →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
