import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { Playfair_Display } from 'next/font/google';
import {
  ArrowRight,
  Compass,
  Eye,
  Leaf,
  MapPin,
  Sprout,
  Wheat,
} from 'lucide-react';
import {
  InquiryModalButton,
  PublicPageChrome,
} from '@/components/public/PublicPageChrome';
import TeamMotionEnhancer from '@/components/team/TeamMotionEnhancer';
import JsonLd from '@/components/seo/JsonLd';
import {
  buildBreadcrumbSchema,
  createPageMetadata,
  ORG_ID,
  SITE_URL,
} from '@/lib/seo';
import bharatpurLandscape from '../../../public/images/bharatpur-landscape.jpg';
import yugPortrait from '../../../public/images/team/yug-mittal.jpg';
import shailjaPortrait from '../../../public/images/team/shailja-jha.jpg';
import sahilPortrait from '../../../public/images/team/sahil-saini.jpg';

const teamSerif = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-team-serif',
  display: 'swap',
});

export const metadata: Metadata = createPageMetadata({
  title: 'Our Team | Leadership & Core Co-Founders',
  description:
    'Meet the founder-led team behind DharaSetu in Bharatpur, Rajasthan: Yug Mittal (Initiator & Founder), Shailja Jha (Managing Director & Core Co-Founder), and Sahil Saini (Co-Founder — Platform & Operations).',
  path: '/team',
  ogDescription:
    'A founder-led team connecting farmer workflows, trusted local networks, and accessible agricultural technology from Bharatpur, Rajasthan.',
});

interface TeamCardProfile {
  id: string;
  name: string;
  designation: string;
  description: string;
  pillarTag: string;
  photo: StaticImageData;
  photoAlt: string;
  cropStyle: React.CSSProperties;
  backdropColor: string;
  badgeType: 'fields' | 'leaf' | 'sprout';
}

const TEAM_MEMBERS: TeamCardProfile[] = [
  {
    id: 'member-yug',
    name: 'Yug Mittal',
    designation: 'Initiator & Founder',
    description:
      'Rooted in Bharatpur, Rajasthan, Yug initiated DharaSetu to bridge rural digital access gaps—replacing scattered portal friction with assisted village desks and consent-first farmer records.',
    pillarTag: 'Rural Access & Strategy',
    photo: yugPortrait,
    photoAlt:
      'Portrait of Yug Mittal, Initiator and Founder of DharaSetu, wearing black-framed glasses, a grey shirt, and a dark waistcoat',
    cropStyle: { objectPosition: '50% 18%' },
    backdropColor: '#E5E3DD',
    badgeType: 'fields',
  },
  {
    id: 'member-shailja',
    name: 'Shailja Jha',
    designation: 'Managing Director & Core Co-Founder',
    description:
      'Combining executive stewardship with deep community focus, Shailja leads grassroots outreach, institutional alignment, and partner trust across Bharatpur’s rural ecosystem.',
    pillarTag: 'Stewardship & Growth',
    photo: shailjaPortrait,
    photoAlt:
      'Portrait of Shailja Jha, Managing Director and Core Co-Founder of DharaSetu, wearing a black shirt against the DharaSetu backdrop',
    cropStyle: { objectPosition: '54% 14%' },
    backdropColor: '#EFECE2',
    badgeType: 'leaf',
  },
  {
    id: 'member-sahil',
    name: 'Sahil Saini',
    designation: 'Co-Founder — Platform & Operations',
    description:
      'Sahil drives product engineering, assisted center workflows, and operational readiness so rural service desks run reliably for farmers at the last mile.',
    pillarTag: 'Platform & Operations',
    photo: sahilPortrait,
    photoAlt:
      'Portrait of Sahil Saini, Co-Founder for Platform and Operations at DharaSetu, wearing an olive-green shirt',
    // Original photo is three-quarter length; CSS shoulders-up framing preserves face, collar, and natural proportions.
    cropStyle: {
      objectPosition: '48% 12%',
      transform: 'scale(1.52)',
      transformOrigin: '48% 7%',
    },
    backdropColor: '#E9E6DC',
    badgeType: 'sprout',
  },
];

const SERIF_FONT_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-team-serif), Georgia, "Times New Roman", serif',
};

