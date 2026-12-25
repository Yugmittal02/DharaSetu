import FaqAccordion from '@/components/public/FaqAccordion';
import { PARTNER_FAQS } from '@/data/faqs';

export default function PartnerFaqAccordion() {
  return <FaqAccordion items={PARTNER_FAQS} idPrefix="partner" />;
}
