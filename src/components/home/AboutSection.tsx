import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Eye,
  Handshake,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Smartphone,
  Target,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import agriculturalPhoto from '../../../public/images/problem-rural-farm.jpg';

const CORE_VALUES = [
  {
    title: 'Farmer First',
    description:
      'Every workflow begins with practical farmer benefit—keeping access free and understandable at the village level.',
    icon: HeartHandshake,
    tintClass: 'ds-icon-box',
  },
  {
    title: 'Trust & Transparency',
    description:
      'Explicit farmer consent, clear boundaries, and honest communication around what is operational versus planned.',
    icon: ShieldCheck,
    tintClass: 'ds-icon-box ds-icon-box-sage',
  },
  {
    title: 'Accessible Technology',
    description:
      'Simple, assisted digital workflows built around rural connectivity constraints rather than assuming smartphone self-service.',
    icon: Smartphone,
    tintClass: 'ds-icon-box ds-icon-box-blue',
  },
  {
    title: 'Local Collaboration',
    description:
      'Working alongside village service centers, FPOs, and ecosystem partners rather than replacing local human relationships.',
    icon: Handshake,
    tintClass: 'ds-icon-box ds-icon-box-gold',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="ds-section ds-section-white"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          {/* Asymmetrical Editorial Header + Feature Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 lg:mb-14">
            {/* Left 7 Columns: Headline & Company Introduction */}
            <div className="lg:col-span-7">
              <div className="ds-eyebrow mb-4">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>About DharaSetu</span>
              </div>

              <h2
                id="about-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Rooted in Bharatpur.{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Built for Rural India.
                </span>
              </h2>

              <p
                className="ds-body-lg mb-5 max-w-2xl"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                DharaSetu is building a connected agricultural access ecosystem
                that brings farmers, local networks and relevant agricultural
                services closer through technology and human-centered
                assistance.
              </p>

              <hr className="ds-divider-gold mb-5" />

              <div className="space-y-3.5 max-w-2xl">
                <p
                  className="ds-body"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Originating in Bharatpur, Rajasthan, DharaSetu addresses a
                  practical ground reality: digital agricultural tools create
                  value only when farmers can reach and navigate them without
                  confusion. Through structured farmer profiles and nearby
                  assisted centers, rural households gain an organized pathway
                  to relevant agricultural support.
                </p>
                <p
                  className="ds-body"
                  style={{ color: 'var(--ds-charcoal-muted)' }}
                >
                  Over time, DharaSetu aims to connect local village service
                  points, Farmer Producer Organizations (FPOs), and external
                  institutional partners on a transparent, consent-aware rural
                  infrastructure layer—starting village by village.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-6">
                <Link href="/about" className="ds-btn ds-btn-secondary ds-btn-sm">
                  <span>About DharaSetu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/team"
                  className="inline-flex items-center gap-1.5 text-sm font-bold no-underline hover:underline"
                  style={{ color: 'var(--ds-forest)' }}
                >
                  <span>Meet Our Leadership Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right 5 Columns: Authentic Agricultural Frame */}
            <div className="lg:col-span-5">
              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={agriculturalPhoto}
                  alt="Rural Rajasthan agricultural landscape showing active farmland at sunrise in Bharatpur"
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="ds-media-img object-cover object-center"
                />
                <figcaption
                  className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl px-4 py-2.5 shadow-md backdrop-blur-md flex items-center justify-between gap-2"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.94)',
                    border: '1px solid var(--ds-border)',
                  }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--ds-forest)' }}
                      aria-hidden="true"
                    />
                    <span
                      className="text-xs font-bold truncate"
                      style={{
                        color: 'var(--ds-charcoal)',
                        fontFamily: 'var(--ds-font-display)',
                      }}
                    >
                      Bharatpur, Rajasthan, India
                    </span>
                  </div>
                  <span
                    className="ds-hindi text-xs font-bold shrink-0"
                    style={{ color: 'var(--ds-gold-ink)' }}
                  >
                    ज़मीन से समृद्धि तक
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Mission & Vision Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 lg:mb-12">
            <article
              className="rounded-2xl p-6 sm:p-7"
              style={{
                backgroundColor: 'var(--ds-ivory)',
                border: '1px solid var(--ds-border)',
                borderLeft: '4px solid var(--ds-forest)',
              }}
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span className="ds-icon-box" aria-hidden="true">
                  <Target className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span
                  className="text-xs font-extrabold uppercase tracking-wider"
                  style={{
                    color: 'var(--ds-forest)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  Our Mission
                </span>
              </div>
              <p
                className="text-base sm:text-lg font-bold leading-relaxed"
                style={{
                  color: 'var(--ds-charcoal)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                To make relevant agricultural information and services more
                accessible to farmers through trusted local networks and
                responsible technology.
              </p>
            </article>

            <article
              className="rounded-2xl p-6 sm:p-7"
              style={{
                backgroundColor: 'var(--ds-ivory)',
                border: '1px solid var(--ds-border)',
                borderLeft: '4px solid var(--ds-gold)',
              }}
            >
              <div className="flex items-center gap-2.5 mb-3">
                <span className="ds-icon-box ds-icon-box-gold" aria-hidden="true">
                  <Eye className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span
                  className="text-xs font-extrabold uppercase tracking-wider"
                  style={{
                    color: 'var(--ds-gold-ink)',
                    fontFamily: 'var(--ds-font-display)',
                  }}
                >
                  Our Vision
                </span>
              </div>
              <p
                className="text-base sm:text-lg font-bold leading-relaxed"
                style={{
                  color: 'var(--ds-charcoal)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                To build a connected rural agricultural ecosystem where every
                farmer can access meaningful opportunities with greater clarity
                and convenience.
              </p>
            </article>
          </div>

          {/* Four Core Values */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h3
                className="text-sm font-extrabold uppercase tracking-wider"
                style={{
                  color: 'var(--ds-charcoal-subtle)',
                  fontFamily: 'var(--ds-font-display)',
                }}
              >
                Guiding Operating Values
              </h3>
              <span
                className="text-xs font-medium"
                style={{ color: 'var(--ds-charcoal-subtle)' }}
              >
                Free for Farmers • No Product Sales • No Direct Lending
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CORE_VALUES.map((value) => {
                const Icon = value.icon;
                return (
                  <article
                    key={value.title}
                    className="ds-card-feature p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span
                        className={`${value.tintClass} mb-4`}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <h4
                        className="text-base font-extrabold mb-2"
                        style={{
                          color: 'var(--ds-charcoal)',
                          fontFamily: 'var(--ds-font-display)',
                        }}
                      >
                        {value.title}
                      </h4>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--ds-charcoal-muted)' }}
                      >
                        {value.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
