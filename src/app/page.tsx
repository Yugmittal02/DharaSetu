'use client';

import { useState } from 'react';
import Navbar from '@/components/home/Navbar';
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
import PartnerModal, {
  type PartnerModalCategory,
} from '@/components/home/PartnerModal';
import Footer from '@/components/home/Footer';

export default function HomePage() {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [partnerCategory, setPartnerCategory] =
    useState<PartnerModalCategory>('CSC / VLE Center Operator');

  const openPartnerModal = (category?: PartnerModalCategory) => {
    if (category) {
      setPartnerCategory(category);
    }
    setPartnerModalOpen(true);
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'DharaSetu',
    applicationCategory: 'BusinessApplication / Agriculture',
    operatingSystem: 'Web, Android (PWA)',
    description:
      'Offline-first, consent-driven last-mile access and verification platform for digital agriculture ecosystems in Rajasthan.',
    author: {
      '@type': 'Person',
      name: 'Yug Mittal',
    },
    areaServed: {
      '@type': 'Place',
      name: 'Bharatpur, Rajasthan, India',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh', width: '100%' }}>
      {/* Structured Data Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Phase 4: Sticky Header & Navbar */}
      <Navbar
        onOpenPartnerModal={() =>
          openPartnerModal('FPO / Farmer Cooperative')
        }
      />

      {/* Main Sections */}
      <main id="main-content">
        {/* Phase 5: Editorial Hero */}
        <HeroSection
          onOpenPartnerModal={() =>
            openPartnerModal('CSC / VLE Center Operator')
          }
        />

        {/* Phase 6: Core Storytelling Sections */}
        <TrustStripSection />
        <ProblemSection />
        <SolutionBridge />
        <CoreServicesSection />
        <HowItWorksSection />

        {/* Phase 7: Trust, Ecosystem & Bharatpur Pilot */}
        <TrustGovernanceSection />
        <EcosystemSection
          onOpenPartnerModal={() =>
            openPartnerModal('FPO / Farmer Cooperative')
          }
        />
        <BharatpurPilotSection />
        <FutureOpportunitiesSection />

        {/* Phase 8: About, Founder Story & Final Conversion */}
        <AboutSection />
        <FounderStorySection />
        <FinalCTASection onOpenPartnerModal={openPartnerModal} />
      </main>

      {/* Phase 8: Footer */}
      <Footer onOpenPartnerModal={openPartnerModal} />

      {/* Institutional & Center Inquiry Modal */}
      <PartnerModal
        isOpen={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        defaultCategory={partnerCategory}
      />
    </div>
  );
}
