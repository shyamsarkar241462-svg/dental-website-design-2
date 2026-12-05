'use client';

import { useState } from 'react';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import type { SmileCase } from '@/config/site';

type HeroProofShowcaseProps = {
  cases: SmileCase[];
}

export function HeroProofShowcase({ cases }: HeroProofShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCase = cases[activeIndex] ?? cases[0];

  if (!activeCase) {return null;}

  return (
    <div className="flex flex-col gap-3">
      <div className="shadow-proof overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white">
        <BeforeAfterSlider
          key={activeCase.id}
          title={activeCase.title}
          beforeImage={activeCase.beforeImage}
          afterImage={activeCase.afterImage}
          sizes="(max-width: 1024px) 100vw, 58vw"
          isHeroLcp={activeIndex === 0}
          showWiggleHint={activeIndex === 0}
        />
        <div className="flex flex-wrap items-center justify-between gap-2 bg-proof-dark px-4 py-3 text-xs text-white">
          <span className="font-semibold text-white">
            Case: <span className="font-normal text-slate-200">{activeCase.title}</span>
          </span>
          <span className="font-medium text-slate-200">
            {activeCase.protocol} • {activeCase.duration}
          </span>
        </div>
      </div>

      {/* 3 clickable thumbnail pills to switch hero case */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Featured dental transformation cases"
      >
        {cases.slice(0, 3).map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() =>{  setActiveIndex(idx); }}
              className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm ${
                isActive
                  ? 'bg-brand text-white'
                  : 'border border-[rgba(15,23,42,0.12)] bg-white text-ink hover:bg-tint hover:text-brand'
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
