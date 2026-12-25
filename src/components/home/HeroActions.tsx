'use client';

import { ArrowRight, Handshake } from 'lucide-react';
import { usePublicInquiry } from '@/components/public/PublicPageChrome';

interface HeroActionsProps {
  onOpenPartnerModal?: () => void;
}

export default function HeroActions({ onOpenPartnerModal }: HeroActionsProps) {
  const inquiryCtx = usePublicInquiry();

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('solution');
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const handlePartnerClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onOpenPartnerModal) {
      e.preventDefault();
      onOpenPartnerModal();
      return;
    }
    if (inquiryCtx) {
      e.preventDefault();
      inquiryCtx.openInquiryModal('CSC / VLE Center Operator');
      return;
    }
    const target = document.getElementById('final-cta');
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <div className="ds-cta-group w-full sm:w-auto">
      <a
        href="#solution"
        onClick={handleExploreClick}
        className="ds-btn ds-btn-primary ds-btn-lg w-full sm:w-auto"
      >
        <span>Explore Our Platform</span>
        <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      </a>

      <a
        href="#final-cta"
        onClick={handlePartnerClick}
        className="ds-btn ds-btn-secondary ds-btn-lg w-full sm:w-auto"
      >
        <Handshake className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
        <span>Become a Partner</span>
      </a>
    </div>
  );
}

