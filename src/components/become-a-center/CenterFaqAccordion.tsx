import FaqAccordion from '@/components/public/FaqAccordion';
import { CENTER_FAQS } from '@/data/faqs';

export default function CenterFaqAccordion() {
  return <FaqAccordion items={CENTER_FAQS} idPrefix="center" />;
}
