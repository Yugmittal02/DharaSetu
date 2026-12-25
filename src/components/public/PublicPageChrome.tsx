'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/home/Footer';
import PartnerModal, {
  type PartnerModalCategory,
} from '@/components/home/PartnerModal';

interface PublicInquiryContextValue {
  openInquiryModal: (category?: PartnerModalCategory) => void;
}

export const PublicInquiryContext =
  createContext<PublicInquiryContextValue | null>(null);

export function usePublicInquiry() {
  return useContext(PublicInquiryContext);
}

interface PublicPageChromeProps {
  children: ReactNode;
  defaultModalCategory?: PartnerModalCategory;
}

export function PublicPageChrome({
  children,
  defaultModalCategory = 'FPO / Farmer Cooperative',
}: PublicPageChromeProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] =
    useState<PartnerModalCategory>(defaultModalCategory);

  const openInquiryModal = useCallback(
    (category?: PartnerModalCategory) => {
      setModalCategory(category ?? defaultModalCategory);
      setModalOpen(true);
    },
    [defaultModalCategory]
  );

  return (
    <PublicInquiryContext.Provider value={{ openInquiryModal }}>
      <div style={{ background: '#FFFFFF', minHeight: '100vh', width: '100%' }}>
        <Navbar onOpenPartnerModal={() => openInquiryModal(defaultModalCategory)} />

        <main id="main-content">{children}</main>

        <Footer onOpenPartnerModal={openInquiryModal} />

        <PartnerModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          defaultCategory={modalCategory}
        />
      </div>
    </PublicInquiryContext.Provider>
  );
}

interface InquiryModalButtonProps {
  children: ReactNode;
  className?: string;
  category?: PartnerModalCategory;
}

export function InquiryModalButton({
  children,
  className = 'ds-btn ds-btn-primary',
  category,
}: InquiryModalButtonProps) {
  const ctx = useContext(PublicInquiryContext);

  return (
    <button
      type="button"
      onClick={() => ctx?.openInquiryModal(category)}
      className={className}
    >
      {children}
    </button>
  );
}
