import type { Metadata } from 'next';

export const SITE_URL = 'https://www.dharasetu.in';
export const SITE_NAME = 'DharaSetu';
export const SITE_ALTERNATE_NAME = 'धारासेतु';
export const SITE_TAGLINE = 'Zameen Se Samriddhi Tak';
export const SITE_TAGLINE_HI = 'ज़मीन से समृद्धि तक';
export const SITE_PHONE = '+91-8619152422';
export const SITE_PHONE_DISPLAY = '+91 8619152422';
export const SITE_DESCRIPTION =
  'DharaSetu is a rural-first digital agriculture platform connecting farmers in Bharatpur, Rajasthan with structured Kisan profiles, local assisted centers, and agricultural service workflows.';

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'DharaSetu — Rural Access Layer for Digital Agriculture in Bharatpur, Rajasthan',
} as const;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: 'website' | 'article';
  keywords?: string[];
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

/**
 * Generates consistent, complete Next.js Metadata across every public route.
 * Explicitly populates openGraph.images and twitter metadata because Next.js
 * shallow-merges openGraph/twitter objects rather than deep-merging them.
 */
export function createPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  ogType = 'website',
  keywords,
  absoluteTitle = false,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle = absoluteTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const resolvedOgTitle = ogTitle ?? fullTitle;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: ogType,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [DEFAULT_OG_IMAGE.url],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            noarchive: true,
            nosnippet: true,
          },
        }
      : {}),
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => {
      const normalized = item.path === '/' ? '' : item.path.startsWith('/') ? item.path : `/${item.path}`;
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: `${SITE_URL}${normalized}`,
      };
    }),
  };
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function buildFaqSchema(items: FaqSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question.replace(/^\d+\.\s*/, ''),
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo-mark.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
    description: SITE_DESCRIPTION,
    slogan: SITE_TAGLINE,
    founder: {
      '@type': 'Person',
      name: 'Yug Mittal',
      jobTitle: 'Initiator & Founder',
      url: `${SITE_URL}/team#member-yug`,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bharatpur',
      addressRegion: 'Rajasthan',
      addressCountry: 'IN',
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Bharatpur, Rajasthan, India',
      },
      {
        '@type': 'State',
        name: 'Rajasthan, India',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_PHONE,
      contactType: 'customer support',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  };
}

export function buildWebsiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-IN',
    publisher: {
      '@id': ORG_ID,
    },
  };
}

export const NOINDEX_METADATA: Metadata = {
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
    },
  },
};
