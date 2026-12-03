import { Compass, Layers, MapPin, ShieldCheck, Sprout, User } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function FounderStorySection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="ds-section ds-section-ivory"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 5 Columns: Restraint Editorial Founder Visual / Portrait Slot */}
            <div className="lg:col-span-5">
              <div
                className="rounded-2xl p-6 sm:p-8 relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--ds-forest)',
                  color: 'var(--ds-ivory)',
                  border: '1px solid rgba(212, 160, 23, 0.35)',
                  boxShadow: 'var(--ds-shadow-lg)',
                  backgroundImage:
                    'radial-gradient(circle at 82% 18%, rgba(212, 160, 23, 0.16) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(107, 142, 104, 0.18) 0%, transparent 45%)',
                }}
              >
                {/* Top Origin Pill */}
                <div className="flex items-center justify-between gap-2 mb-8">
                  <span
                    className="text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: 'var(--ds-gold-light)' }}
                  >
                    Founder Note
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'rgba(245, 243, 234, 0.1)',
                      color: 'var(--ds-ivory)',
                      border: '1px solid rgba(245, 243, 234, 0.18)',
                    }}
                  >
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>Bharatpur, Rajasthan</span>
                  </span>
                </div>

                {/* Clean Swappable Portrait Placeholder (No fabricated portrait used) */}
                <div
                  className="aspect-[4/3] rounded-xl mb-6 flex flex-col items-center justify-center p-6 text-center relative"
                  style={{
                    backgroundColor: 'rgba(17, 42, 31, 0.72)',
                    border: '1px dashed rgba(212, 160, 23, 0.45)',
                  }}
                >
                  {/* To swap in a verified founder photo later: replace this block with <Image src={founderPhoto} alt="Yug Mittal, Founder of DharaSetu" fill className="object-cover" /> */}
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-extrabold mb-3 shadow-md"
                    style={{
                      backgroundColor: 'var(--ds-gold)',
                      color: 'var(--ds-forest-deep)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                    aria-hidden="true"
                  >
                    YM
                  </div>
                  <p
                    className="text-sm font-bold"
                    style={{ color: 'var(--ds-white)' }}
                  >
                    Yug Mittal
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: 'rgba(245, 243, 234, 0.72)' }}
                  >
                    Founder, DharaSetu • Bharatpur, Rajasthan
                  </p>
                </div>

                {/* Grounding Focus Strip */}
                <div
                  className="rounded-xl p-4 flex items-start gap-3"
                  style={{
                    backgroundColor: 'rgba(245, 243, 234, 0.07)',
                    border: '1px solid rgba(245, 243, 234, 0.14)',
                  }}
                >
                  <Sprout
                    className="h-4 w-4 shrink-0 mt-0.5"
                    style={{ color: 'var(--ds-gold-light)' }}
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed">
                    <p
                      className="font-bold mb-0.5"
                      style={{ color: 'var(--ds-white)' }}
                    >
                      The Rural Access Layer for Digital Agriculture
                    </p>
                    <p style={{ color: 'rgba(245, 243, 234, 0.76)' }}>
                      Built around practical village usability, consent-aware
                      records, and local center collaboration.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Editorial Founder Narrative */}
            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Founder Story</span>
              </div>

              <h2
                id="founder-heading"
                className="ds-h1 mb-3"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Building Technology With a{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Ground-Level Perspective.
                </span>
              </h2>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
                <span
                  className="text-base font-extrabold"
                  style={{
                    color: 'var(--ds-charcoal)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  Yug Mittal
                </span>
                <span aria-hidden="true" className="opacity-30">
                  •
                </span>
                <span
                  className="text-sm font-semibold"
                  style={{ color: 'var(--ds-gold-ink)' }}
                >
                  Founder, DharaSetu
                </span>
                <span aria-hidden="true" className="opacity-30">
                  •
                </span>
                <span
                  className="text-sm font-medium"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Bharatpur, Rajasthan, India
                </span>
              </div>

              <hr className="ds-divider-gold mb-6" />

              {/* Brand Storytelling Panel (Presented transparently as brand narrative, not an attributed quote) */}
              <div className="ds-quote-panel mb-6 space-y-3">
                <p
                  className="text-base sm:text-lg font-bold leading-relaxed"
                  style={{
                    color: 'var(--ds-charcoal)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  DharaSetu began with a simple belief: agricultural technology
                  creates meaningful value only when farmers can actually access
                  and benefit from it.
                </p>
                <p
                  className="ds-body"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Our focus is to connect digital capabilities with local
                  agricultural communities, making essential information and
                  services easier to reach.
                </p>
              </div>

              {/* Three Narrative Pillars: Motivation, Farmer-First, Vision */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="ds-card-feature p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <h3
                      className="text-sm font-extrabold"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      Local Motivation
                    </h3>
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Seeing rural farmers repeatedly turned away over missing
                    digital paperwork in Bharatpur inspired an assisted village
                    desk model.
                  </p>
                </div>

                <div className="ds-card-feature p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <h3
                      className="text-sm font-extrabold"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      Farmer-First Philosophy
                    </h3>
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Technology should simplify life for farmers without charging
                    registration fees, pushing sales, or creating portal barriers.
                  </p>
                </div>

                <div className="ds-card-feature p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Compass
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <h3
                      className="text-sm font-extrabold"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      Long-Term Vision
                    </h3>
                  </div>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Gradually scale trustworthy local access networks from
                    Bharatpur across Eastern Rajasthan and broader agricultural
                    communities.
                  </p>
                </div>
              </div>

              <div
                className="mt-5 flex items-center gap-2 text-xs"
                style={{ color: 'var(--ds-charcoal-subtle)' }}
              >
                <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Tagline: <strong>Zameen Se Samriddhi Tak</strong> (
                  <span className="ds-hindi">ज़मीन से समृद्धि तक</span>)
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

