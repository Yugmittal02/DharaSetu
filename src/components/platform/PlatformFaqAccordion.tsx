import FaqAccordion from '@/components/public/FaqAccordion';
import { PLATFORM_FAQS } from '@/data/faqs';

export default function PlatformFaqAccordion() {
  return <FaqAccordion items={PLATFORM_FAQS} idPrefix="platform" />;
}
