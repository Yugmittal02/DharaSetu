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

interface CenterInquiryContextValue {
  openCenterModal: (category?: PartnerModalCategory) => void;
}

const CenterInquiryContext = createContext<CenterInquiryContextValue | null>(
  null
);

export function BecomeCenterChrome({ children }: { children: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<PartnerModalCategory>(
    'CSC / VLE Center Operator'
  );

  const openCenterModal = useCallback((category?: PartnerModalCategory) => {
    setModalCategory(category ?? 'CSC / VLE Center Operator');
    setModalOpen(true);
  }, []);

  return (
    <CenterInquiryContext.Provider value={{ openCenterModal }}>
      <div style={{ background: '#FFFFFF', minHeight: '100vh', width: '100%' }}>
        <Navbar
          onOpenPartnerModal={() =>
            openCenterModal('CSC / VLE Center Operator')
          }
        />

        <main id="main-content">{children}</main>

        <Footer onOpenPartnerModal={openCenterModal} />

        <PartnerModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          defaultCategory={modalCategory}
        />
      </div>
    </CenterInquiryContext.Provider>
  );
}

interface CenterApplyButtonProps {
  children: ReactNode;
  className?: string;
  category?: PartnerModalCategory;
}

export function CenterApplyButton({
  children,
  className = 'ds-btn ds-btn-primary',
  category = 'CSC / VLE Center Operator',
}: CenterApplyButtonProps) {
  const ctx = useContext(CenterInquiryContext);

  return (
    <button
      type="button"
      onClick={() => ctx?.openCenterModal(category)}
      className={className}
    >
      {children}
    </button>
  );
}

