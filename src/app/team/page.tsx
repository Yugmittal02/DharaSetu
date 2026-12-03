import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import {
  InquiryModalButton,
  PublicPageChrome,
} from '@/components/public/PublicPageChrome';
import TeamMotionEnhancer from '@/components/team/TeamMotionEnhancer';

export const metadata: Metadata = {
  title: 'Leadership & Core Team | DharaSetu',
  description:
    'Meet the co-founding team building DharaSetu from Bharatpur, Rajasthan: Yug Mittal (Initiator & Founder), Shailja (Managing Director & Core Co-Founder), Sahil (Co-Founder), and nearly 12 mentored internship contributors.',
  alternates: {
    canonical: 'https://dharasetu.in/team',
  },
  openGraph: {
    title: 'Leadership & Core Team | DharaSetu',
    description:
      'Meet Yug Mittal, Shailja, Sahil, and the emerging technical cohort building the rural access layer for digital agriculture.',
    url: 'https://dharasetu.in/team',
    siteName: 'DharaSetu',
    locale: 'en_IN',
    type: 'website',
  },
};

const YUG_PROCESS_MILESTONES = [
  {
    step: '01',
    title: 'Ground Discovery in Bharatpur',
    detail:
      'Observed why smallholder farmers struggled with scattered paperwork and portal barriers.',
  },
  {
    step: '02',
    title: 'Assisted Village Desk Model',
    detail:
      'Shaped the CSC / VLE operator-assisted model keeping farmer access free and face-to-face.',
  },
  {
    step: '03',
    title: 'Profile & Consent Architecture',
    detail:
      'Built structured Kisan profiles, crop demand intake, masked IDs, and reference receipts.',
  },
  {
    step: '04',
    title: 'Pilot Launch & Mentorship',
    detail:
      'Built Bharatpur pilot readiness while mentoring nearly 12 internship contributors.',
  },
];

const SHAILJA_SPECIAL_PILLARS = [
  {
    title: 'Managing Director Stewardship',
    detail:
      'Leads organizational clarity, partner alignment, operational rhythm, and steady execution.',
    icon: ShieldCheck,
  },
  {
    title: 'Founder’s Closest Confidante & Pillar',
    detail:
      'Founder Yug Mittal’s trusted inner-circle partner and cornerstone voice on strategic decisions.',
    icon: HeartHandshake,
  },
  {
    title: 'B.Tech CS Problem-Solving Root',
    detail:
      'Pairs a B.Tech in Computer Science background with calm, people-first operational judgment.',
    icon: GraduationCap,
  },
  {
    title: 'Team Culture & Intern Guidance',
    detail:
      'Nurtures accountability, morale, and collaboration across co-founders and internship cohorts.',
    icon: Sparkles,
  },
];

const SAHIL_CONTRIBUTIONS = [
  {
    title: 'Platform & Product Execution',
    detail:
      'Builds and verifies application workflows across DharaSetu while pursuing a B.Tech in CS.',
    icon: Code2,
  },
  {
    title: 'Center Workflow Readiness',
    detail:
      'Tests operator onboarding steps, receipt generation, and practical village usability.',
    icon: Layers,
  },
  {
    title: 'Co-Founder Field Alignment',
    detail:
      'Collaborates closely with Yug and Shailja on Bharatpur operations and cohort sprints.',
    icon: Compass,
  },
];

const INTERNSHIP_FOCUS_AREAS = [
  {
    track: 'Engineering & Product Workflows',
    detail:
      'Hands-on Next.js development, form validation, and rural usability testing.',
  },
  {
    track: 'Design, Content & Clarity',
    detail:
      'Clear English and Hindi-friendly farmer messaging without technical jargon.',
  },
  {
    track: 'Ground Research & Pilot Support',
    detail:
      'Structured documentation reviews and village center readiness mapping in Bharatpur.',
  },
];

