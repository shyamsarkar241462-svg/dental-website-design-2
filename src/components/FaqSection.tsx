import { FaqAccordion } from '@/components/FaqAccordion';
import { siteConfig } from '@/config/site';

export function FaqSection() {
  return (
    <section
      id="faqs"
      className="border-t border-[rgba(15,23,42,0.10)] bg-white px-4 py-14 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-tint px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
            CLINICAL &amp; COST FAQS
          </p>
          <h2 className="mt-3 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Clear answers before your visit
          </h2>
        </div>

        <FaqAccordion faqs={siteConfig.faqs} />
      </div>
    </section>
  );
}
