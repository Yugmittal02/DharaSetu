'use client';

import { useState } from 'react';
import Navbar from '@/components/home/Navbar';
import HeroNodeNetwork from '@/components/home/HeroNodeNetwork';
import ProblemSection from '@/components/home/ProblemSection';
import SolutionBridge from '@/components/home/SolutionBridge';
import FarmerJourneyStepper from '@/components/home/FarmerJourneyStepper';
import ArchitectureLayerExplorer from '@/components/home/ArchitectureLayerExplorer';
import ConsentSimulator from '@/components/home/ConsentSimulator';
import OfflineSyncSimulator from '@/components/home/OfflineSyncSimulator';
import CurrentPlatformServices from '@/components/home/CurrentPlatformServices';
import CenterNetworkSection from '@/components/home/CenterNetworkSection';
import StakeholderTabs from '@/components/home/StakeholderTabs';
import RoadmapSection from '@/components/home/RoadmapSection';
import ImpactMetrics from '@/components/home/ImpactMetrics';
import AboutSection from '@/components/home/AboutSection';
import FinalCTASection from '@/components/home/FinalCTASection';
import PartnerModal from '@/components/home/PartnerModal';
import Footer from '@/components/home/Footer';

export default function HomePage() {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'DharaSetu',
    applicationCategory: 'BusinessApplication / Agriculture',
    operatingSystem: 'Web, Android (PWA)',
    description: 'Offline-first, consent-driven last-mile access and verification platform for digital agriculture ecosystems in Rajasthan.',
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

      {/* Sticky Header & Navbar */}
      <Navbar onOpenPartnerModal={() => setPartnerModalOpen(true)} />

      {/* Main Sections (01 - 15) */}
      <main id="main-content">
        {/* Section 01: Hero with Interactive Ecosystem Diagram */}
        <HeroNodeNetwork />

        {/* Section 02: Problem Cards */}
        <ProblemSection />

        {/* Section 03: Solution & Access Bridge */}
        <SolutionBridge />

        {/* Section 04: 5-Step Farmer Journey Stepper */}
        <FarmerJourneyStepper />

        {/* Section 05: 4-Layer Architecture Inspector */}
        <ArchitectureLayerExplorer />

        {/* Section 06: Consent Governance & Control Simulator */}
        <ConsentSimulator />

        {/* Section 07: Offline-First Capability & Sync Simulator */}
        <OfflineSyncSimulator />

        {/* Section 08: Current Operational Platform Services (LIVE) */}
        <CurrentPlatformServices />

        {/* Section 09: Village Center Operator Network */}
        <CenterNetworkSection />

        {/* Section 10: Value for Stakeholders Tabs */}
        <StakeholderTabs />

        {/* Section 11 & 12: Expansion Timeline & Future Services Roadmap */}
        <RoadmapSection />

        {/* Section 13: Impact Objectives & Targets */}
        <ImpactMetrics />

        {/* Section 14: About DharaSetu & Founder Yug Mittal */}
        <AboutSection />

        {/* Section 15: Final Call to Action */}
        <FinalCTASection onOpenPartnerModal={() => setPartnerModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Institutional Inquiry Modal */}
      <PartnerModal
        isOpen={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
      />
    </div>
  );
}
