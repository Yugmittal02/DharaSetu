'use client';

import { useState } from 'react';
import { CheckCircle2, EyeOff, Info, ShieldCheck } from 'lucide-react';

interface ScopeScenario {
  id: string;
  label: string;
  purpose: string;
  status: string;
  sharedFields: string[];
  maskedOrWithheld: string[];
}

const SCENARIOS: ScopeScenario[] = [
  {
    id: 'intake',
    label: 'Center Intake',
    purpose: 'Operator-assisted profile creation & receipt generation',
    status: 'LIVE WORKFLOW',
    sharedFields: [
      'Farmer name, village, gram panchayat, block',
      'Landholding type (owner / batai / tenant) & season',
      'Consent acknowledgement timestamp & reference ID',
    ],
    maskedOrWithheld: [
      'Aadhaar stored & displayed in masked format',
      'Operator sees only center-scoped records',
    ],
  },
  {
    id: 'fpo',
    label: 'FPO Planning',
    purpose: 'Seasonal crop & input requirement coordination summary',
    status: 'IN DEVELOPMENT',
    sharedFields: [
      'Village/cluster crop mix (Rabi / Kharif / Zaid)',
      'Aggregated seasonal input requirement counts',
      'FPO affiliation indicators for planning',
    ],
    maskedOrWithheld: [
      'Personal ID numbers withheld from demand summaries',
      'No direct commercial pricing or credit terms exposed',
    ],
  },
  {
    id: 'partner',
    label: 'Partner Facilitation',
    purpose: 'Consent-gated external credit or insurance readiness routing',
    status: 'PLANNED ROADMAP',
    sharedFields: [
      'Farmer-requested service category (e.g., KCC inquiry)',
      'Structured farm & contact readiness checklist',
      'Verified platform reference status',
    ],
    maskedOrWithheld: [
      'Shared only under explicit purpose-specific permission',
      'Credit underwriting & approval stay strictly external',
    ],
  },
];

export default function ConsentFlowPreview() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  return (
    <div
      className="rounded-2xl p-5 sm:p-6"
      style={{
        backgroundColor: 'rgba(17, 42, 31, 0.82)',
        border: '1px solid rgba(212, 160, 23, 0.35)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck
            className="h-4 w-4 shrink-0"
            style={{ color: 'var(--ds-gold-light)' }}
            aria-hidden="true"
          />
          <span
            className="text-xs font-extrabold uppercase tracking-wider"
            style={{ color: 'var(--ds-gold-light)' }}
          >
            Conceptual Data-Scope Preview
          </span>
        </div>
        <span
          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
          style={{
            backgroundColor: 'rgba(245, 243, 234, 0.1)',
            color: 'var(--ds-ivory)',
            border: '1px solid rgba(245, 243, 234, 0.2)',
          }}
        >
          Illustrative Only
        </span>
      </div>

      {/* Role/Purpose Tabs */}
      <div
        role="tablist"
        aria-label="Conceptual data sharing scenarios"
        className="grid grid-cols-3 gap-2 mb-4"
      >
        {SCENARIOS.map((item) => {
          const selected = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(item.id)}
              className="rounded-xl px-2.5 py-2.5 text-xs font-bold transition-colors cursor-pointer"
              style={{
                backgroundColor: selected
                  ? 'var(--ds-gold)'
                  : 'rgba(245, 243, 234, 0.08)',
                color: selected ? 'var(--ds-forest-deep)' : 'var(--ds-ivory)',
                border: selected
                  ? '1px solid var(--ds-gold)'
                  : '1px solid rgba(245, 243, 234, 0.14)',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Active Scenario Details */}
      <div
        role="tabpanel"
        className="rounded-xl p-4 space-y-4"
        style={{
          backgroundColor: 'rgba(245, 243, 234, 0.06)',
          border: '1px solid rgba(245, 243, 234, 0.14)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(245,243,234,0.12)]">
          <p
            className="text-xs sm:text-sm font-semibold"
            style={{ color: 'var(--ds-white)' }}
          >
            {current.purpose}
          </p>
          <span
            className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: 'rgba(212, 160, 23, 0.18)',
              color: 'var(--ds-gold-light)',
            }}
          >
            {current.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <p
              className="text-[11px] font-bold uppercase tracking-wider mb-2"
              style={{ color: 'var(--ds-gold-light)' }}
            >
              Purpose-Scoped Context
            </p>
            <ul className="space-y-1.5 list-none p-0 text-xs">
              {current.sharedFields.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2"
                  style={{ color: 'rgba(245, 243, 234, 0.88)' }}
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 mt-0.5"
                    style={{ color: 'var(--ds-gold-light)' }}
                    aria-hidden="true"
                  />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              className="text-[11px] font-bold uppercase tracking-wider mb-2"
              style={{ color: '#A9D4E6' }}
            >
              Safeguards &amp; Restrictions
            </p>
            <ul className="space-y-1.5 list-none p-0 text-xs">
              {current.maskedOrWithheld.map((m) => (
                <li
                  key={m}
                  className="flex items-start gap-2"
                  style={{ color: 'rgba(245, 243, 234, 0.8)' }}
                >
                  <EyeOff
                    className="h-3.5 w-3.5 shrink-0 mt-0.5"
                    style={{ color: '#A9D4E6' }}
                    aria-hidden="true"
                  />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p
        className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed"
        style={{ color: 'rgba(245, 243, 234, 0.72)' }}
      >
        <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Architectural illustration: live implementation currently records
          intake consent confirmation and isolates dashboards by authenticated
          role; farmer self-service consent revocation portals are planned.
        </span>
      </p>
    </div>
  );
}
