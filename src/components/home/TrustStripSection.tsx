import { MapPin, WifiOff, ShieldCheck, Users } from 'lucide-react';

const PRINCIPLES = [
  {
    title: 'Bharatpur Origin',
    description: 'Built from rural Rajasthan for village realities',
    icon: MapPin,
  },
  {
    title: 'Offline-First Approach',
    description: 'Designed around low-connectivity field conditions',
    icon: WifiOff,
  },
  {
    title: 'Consent-Driven Access',
    description: 'Purpose-aware permission for farmer information',
    icon: ShieldCheck,
  },
  {
    title: 'Assisted Rural Network',
    description: 'Human support through participating local centers',
    icon: Users,
  },
];

export default function TrustStripSection() {
  return (
    <section
      aria-label="Core operating principles"
      style={{
        backgroundColor: 'var(--ds-ivory-soft)',
        borderBottom: '1px solid var(--ds-border)',
      }}
    >
      <div className="ds-container py-5 sm:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-3 px-1 sm:px-2 lg:px-5 ${
                  idx > 0 ? 'lg:border-l lg:border-[var(--ds-border)]' : 'lg:pl-0'
                }`}
              >
                <span
                  className="ds-icon-box !h-9 !w-9 !rounded-lg mt-0.5"
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.9} />
                </span>
                <div className="min-w-0">
                  <p
                    className="text-sm font-bold leading-snug"
                    style={{
                      color: 'var(--ds-forest)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="text-xs leading-relaxed mt-0.5"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

