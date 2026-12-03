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

interface FarmerInquiryContextValue {
  openInquiryModal: (category?: PartnerModalCategory) => void;
}

const FarmerInquiryContext = createContext<FarmerInquiryContextValue | null>(
  null
);

export function FarmerServicesChrome({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<PartnerModalCategory>(
    'Farmer Assistance Request'
  );

  const openInquiryModal = useCallback((category?: PartnerModalCategory) => {
    setModalCategory(category ?? 'Farmer Assistance Request');
    setModalOpen(true);
  }, []);

  return (
    <FarmerInquiryContext.Provider value={{ openInquiryModal }}>
      <div style={{ background: '#FFFFFF', minHeight: '100vh', width: '100%' }}>
        <Navbar
          onOpenPartnerModal={() =>
            openInquiryModal('Farmer Assistance Request')
          }
        />

        <main id="main-content">{children}</main>

        <Footer onOpenPartnerModal={openInquiryModal} />

        <PartnerModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          defaultCategory={modalCategory}
        />
      </div>
    </FarmerInquiryContext.Provider>
  );
}

interface FarmerConnectButtonProps {
  children: ReactNode;
  className?: string;
  category?: PartnerModalCategory;
}

export function FarmerConnectButton({
  children,
  className = 'ds-btn ds-btn-primary',
  category = 'Farmer Assistance Request',
}: FarmerConnectButtonProps) {
  const ctx = useContext(FarmerInquiryContext);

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

