import FaqAccordion from '@/components/public/FaqAccordion';
import { FARMER_FAQS } from '@/data/faqs';

export default function FarmerFaqAccordion() {
  return <FaqAccordion items={FARMER_FAQS} idPrefix="farmer" />;
}
