import Image from 'next/image';
import { MapPin, Network, ShieldCheck, UserCheck } from 'lucide-react';
import HeroActions from './HeroActions';
import heroFarmerPhoto from '../../../public/images/hero-rajasthan-farmer.jpg';

interface HeroSectionProps {
  onOpenPartnerModal?: () => void;
}

export default function HeroSection({ onOpenPartnerModal }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="ds-section-ivory relative overflow-hidden"
      style={{
        borderBottom: '1px solid var(--ds-border)',
        backgroundImage:
          'radial-gradient(circle at 88% 16%, rgba(107, 142, 104, 0.11) 0%, transparent 42%), radial-gradient(circle at 12% 84%, rgba(212, 160, 23, 0.08) 0%, transparent 38%)',
      }}
    >
      <div className="ds-container py-10 sm:py-12 lg:py-14 xl:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-14 items-center">
          {/* LEFT COLUMN: Editorial Narrative & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Eyebrow */}
            <div
              className="ds-eyebrow mb-5 animate-fadeIn"
              style={{ animationDelay: '0ms' }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--ds-gold)' }}
                aria-hidden="true"
              />
              <span>BUILT FOR RURAL INDIA</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-heading"
              className="ds-display mb-5 animate-fadeIn"
              style={{
                color: 'var(--ds-charcoal)',
                animationDelay: '60ms',
              }}
            >
              Bridging the Gap Between{' '}
              <span className="inline-block">Every Farmer and</span>{' '}
              <span
                className="relative inline-block"
                style={{ color: 'var(--ds-forest)' }}
              >
                Every Opportunity.
                <span
                  aria-hidden="true"
                  className="block h-[3px] w-full rounded-full mt-1.5"
                  style={{ backgroundColor: 'var(--ds-gold)' }}
                />
              </span>
            </h1>

            {/* Supporting Description */}
            <p
              className="ds-body-lg mb-7 animate-fadeIn"
              style={{
                color: 'var(--ds-charcoal-muted)',
                maxWidth: '52ch',
                animationDelay: '120ms',
              }}
            >
              Simplifying farmer verification, agricultural information and
              access to essential services through trusted local networks and
              technology.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="w-full sm:w-auto mb-8 animate-fadeIn"
              style={{ animationDelay: '180ms' }}
            >
              <HeroActions onOpenPartnerModal={onOpenPartnerModal} />
            </div>

            {/* Location Indicator & Brand Tagline Strip */}
            <div
              className="w-full pt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 animate-fadeIn"
              style={{
                borderTop: '1px solid var(--ds-border)',
                animationDelay: '220ms',
              }}
            >
              <div className="inline-flex items-center gap-2 text-sm font-medium">
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: 'var(--ds-forest-soft)',
                    color: 'var(--ds-forest)',
                  }}
                  aria-hidden="true"
                >
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                <span style={{ color: 'var(--ds-charcoal)' }}>
                  Bharatpur, Rajasthan, India
                </span>
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-4 w-px"
                style={{ backgroundColor: 'var(--ds-border-strong)' }}
              />

              <div className="flex items-center gap-2 text-sm">
                <span
                  className="font-semibold"
                  style={{ color: 'var(--ds-forest)' }}
                >
                  Zameen Se Samriddhi Tak.
                </span>
                <span
                  className="hidden xl:inline text-xs"
                  style={{ color: 'var(--ds-charcoal-subtle)' }}
                >
                  • The Rural Access Layer for Digital Agriculture
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Photography + Restrained Digital Interface Elements */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
              {/* Subtle Decorative Connectivity Backdrop (never overlaps face) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 420"
                className="pointer-events-none absolute -top-6 -right-6 h-44 w-44 opacity-45 hidden sm:block"
              >
                <path
                  d="M260 40 C310 85, 345 125, 380 180"
                  fill="none"
                  stroke="#6B8E68"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <path
                  d="M210 24 C285 45, 355 95, 396 150"
                  fill="none"
                  stroke="#D4A017"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <circle cx="260" cy="40" r="3.5" fill="#1B4332" />
                <circle cx="380" cy="180" r="3.5" fill="#D4A017" />
              </svg>

              {/* Editorial Photograph Frame */}
              <div
                className="ds-media-frame relative aspect-[4/4.8] sm:aspect-[4/4.4] lg:aspect-[4/4.5] max-h-[540px] w-full animate-fadeIn"
                style={{ animationDelay: '100ms' }}
              >
                <Image
                  src={heroFarmerPhoto}
                  alt="Indian farmer inspecting blooming yellow mustard crops in morning sunlight in rural Rajasthan"
                  fill
                  preload
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="ds-media-img object-cover object-[50%_22%]"
                />

                {/* Restrained bottom foliage gradient strictly for legibility of lower cards */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(17, 42, 31, 0.56) 0%, rgba(17, 42, 31, 0.16) 55%, transparent 100%)',
                  }}
                />

                {/* Floating Element 1 (Top-Left Sky Area): Rural Access Network */}
                <div
                  className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 max-w-[230px] rounded-xl px-3 py-2.5 shadow-md backdrop-blur-md animate-fadeIn"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.92)',
                    border: '1px solid rgba(221, 216, 200, 0.9)',
                    animationDelay: '240ms',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="ds-icon-box ds-icon-box-blue !h-8 !w-8 !rounded-lg"
                      aria-hidden="true"
                    >
                      <Network className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0">
                      <p
                        className="text-xs font-bold leading-tight"
                        style={{
                          color: 'var(--ds-charcoal)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        Rural Access Network
                      </p>
                      <p
                        className="text-[11px] leading-tight mt-0.5"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        Connecting Local Communities
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Elements 2 & 3 (Lower Foliage Row — never covers face/torso) */}
                <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4 flex flex-wrap items-end justify-between gap-2.5">
                  {/* Farmer Profile Card */}
                  <div
                    className="rounded-xl px-3.5 py-2.5 shadow-md backdrop-blur-md animate-fadeIn"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.94)',
                      border: '1px solid rgba(221, 216, 200, 0.9)',
                      animationDelay: '300ms',
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="ds-icon-box !h-8 !w-8 !rounded-lg"
                        aria-hidden="true"
                      >
                        <UserCheck className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <div>
                        <p
                          className="text-xs font-bold leading-tight"
                          style={{
                            color: 'var(--ds-forest)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          Farmer Profile
                        </p>
                        <p
                          className="text-[11px] leading-tight mt-0.5"
                          style={{ color: 'var(--ds-charcoal-muted)' }}
                        >
                          Structured Farmer Information
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Consent Indicator (shown >= sm so mobile stays uncluttered) */}
                  <div
                    className="hidden sm:flex rounded-xl px-3.5 py-2.5 shadow-md backdrop-blur-md animate-fadeIn"
                    style={{
                      backgroundColor: 'rgba(27, 67, 50, 0.94)',
                      border: '1px solid rgba(212, 160, 23, 0.4)',
                      animationDelay: '360ms',
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
                        style={{
                          backgroundColor: 'rgba(212, 160, 23, 0.18)',
                          color: 'var(--ds-gold-light)',
                        }}
                        aria-hidden="true"
                      >
                        <ShieldCheck className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <div>
                        <p
                          className="text-xs font-bold leading-tight"
                          style={{
                            color: 'var(--ds-white)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          Data Access
                        </p>
                        <p
                          className="text-[11px] leading-tight mt-0.5"
                          style={{ color: 'rgba(245, 243, 234, 0.85)' }}
                        >
                          Permission-Based Access
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

