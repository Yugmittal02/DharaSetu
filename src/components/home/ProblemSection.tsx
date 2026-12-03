import Image from 'next/image';
import {
  ArrowDown,
  Compass,
  FileCheck2,
  FolderSearch,
  Wifi,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import problemFarmPhoto from '../../../public/images/problem-rural-farm.jpg';

const CHALLENGES = [
  {
    number: '01',
    title: 'Fragmented Farmer Information',
    description:
      'Farmer-related information can be spread across different records and service providers, making access and coordination difficult.',
    icon: FolderSearch,
  },
  {
    number: '02',
    title: 'Repeated Documentation and Verification',
    description:
      'Farmers may need to provide similar information repeatedly when interacting with different services.',
    icon: FileCheck2,
  },
  {
    number: '03',
    title: 'Limited Access to Relevant Services',
    description:
      'Accessing agricultural information and relevant services may require additional coordination and local assistance.',
    icon: Compass,
  },
  {
    number: '04',
    title: 'Rural Connectivity and Digital Literacy Barriers',
    description:
      'Digital services are not equally accessible to every rural user.',
    icon: Wifi,
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="ds-section ds-section-white"
      style={{ borderBottom: '1px solid var(--ds-border)' }}
    >
      <div className="ds-container">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* LEFT COLUMN: Editorial Headline + Authentic Rural Photography */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="ds-eyebrow mb-4 self-start">
                <span>Problem &amp; Opportunity</span>
              </div>

              <h2
                id="problem-heading"
                className="ds-h1 mb-4"
                style={{ color: 'var(--ds-charcoal)' }}
              >
                Agriculture Has Changed.{' '}
                <span style={{ color: 'var(--ds-forest)' }}>
                  Access Should Too.
                </span>
              </h2>

              <hr className="ds-divider-gold mb-5" />

              <p
                className="ds-body mb-7"
                style={{ color: 'var(--ds-charcoal-muted)' }}
              >
                Digital agricultural systems work best when farmers can navigate
                them without repeated paperwork, travel, or technical hurdles.
              </p>

              <figure className="ds-media-frame relative aspect-[4/3] w-full">
                <Image
                  src={problemFarmPhoto}
                  alt="Indian farmer standing beside green wheat and blooming mustard fields along a village path in Rajasthan holding folded records"
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="ds-media-img object-cover object-center"
                />
              </figure>
              <figcaption
                className="ds-caption mt-2.5"
                style={{ color: 'var(--ds-charcoal-subtle)' }}
              >
                Bridging field-level agricultural reality with organized local
                support.
              </figcaption>
            </div>

            {/* RIGHT COLUMN: 4 Editorial Challenge Rows */}
            <div className="lg:col-span-7 flex flex-col">
              <div
                className="divide-y"
                style={{ borderColor: 'var(--ds-border)' }}
              >
                {CHALLENGES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.number}
                      className={`flex items-start gap-4 sm:gap-5 py-6 ${
                        idx === 0 ? 'lg:pt-2' : ''
                      }`}
                      style={{ borderColor: 'var(--ds-border)' }}
                    >
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <span
                          className="text-xs font-bold tracking-wider"
                          style={{
                            color: 'var(--ds-gold-ink)',
                            fontFamily: 'var(--ds-font-display)',
                          }}
                        >
                          {item.number}
                        </span>
                        <span
                          className="ds-icon-box ds-icon-box-sage"
                          aria-hidden="true"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.85} />
                        </span>
                      </div>

                      <div className="min-w-0 pt-0.5">
                        <h3
                          className="ds-h3 mb-2"
                          style={{ color: 'var(--ds-charcoal)' }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="ds-body-sm leading-relaxed"
                          style={{ color: 'var(--ds-charcoal-muted)' }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Transition Statement */}
              <div className="ds-quote-panel mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-1"
                    style={{ color: 'var(--ds-gold-ink)' }}
                  >
                    The Opportunity Ahead
                  </p>
                  <p
                    className="text-base sm:text-lg font-extrabold leading-snug"
                    style={{
                      color: 'var(--ds-forest)',
                      fontFamily: 'var(--ds-font-display)',
                    }}
                  >
                    One Connected Access Layer. Multiple Agricultural
                    Opportunities.
                  </p>
                </div>

                <a
                  href="#solution"
                  className="ds-btn ds-btn-secondary ds-btn-sm shrink-0"
                >
                  <span>Explore Solution</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