function CardCrestIcon({ type }: { type: TeamCardProfile['badgeType'] }) {
  if (type === 'fields') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
      >
        <path
          d="M3 16c4-3 8-4 18-3M3 20c5-3 10-4 18-2"
          stroke="#123F2D"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M12 12V6m0 0c-2 0-4-1.2-4.5-3 2-.2 3.8.8 4.5 3zm0 0c2 0 4-1.2 4.5-3-2-.2-3.8.8-4.5 3z"
          stroke="#6B8E68"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === 'leaf') {
    return <Leaf className="h-5 w-5 text-[#123F2D]" aria-hidden="true" strokeWidth={1.8} />;
  }
  return <Sprout className="h-5 w-5 text-[#123F2D]" aria-hidden="true" strokeWidth={1.8} />;
}

export default function TeamPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Our Team', path: '/team' },
      ]),
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/team#webpage`,
        url: `${SITE_URL}/team`,
        name: 'Our Team | Leadership & Core Co-Founders | DharaSetu',
        description:
          'Leadership and co-founders building DharaSetu’s rural digital agriculture access layer in Bharatpur, Rajasthan.',
        about: { '@id': ORG_ID },
        mainEntity: TEAM_MEMBERS.map((member) => ({
          '@type': 'Person',
          name: member.name,
          jobTitle: member.designation,
          description: member.description,
          image: `${SITE_URL}/images/team/${
            member.id === 'member-yug'
              ? 'yug-mittal.jpg'
              : member.id === 'member-shailja'
              ? 'shailja-jha.jpg'
              : 'sahil-saini.jpg'
          }`,
          url: `${SITE_URL}/team#${member.id}`,
          worksFor: { '@id': ORG_ID },
        })),
        inLanguage: 'en-IN',
      },
    ],
  };

  return (
    <PublicPageChrome defaultModalCategory="Institutional / Ecosystem Inquiry">
      <JsonLd data={structuredData} />
      <div
        className={`${teamSerif.variable} relative w-full overflow-x-clip`}
        style={{ backgroundColor: '#F7F2E6', color: '#343A35' }}
      >
        {/* Subtle Ambient Botanical Watermark Silhouettes Along Outer Margins */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 480"
          fill="none"
          className="pointer-events-none select-none absolute top-72 -left-10 hidden xl:block w-52 opacity-[0.14]"
        >
          <path
            d="M34 450 C 48 330, 74 210, 126 60"
            stroke="#6B8E68"
            strokeWidth="1.6"
          />
          <path
            d="M72 260 C 32 246, 16 218, 22 184 C 54 192, 74 222, 72 260 Z"
            fill="#DCE4CA"
            stroke="#6B8E68"
            strokeWidth="1.2"
          />
          <path
            d="M94 180 C 134 176, 162 152, 166 118 C 132 120, 102 146, 94 180 Z"
            fill="#E7DFC5"
            stroke="#D4A017"
            strokeWidth="1.2"
          />
          <path
            d="M54 352 C 94 344, 126 318, 134 282 C 96 286, 66 316, 54 352 Z"
            fill="#DCE4CA"
            stroke="#6B8E68"
            strokeWidth="1.2"
          />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 220 480"
          fill="none"
          className="pointer-events-none select-none absolute top-96 -right-8 hidden xl:block w-52 opacity-[0.14]"
        >
          <path
            d="M186 450 C 164 320, 134 195, 92 48"
            stroke="#D4A017"
            strokeWidth="1.5"
          />
          <path
            d="M142 232 C 180 218, 198 188, 194 152 C 160 162, 140 194, 142 232 Z"
            fill="#E7DFC5"
            stroke="#D4A017"
            strokeWidth="1.2"
          />
          <path
            d="M118 148 C 80 144, 54 118, 50 84 C 84 88, 110 114, 118 148 Z"
            fill="#DCE4CA"
            stroke="#6B8E68"
            strokeWidth="1.2"
          />
        </svg>

        <TeamMotionEnhancer>
          {/* ====================================================================
              SECTION 01 — EDITORIAL SPLIT HERO WITH CURVED BHARATPUR LANDSCAPE
             ==================================================================== */}
          <section
            id="team-hero"
            aria-labelledby="team-hero-heading"
            className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
          >
            <div className="ds-container relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left 5 Cols: Editorial Headline */}
                <div className="lg:col-span-5">
                  <div
                    data-team-anim="hero-item"
                    className="inline-flex items-center gap-3 mb-4"
                  >
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-8 rounded-full"
                      style={{ backgroundColor: '#D4A017' }}
                    />
                    <span
                      className="text-xs font-extrabold uppercase tracking-[0.2em]"
                      style={{ color: '#1B4332' }}
                    >
                      Our Team
                    </span>
                  </div>

                  <h1
                    id="team-hero-heading"
                    data-team-anim="hero-item"
                    className="text-[2.4rem] sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-[-0.02em] mb-5"
                    style={{ color: '#123F2D', ...SERIF_FONT_STYLE }}
                  >
                    The people building rural access.
                  </h1>

                  <p
                    data-team-anim="hero-item"
                    className="text-base sm:text-[17px] leading-[1.7] max-w-md"
                    style={{ color: '#343A35' }}
                  >
                    A founder-led team connecting farmer workflows, trusted local
                    networks, and accessible agricultural technology.
                  </p>
                </div>

                {/* Right 7 Cols: Sweeping Curved Bharatpur Photo + Dark Forest Map Overlay */}
                <div data-team-anim="hero-item" className="lg:col-span-7">
                  <div className="relative mx-auto max-w-2xl lg:max-w-none py-2 sm:py-3">
                    {/* Thin Gold Curved Outer Arc */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 680 390"
                      fill="none"
                      className="pointer-events-none absolute -top-3 -left-3 h-[calc(100%+20px)] w-[calc(100%+20px)]"
                    >
                      <path
                        d="M110 84 C 195 16, 385 -4, 595 28"
                        stroke="#D4A017"
                        strokeWidth="1.25"
                        strokeOpacity="0.65"
                      />
                    </svg>

                    {/* Organic Curved Agricultural Showcase Frame */}
                    <div
                      className="relative aspect-[16/10] sm:aspect-[17/10] w-full overflow-hidden shadow-[0_22px_52px_-18px_rgba(18,63,45,0.26)]"
                      style={{
                        borderRadius: '11rem 2rem 5rem 1.75rem / 9rem 2rem 3.5rem 1.75rem',
                        border: '1.5px solid rgba(212, 160, 23, 0.45)',
                      }}
                    >
                      <Image
                        src={bharatpurLandscape}
                        alt="Sunlit green agricultural fields in Bharatpur, Rajasthan"
                        fill
                        priority
                        placeholder="blur"
                        sizes="(max-width: 1023px) 100vw, 56vw"
                        className="object-cover object-center"
                      />

                      {/* Warm Natural Left Shading + Angled Dark Forest-Green Right Region */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(125deg, rgba(18, 63, 45, 0.06) 0%, rgba(18, 63, 45, 0.18) 46%, rgba(18, 63, 45, 0.78) 68%, rgba(15, 50, 36, 0.9) 100%)',
                        }}
                      />

                      {/* Dashed District Map Contour & Bharatpur Pin inside Dark Forest Wedge */}
                      <div className="absolute inset-y-0 right-0 w-[56%] sm:w-[48%] flex flex-col items-center justify-center p-4 sm:p-6 pointer-events-none">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 260 200"
                          fill="none"
                          className="w-full max-w-[230px] h-auto"
                        >
                          <path
                            d="M42 108 L68 74 L92 52 L134 38 L168 54 L204 44 L224 76 L208 112 L220 144 L184 166 L142 152 L114 168 L74 148 L48 136 Z"
                            fill="rgba(248, 243, 232, 0.08)"
                            stroke="rgba(248, 243, 232, 0.65)"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M84 102 L122 84 L164 96 L186 124"
                            stroke="rgba(212, 160, 23, 0.45)"
                            strokeWidth="1"
                            strokeDasharray="3 3"
                          />
                        </svg>

                        {/* Pin & Bharatpur Label Centered in Map Silhouette */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-full mb-1 shadow-md"
                            style={{
                              backgroundColor: 'rgba(212, 160, 23, 0.22)',
                              border: '1px solid rgba(243, 228, 178, 0.6)',
                            }}
                          >
                            <MapPin
                              className="h-4 w-4"
                              style={{ color: '#D4A017' }}
                              aria-hidden="true"
                            />
                          </span>
                          <span
                            className="text-base sm:text-lg font-bold tracking-wide"
                            style={{ color: '#F8F3E8', ...SERIF_FONT_STYLE }}
                          >
                            Bharatpur
                          </span>
                          <span
                            className="text-[10px] font-semibold uppercase tracking-[0.18em]"
                            style={{ color: 'rgba(243, 228, 178, 0.85)' }}
                          >
                            Rajasthan, India
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Organic Forest Leaf Crest Overlapping Bottom-Right Edge */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 110 88"
                      fill="none"
                      className="pointer-events-none absolute -bottom-3 right-3 sm:right-6 z-20 h-14 w-16 sm:h-16 sm:w-20"
                    >
                      <path
                        d="M96 14 C 52 16, 22 40, 14 76 C 54 74, 86 50, 96 14 Z"
                        fill="#123F2D"
                        stroke="#F7F2E6"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M16 74 C 42 52, 68 34, 94 16"
                        stroke="#D4A017"
                        strokeWidth="1.4"
                      />
                      <path
                        d="M98 48 C 74 52, 58 66, 54 84 C 78 82, 94 68, 98 48 Z"
                        fill="#DCE4CA"
                        stroke="#6B8E68"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              SECTION 02 — THREE CORE LEADERSHIP PORTRAIT CARDS
             ==================================================================== */}
          <section
            id="leadership-roster"
            aria-label="DharaSetu Leadership"
            className="pb-12 sm:pb-16"
          >
            <div className="ds-container relative z-10">
              <div
                data-team-anim="stagger-group"
                className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch"
              >
                {TEAM_MEMBERS.map((member) => (
                  <article
                    key={member.id}
                    id={member.id}
                    data-team-anim="stagger-item"
                    className="group flex flex-col justify-between rounded-[26px] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1"
                    style={{
                      backgroundColor: '#FCF9F0',
                      border: '1px solid #E5DEC9',
                      boxShadow: '0 16px 38px -18px rgba(18, 63, 45, 0.14)',
                    }}
                  >
                    <div>
                      {/* Rounded Portrait Inset */}
                      <div
                        className="relative aspect-[4/4.2] w-full rounded-[20px] overflow-hidden"
                        style={{
                          backgroundColor: member.backdropColor,
                          border: '1px solid rgba(212, 160, 23, 0.35)',
                        }}
                      >
                        <Image
                          src={member.photo}
                          alt={member.photoAlt}
                          fill
                          sizes="(max-width: 767px) 92vw, 30vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          style={member.cropStyle}
                        />
                      </div>

                      {/* Overlapping Circular Crest Badge on Left Seam */}
                      <div className="relative z-10 -mt-6 ml-3.5 mb-3 flex items-center justify-between pr-2">
                        <span
                          className="flex h-12 w-12 items-center justify-center rounded-full shadow-sm"
                          style={{
                            backgroundColor: '#FCF9F0',
                            border: '1.5px solid #E2D9BE',
                          }}
                        >
                          <CardCrestIcon type={member.badgeType} />
                        </span>

                        <span
                          className="rounded-full px-3 py-1 text-[11px] font-bold tracking-wide"
                          style={{
                            backgroundColor: '#EDF0DC',
                            color: '#123F2D',
                            border: '1px solid rgba(27, 67, 50, 0.12)',
                          }}
                        >
                          {member.pillarTag}
                        </span>
                      </div>

                      {/* Card Typography */}
                      <div className="px-2 pb-4">
                        <h2
                          className="text-2xl sm:text-[1.7rem] font-bold leading-tight tracking-[-0.015em]"
                          style={{ color: '#123F2D', ...SERIF_FONT_STYLE }}
                        >
                          {member.name}
                        </h2>

                        <p
                          className="mt-1 text-sm font-bold"
                          style={{ color: '#B4820C' }}
                        >
                          {member.designation}
                        </p>

                        <p
                          className="mt-3 text-sm leading-[1.68]"
                          style={{ color: '#343A35' }}
                        >
                          {member.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ====================================================================
              SECTION 03 — OUR MISSION & OUR VISION SAGE PANEL
             ==================================================================== */}
          <section
            id="team-mission-vision"
            aria-labelledby="team-mission-heading"
            className="pb-10 sm:pb-12"
          >
            <div className="ds-container relative z-10">
              <div
                data-team-anim="reveal"
                className="relative overflow-hidden rounded-[26px]"
                style={{
                  backgroundColor: '#EDF0DC',
                  border: '1px solid rgba(27, 67, 50, 0.14)',
                  boxShadow: '0 14px 36px -18px rgba(18, 63, 45, 0.12)',
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 items-stretch relative z-10">
                  {/* Left 7 Cols: Our Mission */}
                  <div className="md:col-span-7 p-7 sm:p-9 lg:p-11 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2.5 mb-3">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: '#FCF9F0',
                            border: '1px solid rgba(212, 160, 23, 0.5)',
                          }}
                          aria-hidden="true"
                        >
                          <Compass className="h-3.5 w-3.5 text-[#123F2D]" />
                        </span>
                        <span
                          className="text-xs font-extrabold uppercase tracking-[0.16em]"
                          style={{ color: '#1B4332' }}
                        >
                          Our Mission
                        </span>
                      </div>

                      <h2
                        id="team-mission-heading"
                        className="text-2xl sm:text-3xl lg:text-[2.2rem] font-bold leading-[1.15] mb-3.5"
                        style={{ color: '#123F2D', ...SERIF_FONT_STYLE }}
                      >
                        Empowering Farmers.
                        <br />
                        Building a Better Tomorrow.
                      </h2>

                      <p
                        className="text-sm sm:text-base leading-[1.7] max-w-xl mb-6"
                        style={{ color: '#343A35' }}
                      >
                        Through technology, trust, and innovation, we aim to
                        bridge the gap between farmers and modern opportunities
                        — for a prosperous Bharat.
                      </p>
                    </div>

                    <div>
                      <Link
                        href="/about"
                        className="inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-sm font-bold no-underline transition-colors hover:bg-[#1B4332]"
                        style={{
                          backgroundColor: '#123F2D',
                          color: '#F8F3E8',
                        }}
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Right 5 Cols: Our Vision + Flush Bottom Countryside Illustration */}
                  <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-[rgba(27,67,50,0.14)] flex flex-col justify-between">
                    <div className="px-7 pt-7 sm:px-9 sm:pt-9 lg:px-10 lg:pt-11 pb-2">
                      <div className="inline-flex items-center gap-2.5 mb-3">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: '#FCF9F0',
                            border: '1px solid rgba(212, 160, 23, 0.5)',
                          }}
                          aria-hidden="true"
                        >
                          <Eye className="h-3.5 w-3.5 text-[#123F2D]" />
                        </span>
                        <span
                          className="text-xs font-extrabold uppercase tracking-[0.16em]"
                          style={{ color: '#1B4332' }}
                        >
                          Our Vision
                        </span>
                      </div>

                      <h3
                        className="text-xl sm:text-2xl font-bold leading-snug"
                        style={{ color: '#123F2D', ...SERIF_FONT_STYLE }}
                      >
                        A digitally empowered and prosperous rural India.
                      </h3>
                    </div>

                    {/* Flush Bottom-Right Farmhouse, Rising Sun & Agricultural Terraces */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 420 150"
                      preserveAspectRatio="xMidYMax slice"
                      fill="none"
                      className="w-full h-auto block mt-2"
                    >
                      <defs>
                        <radialGradient id="teamVisionSun" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#E9C767" stopOpacity="0.92" />
                          <stop offset="55%" stopColor="#F3E4B2" stopOpacity="0.48" />
                          <stop offset="100%" stopColor="#EDF0DC" stopOpacity="0" />
                        </radialGradient>
                      </defs>
                      {/* Warm Sun Glow */}
                      <circle cx="342" cy="54" r="58" fill="url(#teamVisionSun)" />
                      <circle cx="342" cy="54" r="21" fill="#E8BE54" fillOpacity="0.78" />
                      {/* Distant Ridge */}
                      <path
                        d="M0 98 Q 92 70, 195 92 T 420 76 L420 150 L0 150 Z"
                        fill="#E0E7CD"
                      />
                      {/* Mid Agricultural Hills */}
                      <path
                        d="M0 112 Q 118 82, 245 108 T 420 96 L420 150 L0 150 Z"
                        fill="#D5DFBF"
                      />
                      {/* Foreground Field Terraces */}
                      <path
                        d="M0 128 Q 140 100, 290 124 T 420 114 L420 150 L0 150 Z"
                        fill="#C8D6AC"
                      />
                      {/* Cultivated Furrow Curves */}
                      <path
                        d="M16 142 Q 150 112, 310 138"
                        stroke="#6B8E68"
                        strokeOpacity="0.55"
                        strokeWidth="1.25"
                      />
                      <path
                        d="M72 148 Q 210 120, 396 144"
                        stroke="#6B8E68"
                        strokeOpacity="0.48"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M150 150 Q 268 128, 415 148"
                        stroke="#D4A017"
                        strokeOpacity="0.32"
                        strokeWidth="1"
                      />
                      {/* Farmhouse Trees */}
                      <line
                        x1="108"
                        y1="100"
                        x2="108"
                        y2="78"
                        stroke="#1B4332"
                        strokeWidth="1.6"
                      />
                      <circle
                        cx="108"
                        cy="72"
                        r="13"
                        fill="#A7BF98"
                        stroke="#1B4332"
                        strokeWidth="1.25"
                      />
                      <circle
                        cx="124"
                        cy="80"
                        r="9"
                        fill="#B8CCA8"
                        stroke="#1B4332"
                        strokeWidth="1.1"
                      />
                      {/* Village Farmhouse */}
                      <path
                        d="M222 104 V82 L248 66 L274 82 V104 Z"
                        fill="#FAF7EF"
                        stroke="#123F2D"
                        strokeWidth="1.45"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M216 84 L248 65 L280 84"
                        stroke="#123F2D"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect
                        x="242"
                        y="89"
                        width="12"
                        height="15"
                        fill="#6B8E68"
                        stroke="#123F2D"
                        strokeWidth="1.15"
                      />
                      <rect
                        x="259"
                        y="88"
                        width="8"
                        height="8"
                        fill="#F3E4B2"
                        stroke="#123F2D"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              SECTION 04 — SLEEK FOREST-GREEN CTA BANNER ABOVE FOOTER
             ==================================================================== */}
          <section
            id="team-collaboration"
            aria-labelledby="team-collab-heading"
            className="pb-12 sm:pb-16"
          >
            <div className="ds-container relative z-10">
              <div
                data-team-anim="reveal"
                className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-[20px] px-6 py-5 sm:px-8 sm:py-6"
                style={{
                  backgroundColor: '#123F2D',
                  border: '1px solid rgba(212, 160, 23, 0.35)',
                  boxShadow: '0 18px 40px -18px rgba(18, 63, 45, 0.32)',
                }}
              >
                {/* Left: Botanical Emblem + Vertical Divider + Headline */}
                <div className="flex items-center gap-4 sm:gap-5">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'rgba(248, 243, 232, 0.08)',
                      border: '1px solid rgba(212, 160, 23, 0.32)',
                    }}
                  >
                    <Wheat className="h-5 w-5 text-[#A7C98F]" />
                  </span>

                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-8 w-px"
                    style={{ backgroundColor: 'rgba(248, 243, 232, 0.2)' }}
                  />

                  <h2
                    id="team-collab-heading"
                    className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold leading-snug"
                    style={{ color: '#F8F3E8', ...SERIF_FONT_STYLE }}
                  >
                    Committed co-founders. Direct accountability.
                  </h2>
                </div>

                {/* Right: Gold Pill CTA Button */}
                <div className="shrink-0 w-full md:w-auto">
                  <InquiryModalButton
                    className="ds-btn ds-btn-gold w-full md:w-auto justify-center !rounded-full !px-6"
                    category="Institutional / Ecosystem Inquiry"
                  >
                    <span>Connect With Our Team</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </InquiryModalButton>
                </div>
              </div>
            </div>
          </section>
        </TeamMotionEnhancer>
      </div>
    </PublicPageChrome>
  );
}
