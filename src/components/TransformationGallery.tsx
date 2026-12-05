'use client';

import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { siteConfig } from '@/config/site';
import type { CaseCategory } from '@/config/site';

const categories: CaseCategory[] = [
  'All Cases',
  'Whitening & Veneers',
  'Clear Aligners',
  'Dental Implants',
  'Root Canal & Crowns',
];

export function TransformationGallery() {
  const [activeCategory, setActiveCategory] = useState<CaseCategory>('All Cases');

  const filteredCases =
    activeCategory === 'All Cases'
      ? siteConfig.smileCases
      : siteConfig.smileCases.filter((item) => item.category === activeCategory);

  return (
    <section id="results" className="bg-canvas px-4 py-14 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center rounded-full bg-tint px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
              DOCUMENTED CASE ARCHIVE
            </p>
            <h2 className="mt-3 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
              Browse results by your exact concern
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter smile transformation cases by treatment"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() =>{  setActiveCategory(category); }}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm ${
                    isActive
                      ? 'bg-brand text-white'
                      : 'border border-[rgba(15,23,42,0.10)] bg-white text-muted hover:bg-tint hover:text-brand'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={activeCategory}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 transition-opacity duration-200 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3"
        >
          {filteredCases.map((item) => {
            const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              `Hi ${siteConfig.name}, I saw the "${item.title}" (${item.protocol}) case on your website and want to ask the cost for a similar case.`,
            )}`;

            return (
              <article
                key={item.id}
                className="flex min-w-[85vw] snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white sm:min-w-[340px] md:min-w-0"
              >
                <div>
                  <BeforeAfterSlider
                    title={item.title}
                    beforeImage={item.beforeImage}
                    afterImage={item.afterImage}
                    sizes="(max-width: 768px) 85vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  <div className="p-5 sm:p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-verified-bg px-2.5 py-1 text-xs font-bold text-verified-ink">
                      <CheckCircle2 className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
                      Verified Clinic Result
                    </span>

                    <h3 className="mt-3 font-display text-lg leading-snug font-semibold text-ink sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.notes}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-lg bg-tint px-2.5 py-1 text-xs font-semibold text-brand"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-tint px-4 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    Ask cost for similar case
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