export default function TeamPage() {
  return (
    <PublicPageChrome defaultModalCategory="Institutional / Ecosystem Inquiry">
      <TeamMotionEnhancer>
        {/* ====================================================================
            SECTION 01 — EDITORIAL TEAM HERO
           ==================================================================== */}
        <section
          id="team-hero"
          aria-labelledby="team-hero-heading"
          className="ds-section ds-section-ivory"
          style={{ borderBottom: '1px solid var(--ds-border)' }}
        >
          <div className="ds-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div data-team-anim="hero-item" className="ds-eyebrow mb-4">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LEADERSHIP &amp; ENGINEERING CORE</span>
                </div>

                <h1
                  id="team-hero-heading"
                  data-team-anim="hero-item"
                  className="ds-display mb-4"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  The Builders Crafting Rural India&apos;s{' '}
                  <span style={{ color: 'var(--ds-forest)' }}>
                    Digital Access Layer.
                  </span>
                </h1>

                <p
                  data-team-anim="hero-item"
                  className="ds-body-lg max-w-2xl mb-6"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Led by three Computer Science co-builders—Yug Mittal, Shailja,
                  and Sahil—alongside nearly 12 recently mentored internship
                  contributors shaping practical rural AgriTech from Bharatpur,
                  Rajasthan.
                </p>

                <div
                  data-team-anim="hero-item"
                  className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold"
                >
                  <span
                    className="inline-flex items-center gap-2"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    <GraduationCap
                      className="h-4 w-4"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <span>B.Tech Computer Science Core</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-2"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    <MapPin
                      className="h-4 w-4"
                      style={{ color: 'var(--ds-gold-ink)' }}
                      aria-hidden="true"
                    />
                    <span>Bharatpur, Rajasthan</span>
                  </span>
                </div>
              </div>

              {/* Right 5 Cols: Team Snapshot */}
              <div data-team-anim="hero-item" className="lg:col-span-5">
                <div
                  className="rounded-2xl p-5 sm:p-6"
                  style={{
                    backgroundColor: 'var(--ds-white)',
                    border: '1px solid var(--ds-border)',
                    boxShadow: 'var(--ds-shadow-md)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[var(--ds-border-subtle)]">
                    <span
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: 'var(--ds-forest)' }}
                    >
                      Team &amp; Cohort Snapshot
                    </span>
                    <span className="ds-badge ds-status-verified">
                      Founding Team
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center mb-4">
                    <div
                      className="rounded-xl p-3 sm:p-4"
                      style={{
                        backgroundColor: 'var(--ds-ivory)',
                        border: '1px solid var(--ds-border-subtle)',
                      }}
                    >
                      <p
                        data-count-to="3"
                        data-count-pad="true"
                        className="text-2xl sm:text-3xl font-extrabold"
                        style={{
                          color: 'var(--ds-forest)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        03
                      </p>
                      <p
                        className="text-xs font-bold mt-1"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        Co-Founding Core
                      </p>
                    </div>

                    <div
                      className="rounded-xl p-3 sm:p-4"
                      style={{
                        backgroundColor: 'var(--ds-ivory)',
                        border: '1px solid var(--ds-border-subtle)',
                      }}
                    >
                      <p
                        data-count-to="12"
                        data-count-prefix="~"
                        className="text-2xl sm:text-3xl font-extrabold"
                        style={{
                          color: 'var(--ds-gold-ink)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        ~12
                      </p>
                      <p
                        className="text-xs font-bold mt-1"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        Recent Interns
                      </p>
                    </div>

                    <div
                      className="rounded-xl p-3 sm:p-4"
                      style={{
                        backgroundColor: 'var(--ds-ivory)',
                        border: '1px solid var(--ds-border-subtle)',
                      }}
                    >
                      <p
                        className="text-2xl sm:text-3xl font-extrabold"
                        style={{
                          color: 'var(--ds-trust-blue-ink)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        CS
                      </p>
                      <p
                        className="text-xs font-bold mt-1"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        B.Tech Root
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href="#member-yug"
                      className="rounded-lg px-3 py-2 text-xs sm:text-sm font-bold no-underline text-center transition-colors hover:bg-[var(--ds-forest-soft)]"
                      style={{
                        backgroundColor: 'var(--ds-ivory-soft)',
                        border: '1px solid var(--ds-border)',
                        color: 'var(--ds-forest)',
                      }}
                    >
                      Yug Mittal
                    </a>
                    <a
                      href="#member-shailja"
                      className="rounded-lg px-3 py-2 text-xs sm:text-sm font-bold no-underline text-center transition-colors hover:bg-[var(--ds-forest-soft)]"
                      style={{
                        backgroundColor: 'var(--ds-ivory-soft)',
                        border: '1px solid var(--ds-border)',
                        color: 'var(--ds-forest)',
                      }}
                    >
                      Shailja
                    </a>
                    <a
                      href="#member-sahil"
                      className="rounded-lg px-3 py-2 text-xs sm:text-sm font-bold no-underline text-center transition-colors hover:bg-[var(--ds-forest-soft)]"
                      style={{
                        backgroundColor: 'var(--ds-ivory-soft)',
                        border: '1px solid var(--ds-border)',
                        color: 'var(--ds-forest)',
                      }}
                    >
                      Sahil
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 02 — MEMBER 01: YUG MITTAL
           ==================================================================== */}
        <section
          id="member-yug"
          aria-labelledby="yug-heading"
          className="ds-section ds-section-white"
          style={{ borderBottom: '1px solid var(--ds-border)' }}
        >
          <div className="ds-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 4 Cols: Editorial Profile Spotlight */}
              <div data-team-anim="profile-card" className="lg:col-span-4">
                <div
                  className="rounded-2xl p-5 sm:p-6"
                  style={{
                    backgroundColor: 'var(--ds-forest)',
                    color: 'var(--ds-ivory)',
                    border: '1px solid rgba(212, 160, 23, 0.35)',
                    boxShadow: 'var(--ds-shadow-lg)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className="text-xs font-extrabold uppercase tracking-widest"
                      style={{ color: 'var(--ds-gold-light)' }}
                    >
                      01 • Leadership
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-bold uppercase"
                      style={{
                        backgroundColor: 'rgba(212, 160, 23, 0.2)',
                        color: 'var(--ds-gold-light)',
                        border: '1px solid rgba(212, 160, 23, 0.4)',
                      }}
                    >
                      Initiator &amp; Founder
                    </span>
                  </div>

                  <div
                    className="flex flex-col items-center justify-center text-center rounded-xl p-6 mb-5 aspect-[16/10] lg:aspect-[4/3]"
                    style={{
                      backgroundColor: 'rgba(17, 42, 31, 0.72)',
                      border: '1px dashed rgba(212, 160, 23, 0.42)',
                    }}
                  >
                    {/* Swap with verified portrait <Image /> of Yug Mittal when approved */}
                    <div
                      className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl text-xl sm:text-2xl font-extrabold shadow-sm mb-3"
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
                      className="text-lg sm:text-xl font-extrabold leading-tight"
                      style={{ color: 'var(--ds-white)' }}
                    >
                      Yug Mittal
                    </p>
                    <p
                      className="text-xs sm:text-sm font-semibold mt-1"
                      style={{ color: 'var(--ds-gold-light)' }}
                    >
                      Initiator &amp; Founder, DharaSetu
                    </p>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2.5">
                      <GraduationCap
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ds-gold-light)' }}
                        aria-hidden="true"
                      />
                      <span style={{ color: 'rgba(245, 243, 234, 0.92)' }}>
                        Pursuing B.Tech in Computer Science
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ds-gold-light)' }}
                        aria-hidden="true"
                      />
                      <span style={{ color: 'rgba(245, 243, 234, 0.85)' }}>
                        Bharatpur, Rajasthan, India
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 8 Cols: Bio & 4-Step Process Grid */}
              <div data-team-anim="narrative" className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="ds-eyebrow">
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Initiator &amp; Founder</span>
                  </span>
                </div>

                <h2
                  id="yug-heading"
                  className="ds-h1 mb-4"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  Yug Mittal —{' '}
                  <span style={{ color: 'var(--ds-forest)' }}>
                    How DharaSetu Was Initiated.
                  </span>
                </h2>

                <div className="ds-quote-panel p-5 sm:p-6 mb-6 space-y-3">
                  <p
                    className="text-sm sm:text-base leading-relaxed font-medium"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    Yug Mittal initiated DharaSetu from Bharatpur, Rajasthan
                    while pursuing his <strong>B.Tech in Computer Science</strong>
                    , after observing how scattered paperwork, unstable rural
                    internet, and confusing self-service steps hold farmers back.
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    His process focused on connecting village-level assisted
                    desks, structured Kisan profiles, explicit consent intake,
                    and operational verification into one dependable rural
                    access layer.
                  </p>
                </div>

                <div
                  data-team-anim="stagger-group"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {YUG_PROCESS_MILESTONES.map((item) => (
                    <article
                      key={item.step}
                      data-team-anim="stagger-card"
                      className="ds-card-info p-5"
                    >
                      <span
                        className="text-xs font-extrabold uppercase tracking-wider block mb-1.5"
                        style={{
                          color: 'var(--ds-gold-ink)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        Stage {item.step}
                      </span>
                      <h3
                        className="text-base font-extrabold mb-1.5"
                        style={{
                          color: 'var(--ds-charcoal)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        {item.detail}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 03 — MEMBER 02: SHAILJA (Managing Director & Core Co-Founder)
           ==================================================================== */}
        <section
          id="member-shailja"
          aria-labelledby="shailja-heading"
          className="ds-section ds-section-forest relative overflow-hidden"
          style={{
            borderBottom: '1px solid var(--ds-border-dark-surface)',
            backgroundImage:
              'radial-gradient(circle at 88% 18%, rgba(212, 160, 23, 0.14) 0%, transparent 45%)',
          }}
        >
          <div className="ds-container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 8 Cols: Biography, Vision & Leadership Pillars */}
              <div
                data-team-anim="narrative"
                className="lg:col-span-8 order-2 lg:order-1"
              >
                <div className="ds-eyebrow-dark mb-3">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Managing Director &amp; Core Co-Founder</span>
                </div>

                <h2
                  id="shailja-heading"
                  className="ds-h1 mb-4"
                  style={{ color: 'var(--ds-white)' }}
                >
                  Shailja —{' '}
                  <span style={{ color: 'var(--ds-gold-light)' }}>
                    Executive Stewardship &amp; Vision.
                  </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 mb-6">
                  {/* Short Biography */}
                  <div
                    className="rounded-xl p-5 space-y-2.5"
                    style={{
                      backgroundColor: 'rgba(17, 42, 31, 0.78)',
                      border: '1px solid rgba(212, 160, 23, 0.3)',
                    }}
                  >
                    <p
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: 'var(--ds-gold-light)' }}
                    >
                      Biography &amp; Strategic Role
                    </p>
                    <p
                      className="text-sm sm:text-[15px] leading-relaxed"
                      style={{ color: 'var(--ds-ivory)' }}
                    >
                      With a <strong>B.Tech in Computer Science</strong>{' '}
                      foundation, Shailja serves as{' '}
                      <strong>Managing Director &amp; Core Co-Founder</strong>.
                      Widely regarded as the founder’s closest confidante and
                      cornerstone partner, she translates vision into organized
                      execution and cohort leadership.
                    </p>
                  </div>

                  {/* Vision Callout */}
                  <div
                    className="rounded-xl p-5 space-y-2.5"
                    style={{
                      backgroundColor: 'rgba(212, 160, 23, 0.14)',
                      borderLeft: '4px solid var(--ds-gold)',
                      borderTop: '1px solid rgba(212, 160, 23, 0.3)',
                      borderRight: '1px solid rgba(212, 160, 23, 0.3)',
                      borderBottom: '1px solid rgba(212, 160, 23, 0.3)',
                    }}
                  >
                    <p
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: 'var(--ds-gold-light)' }}
                    >
                      Leadership Vision for DharaSetu
                    </p>
                    <p
                      className="text-sm sm:text-[15px] leading-relaxed"
                      style={{ color: 'var(--ds-white)' }}
                    >
                      Shailja envisions DharaSetu maturing into a trusted rural
                      technology institution—where clarity, operational honesty,
                      and steady teamwork help every village access agricultural
                      opportunities with dignity.
                    </p>
                  </div>
                </div>

                {/* 4 Special Pillars: Single Column on Mobile -> 2x2 on Tablet/Desktop */}
                <div
                  data-team-anim="stagger-group"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {SHAILJA_SPECIAL_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <article
                        key={pillar.title}
                        data-team-anim="stagger-card"
                        className="rounded-xl p-5"
                        style={{
                          backgroundColor: 'rgba(245, 243, 234, 0.06)',
                          border: '1px solid rgba(245, 243, 234, 0.15)',
                        }}
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          <Icon
                            className="h-4 w-4 shrink-0"
                            style={{ color: 'var(--ds-gold-light)' }}
                            aria-hidden="true"
                          />
                          <h3
                            className="text-base font-extrabold leading-snug"
                            style={{
                              color: 'var(--ds-white)',
                              fontFamily: 'var(--ds-font-display)',
                            }}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: 'rgba(245, 243, 234, 0.82)' }}
                        >
                          {pillar.detail}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Right 4 Cols: Shailja Executive Spotlight Card */}
              <div
                data-team-anim="profile-card"
                className="lg:col-span-4 order-1 lg:order-2"
              >
                <div
                  className="rounded-2xl p-5 sm:p-6"
                  style={{
                    backgroundColor: 'var(--ds-ivory)',
                    color: 'var(--ds-charcoal)',
                    border: '2px solid var(--ds-gold)',
                    boxShadow: 'var(--ds-shadow-lg)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className="text-xs font-extrabold uppercase tracking-widest"
                      style={{ color: 'var(--ds-gold-ink)' }}
                    >
                      02 • Executive Lead
                    </span>
                    <span className="ds-badge ds-status-verified">
                      Managing Director
                    </span>
                  </div>

                  <div
                    className="flex flex-col items-center justify-center text-center rounded-xl p-6 mb-5 aspect-[16/10] lg:aspect-[4/3]"
                    style={{
                      backgroundColor: 'var(--ds-white)',
                      border: '1px dashed var(--ds-border-strong)',
                    }}
                  >
                    {/* Swap with authentic portrait <Image /> of Shailja when approved */}
                    <div
                      className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl text-xl sm:text-2xl font-extrabold shadow-sm mb-3"
                      style={{
                        backgroundColor: 'var(--ds-forest)',
                        color: 'var(--ds-gold-light)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                      aria-hidden="true"
                    >
                      SH
                    </div>
                    <p
                      className="text-lg sm:text-xl font-extrabold leading-tight"
                      style={{ color: 'var(--ds-charcoal)' }}
                    >
                      Shailja
                    </p>
                    <p
                      className="text-xs sm:text-sm font-bold mt-1"
                      style={{ color: 'var(--ds-forest)' }}
                    >
                      Managing Director &amp; Core Co-Founder
                    </p>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2.5">
                      <GraduationCap
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ds-forest)' }}
                        aria-hidden="true"
                      />
                      <span className="font-semibold">
                        B.Tech in Computer Science
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <HeartHandshake
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ds-gold-ink)' }}
                        aria-hidden="true"
                      />
                      <span className="font-semibold">
                        Trusted Inner-Circle Pillar of Founder
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 04 — MEMBER 03: SAHIL (Co-Founder)
           ==================================================================== */}
        <section
          id="member-sahil"
          aria-labelledby="sahil-heading"
          className="ds-section ds-section-sage"
          style={{ borderBottom: '1px solid var(--ds-border)' }}
        >
          <div className="ds-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 4 Cols: Sahil Co-Founder Spotlight Card */}
              <div data-team-anim="profile-card" className="lg:col-span-4">
                <div
                  className="rounded-2xl p-5 sm:p-6"
                  style={{
                    backgroundColor: 'var(--ds-white)',
                    border: '1px solid var(--ds-border)',
                    borderTop: '4px solid var(--ds-trust-blue)',
                    boxShadow: 'var(--ds-shadow-md)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className="text-xs font-extrabold uppercase tracking-widest"
                      style={{ color: 'var(--ds-trust-blue-ink)' }}
                    >
                      03 • Co-Founder
                    </span>
                    <span className="ds-badge ds-status-planned">
                      Co-Founder
                    </span>
                  </div>

                  <div
                    className="flex flex-col items-center justify-center text-center rounded-xl p-6 mb-5 aspect-[16/10] lg:aspect-[4/3]"
                    style={{
                      backgroundColor: 'var(--ds-ivory-soft)',
                      border: '1px dashed var(--ds-border-strong)',
                    }}
                  >
                    {/* Swap with authentic portrait <Image /> of Sahil when approved */}
                    <div
                      className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl text-xl sm:text-2xl font-extrabold shadow-sm mb-3"
                      style={{
                        backgroundColor: 'var(--ds-trust-blue-soft)',
                        color: 'var(--ds-trust-blue-ink)',
                        border: '1px solid var(--ds-status-info-border)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                      aria-hidden="true"
                    >
                      SA
                    </div>
                    <p
                      className="text-lg sm:text-xl font-extrabold leading-tight"
                      style={{ color: 'var(--ds-charcoal)' }}
                    >
                      Sahil
                    </p>
                    <p
                      className="text-xs sm:text-sm font-bold mt-1"
                      style={{ color: 'var(--ds-trust-blue-ink)' }}
                    >
                      Co-Founder — Platform &amp; Operations
                    </p>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center gap-2.5">
                      <GraduationCap
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ds-trust-blue-ink)' }}
                        aria-hidden="true"
                      />
                      <span
                        className="font-semibold"
                        style={{ color: 'var(--ds-charcoal)' }}
                      >
                        Pursuing B.Tech in Computer Science
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Code2
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--ds-forest)' }}
                        aria-hidden="true"
                      />
                      <span style={{ color: 'var(--ds-charcoal-muted)' }}>
                        Engineering &amp; Ground Readiness
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 8 Cols: Sahil Co-Founder Bio & Contributions */}
              <div data-team-anim="narrative" className="lg:col-span-8">
                <div className="ds-eyebrow mb-3">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Co-Founder Profile</span>
                </div>

                <h2
                  id="sahil-heading"
                  className="ds-h1 mb-4"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  Sahil —{' '}
                  <span style={{ color: 'var(--ds-forest)' }}>
                    Connecting Engineering &amp; Ground Operations.
                  </span>
                </h2>

                <div
                  className="rounded-xl p-5 sm:p-6 mb-6 space-y-3"
                  style={{
                    backgroundColor: 'var(--ds-white)',
                    border: '1px solid var(--ds-border)',
                  }}
                >
                  <p
                    className="text-sm sm:text-base leading-relaxed font-medium"
                    style={{ color: 'var(--ds-charcoal)' }}
                  >
                    Sahil is a <strong>Co-Founder</strong> at DharaSetu,
                    pursuing his <strong>B.Tech in Computer Science</strong>{' '}
                    alongside initiator Yug Mittal. He bridges software workflow
                    delivery with dependable field and operator coordination.
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--ds-charcoal-muted)' }}
                  >
                    Collaborating closely with Yug and Managing Director
                    Shailja, Sahil strengthens center testing, platform
                    improvements, Bharatpur readiness, and hands-on cohort
                    delivery.
                  </p>
                </div>

                <div
                  data-team-anim="stagger-group"
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  {SAHIL_CONTRIBUTIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <article
                        key={item.title}
                        data-team-anim="stagger-card"
                        className="ds-card-feature p-5"
                      >
                        <div className="flex flex-col items-start gap-3 mb-2">
                          <span
                            className="ds-icon-box ds-icon-box-blue"
                            aria-hidden="true"
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.9} />
                          </span>
                          <h3
                            className="text-base font-extrabold leading-snug"
                            style={{
                              color: 'var(--ds-charcoal)',
                              fontFamily: 'var(--ds-font-display)',
                            }}
                          >
                            {item.title}
                          </h3>
                        </div>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: 'var(--ds-charcoal-muted)' }}
                        >
                          {item.detail}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 05 — RECENT INTERNSHIP COHORT (~12 CANDIDATES)
           ==================================================================== */}
        <section
          id="team-internship"
          aria-labelledby="internship-heading"
          className="ds-section ds-section-white"
          style={{ borderBottom: '1px solid var(--ds-border)' }}
        >
          <div className="ds-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div data-team-anim="narrative" className="lg:col-span-5">
                <div className="ds-eyebrow mb-4">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Growing Builders Ecosystem</span>
                </div>

                <h2
                  id="internship-heading"
                  className="ds-h1 mb-4"
                  style={{ color: 'var(--ds-charcoal)' }}
                >
                  Mentoring Nearly{' '}
                  <span style={{ color: 'var(--ds-forest)' }}>
                    12 Internship Contributors.
                  </span>
                </h2>

                <p
                  className="ds-body mb-5"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Alongside the three core Computer Science co-founders,
                  DharaSetu recently provided hands-on internship opportunities
                  to nearly 12 candidates building real AgriTech skills.
                </p>

                <ul className="space-y-2.5 list-none p-0 text-sm">
                  {[
                    'Mentored directly by Yug Mittal, Shailja, and Sahil',
                    'Real engineering, UI/clarity, and Bharatpur pilot deliverables',
                  ].map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5"
                      style={{ color: 'var(--ds-charcoal)' }}
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 mt-0.5"
                        style={{ color: 'var(--ds-forest)' }}
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                data-team-anim="stagger-group"
                className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                {INTERNSHIP_FOCUS_AREAS.map((area) => (
                  <article
                    key={area.track}
                    data-team-anim="stagger-card"
                    className="ds-card-info p-5"
                  >
                    <span className="ds-badge ds-status-verified mb-2.5">
                      Cohort Track
                    </span>
                    <h3
                      className="text-base font-extrabold mb-2"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      {area.track}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--ds-charcoal-muted)' }}
                    >
                      {area.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 06 — TEAM COLLABORATION & CONNECT CTA
           ==================================================================== */}
        <section
          id="team-collaboration"
          aria-labelledby="team-collab-heading"
          className="ds-section ds-section-ivory"
        >
          <div className="ds-container">
            <div
              className="rounded-2xl p-6 sm:p-8 lg:p-10"
              style={{
                backgroundColor: 'var(--ds-forest)',
                color: 'var(--ds-ivory)',
                border: '1px solid rgba(212, 160, 23, 0.35)',
                boxShadow: 'var(--ds-shadow-lg)',
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="ds-eyebrow-dark mb-4">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Direct Co-Founder Access</span>
                  </div>

                  <h2
                    id="team-collab-heading"
                    className="ds-h1 mb-3"
                    style={{ color: 'var(--ds-white)' }}
                  >
                    Committed Co-Founders. Direct Accountability.
                  </h2>

                  <p
                    className="ds-body-lg mb-6"
                    style={{ color: 'rgba(245, 243, 234, 0.86)' }}
                  >
                    Rural centers, FPOs, institutions, and aspiring interns
                    collaborate directly with the team building DharaSetu.
                  </p>

                  <div className="ds-cta-group">
                    <InquiryModalButton
                      className="ds-btn ds-btn-gold ds-btn-lg"
                      category="Institutional / Ecosystem Inquiry"
                    >
                      <span>Connect With Our Team</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </InquiryModalButton>

                    <Link
                      href="/about"
                      className="ds-btn ds-btn-ghost-dark ds-btn-lg"
                    >
                      <span>About DharaSetu</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div
                    className="rounded-xl p-5 sm:p-6 space-y-3"
                    style={{
                      backgroundColor: 'rgba(17, 42, 31, 0.78)',
                      border: '1px solid rgba(245, 243, 234, 0.16)',
                    }}
                  >
                    <p
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: 'var(--ds-gold-light)' }}
                    >
                      Leadership Roster
                    </p>
                    <ul className="space-y-2 list-none p-0 text-sm">
                      <li style={{ color: 'var(--ds-ivory)' }}>
                        <strong>Yug Mittal:</strong> Initiator &amp; Founder
                        (B.Tech CS)
                      </li>
                      <li style={{ color: 'var(--ds-ivory)' }}>
                        <strong>Shailja:</strong> Managing Director &amp; Core
                        Co-Founder (B.Tech CS)
                      </li>
                      <li style={{ color: 'var(--ds-ivory)' }}>
                        <strong>Sahil:</strong> Co-Founder (B.Tech CS)
                      </li>
                      <li style={{ color: 'var(--ds-ivory)' }}>
                        <strong>Internships:</strong> Nearly 12 Mentored
                        Candidates
                      </li>
                    </ul>
                    <div className="pt-3 border-t border-[rgba(245,243,234,0.12)]">
                      <a
                        href="tel:+918619152422"
                        className="inline-flex items-center gap-2 text-sm font-bold no-underline text-[#D4A017] hover:underline"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>+91 8619152422 (Bharatpur Desk)</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </TeamMotionEnhancer>
    </PublicPageChrome>
  );
}
