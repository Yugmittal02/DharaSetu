'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';

export const STAKEHOLDER_OPTIONS = [
  'CSC / VLE Center Operator',
  'FPO / Farmer Cooperative',
  'AgriTech Partner',
  'Financial / Insurance Institution',
  'Farmer Assistance Request',
  'Institutional / Ecosystem Inquiry',
] as const;

export type PartnerModalCategory = (typeof STAKEHOLDER_OPTIONS)[number];

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: PartnerModalCategory;
}

const INITIAL_FIELDS = {
  name: '',
  organization: '',
  district: 'Bharatpur, Rajasthan',
  email: '',
  phone: '',
  message: '',
}

export default function PartnerModal({
  isOpen,
  onClose,
  defaultCategory,
}: PartnerModalProps) {
  const [formData, setFormData] = useState(INITIAL_FIELDS);
  const [categoryOverride, setCategoryOverride] =
    useState<PartnerModalCategory | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const activeCategory =
    categoryOverride ?? defaultCategory ?? STAKEHOLDER_OPTIONS[0];

  const handleResetAndClose = useCallback(() => {
    setErrorMessage(null);
    setSubmittedId(null);
    setCategoryOverride(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleResetAndClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleResetAndClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          stakeholderType: activeCategory,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMessage(
          data.error ||
          'Unable to submit your inquiry right now. Please call +91 8619152422 directly.'
        );
        return;
      }

      setSubmittedId(data.inquiryId || 'RECORDED');
      setFormData(INITIAL_FIELDS);
      setCategoryOverride(null);
    } catch {
      setErrorMessage(
        'Network error while submitting your request. Please call +91 8619152422 directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      data-lenis-prevent
      className="modal-overlay"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
    >
      <div
        data-lenis-prevent
        className="modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 560,
          border: '1px solid var(--ds-border)',
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <div className="ds-eyebrow mb-2">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bharatpur Coordination Desk</span>
            </div>
            <h3
              id="partner-modal-title"
              className="text-xl sm:text-2xl font-extrabold leading-tight"
              style={{
                color: 'var(--ds-charcoal)',
                fontFamily: 'var(--ds-font-display)',
              }}
            >
              Connect With DharaSetu
            </h3>
            <p
              className="text-xs sm:text-sm mt-1"
              style={{ color: 'var(--ds-charcoal-muted)' }}
            >
              For center onboarding, FPO collaboration, institutional pilots, or
              farmer assistance inquiries.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-[var(--ds-ivory-soft)]"
            style={{ color: 'var(--ds-charcoal-muted)' }}
            aria-label="Close modal"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submittedId ? (
          <div className="text-center py-6 px-2 space-y-4">
            <div
              className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: 'var(--ds-status-success-bg)',
                color: 'var(--ds-status-success-text)',
                border: '1px solid var(--ds-status-success-border)',
              }}
            >
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>

            <div>
              <h4
                className="text-lg font-extrabold mb-1"
                style={{
                  color: 'var(--ds-charcoal)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                Inquiry Recorded Successfully
              </h4>
              <p
                className="text-xs font-bold uppercase tracking-wider mb-3"
                style={{ color: 'var(--ds-forest)' }}
              >
                Reference ID: {submittedId}
              </p>
              <p
                className="text-sm leading-relaxed max-w-md mx-auto"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Thank you for contacting DharaSetu. Our team in Bharatpur has
                logged your request and will follow up using your contact
                details.
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="ds-btn ds-btn-primary"
            >
              <span>Done</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl p-3.5 text-xs sm:text-sm flex items-start gap-2.5"
                style={{
                  backgroundColor: 'var(--ds-status-error-bg)',
                  color: 'var(--ds-status-error-text)',
                  border: '1px solid var(--ds-status-error-border)',
                }}
              >
                <AlertCircle
                  className="h-4 w-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-medium leading-relaxed">{errorMessage}</p>
                  <a
                    href="tel:+918619152422"
                    className="inline-flex items-center gap-1.5 font-bold underline"
                    style={{ color: 'var(--ds-status-error-text)' }}
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call +91 8619152422</span>
                  </a>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="ds-field">
                <label className="ds-label-field" htmlFor="partner-name">
                  Full Name *
                </label>
                <input
                  id="partner-name"
                  required
                  className="ds-input"
                  placeholder="e.g. Ramesh Sharma"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="ds-field">
                <label className="ds-label-field" htmlFor="partner-type">
                  Inquiry Category *
                </label>
                <select
                  id="partner-type"
                  className="ds-select"
                  value={activeCategory}
                  onChange={(e) =>
                    setCategoryOverride(e.target.value as PartnerModalCategory)
                  }
                >
                  {STAKEHOLDER_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="ds-field">
                <label className="ds-label-field" htmlFor="partner-org">
                  Center, FPO, Village or Organization *
                </label>
                <input
                  id="partner-org"
                  required
                  className="ds-input"
                  placeholder="e.g. Bharatpur Kisan Producer Co."
                  value={formData.organization}
                  onChange={(e) =>
                    setFormData({ ...formData, organization: e.target.value })
                  }
                />
              </div>

              <div className="ds-field">
                <label className="ds-label-field" htmlFor="partner-district">
                  District / Region *
                </label>
                <input
                  id="partner-district"
                  required
                  className="ds-input"
                  placeholder="e.g. Bharatpur, Rajasthan"
                  value={formData.district}
                  onChange={(e) =>
                    setFormData({ ...formData, district: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="ds-field">
                <label className="ds-label-field" htmlFor="partner-email">
                  Email Address *
                </label>
                <input
                  id="partner-email"
                  type="email"
                  required
                  className="ds-input"
                  placeholder="name@organization.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div className="ds-field">
                <label className="ds-label-field" htmlFor="partner-phone">
                  Phone Number *
                </label>
                <input
                  id="partner-phone"
                  type="tel"
                  required
                  className="ds-input"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="ds-field">
              <label className="ds-label-field" htmlFor="partner-msg">
                Inquiry Details (Optional)
              </label>
              <textarea
                id="partner-msg"
                rows={3}
                className="ds-textarea"
                placeholder="Share your block/village, CSC center details, FPO cluster size, or collaboration interest..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>

            <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href="tel:+918619152422"
                className="inline-flex items-center gap-1.5 text-xs font-semibold no-underline hover:underline"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Direct Helpline: +91 8619152422</span>
              </a>

              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="ds-btn ds-btn-primary w-full sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
