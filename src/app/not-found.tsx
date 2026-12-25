import Link from 'next/link';
import { ArrowRight, Compass, Handshake, Home, Sprout, Store } from 'lucide-react';
import { PublicPageChrome } from '@/components/public/PublicPageChrome';

const QUICK_LINKS = [
  {
    href: '/farmer-services',
    label: 'Farmer Services',
    desc: 'Structured Kisan profiles & local assistance',
    icon: Sprout,
  },
  {
    href: '/become-a-center',
    label: 'Become a Center',
    desc: 'CSC / VLE assisted rural access network',
    icon: Store,
  },
  {
    href: '/partnerships',
    label: 'FPO & Partnerships',
    desc: 'Member profiling & ecosystem pilots',
    icon: Handshake,
  },
  {
    href: '/about',
    label: 'About DharaSetu',
    desc: 'Our Bharatpur mission & commitments',
    icon: Compass,
  },
];

export default function NotFound() {
  return (
    <PublicPageChrome>
      <section className="ds-section ds-section-ivory">
        <div className="ds-container max-w-3xl text-center">
          <div className="ds-eyebrow mb-4">
            <span>404 • Page Not Found</span>
          </div>
          <h1 className="ds-h1 mb-4" style={{ color: 'var(--ds-charcoal)' }}>
            We Could Not Find That Page.
          </h1>
          <p
            className="ds-body-lg mx-auto mb-8"
            style={{ color: 'var(--ds-charcoal-muted)' }}
          >
            The link you followed may have moved or no longer exists. Explore our
            main DharaSetu pages below.
          </p>

          <div className="mb-10">
            <Link href="/" className="ds-btn ds-btn-primary ds-btn-lg">
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Return to Home</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="ds-card-info p-4 flex items-start gap-3 no-underline transition-colors hover:border-[var(--ds-forest)]"
                >
                  <span className="ds-icon-box !h-9 !w-9 shrink-0" aria-hidden="true">
                    <Icon className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                  <div>
                    <p
                      className="text-sm font-extrabold"
                      style={{ color: 'var(--ds-forest)' }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </PublicPageChrome>
  );
}
