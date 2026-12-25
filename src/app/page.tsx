import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import TrustStripSection from '@/components/home/TrustStripSection';
import ProblemSection from '@/components/home/ProblemSection';
import SolutionBridge from '@/components/home/SolutionBridge';
import CoreServicesSection from '@/components/home/CoreServicesSection';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import TrustGovernanceSection from '@/components/home/TrustGovernanceSection';
import EcosystemSection from '@/components/home/EcosystemSection';
import BharatpurPilotSection from '@/components/home/BharatpurPilotSection';
import FutureOpportunitiesSection from '@/components/home/FutureOpportunitiesSection';
import AboutSection from '@/components/home/AboutSection';
import FounderStorySection from '@/components/home/FounderStorySection';
import FinalCTASection from '@/components/home/FinalCTASection';
import { PublicPageChrome } from '@/components/public/PublicPageChrome';
import JsonLd from '@/components/seo/JsonLd';
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
  createPageMetadata,
  ORG_ID,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'DharaSetu | Digital Agriculture & Rural Access in Bharatpur, Rajasthan',
  description: SITE_DESCRIPTION,
  path: '/',
  absoluteTitle: true,
  ogDescription:
    'Consent-aware, assisted last-mile digital agriculture access layer starting from Bharatpur, Rajasthan. Free for farmers.',
});

export default function HomePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      buildWebsiteSchema(),
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: 'DharaSetu | Digital Agriculture & Rural Access in Bharatpur, Rajasthan',
        description: SITE_DESCRIPTION,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#platform`,
        name: SITE_NAME,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Agriculture',
        operatingSystem: 'Web',
        url: SITE_URL,
        description:
          'Assisted, consent-aware last-mile digital agriculture access and farmer profile platform starting in Bharatpur, Rajasthan.',
        provider: { '@id': ORG_ID },
        author: {
          '@type': 'Person',
          name: 'Yug Mittal',
          url: `${SITE_URL}/team#member-yug`,
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Bharatpur, Rajasthan, India',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
          description: 'Free farmer access and assisted profile onboarding.',
        },
      },
    ],
  };

  return (
    <PublicPageChrome defaultModalCategory="CSC / VLE Center Operator">
      <JsonLd data={structuredData} />

      <HeroSection />

      <TrustStripSection />
      <ProblemSection />
      <SolutionBridge />
      <CoreServicesSection />
      <HowItWorksSection />

      <TrustGovernanceSection />
      <EcosystemSection />
      <BharatpurPilotSection />
      <FutureOpportunitiesSection />

      <AboutSection />
      <FounderStorySection />
      <FinalCTASection />
    </PublicPageChrome>
  );
}
