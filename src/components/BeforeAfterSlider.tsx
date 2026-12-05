'use client';

import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';

type BeforeAfterSliderProps = {
  title: string;
  beforeImage: string;
  afterImage: string;
  sizes: string;
  isHeroLcp?: boolean;
  showWiggleHint?: boolean;
};

export function BeforeAfterSlider({
  title,
  beforeImage,
  afterImage,
  sizes,
  isHeroLcp = false,
  showWiggleHint = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(5, Math.min(95, raw)));
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) {
          updateFromClientX(e.clientX);
        }
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
      className="relative aspect-[4/3] w-full select-none touch-none cursor-ew-resize overflow-hidden bg-slate-100"
    >
      <input
        type="range"
        min={5}
        max={95}
        value={Math.round(position)}
        onChange={(e) => {
          setPosition(Number(e.target.value));
        }}
        aria-label={`Before and after comparison for ${title}`}
        className="sr-only"
      />
      <OptimizedImage
        src={afterImage}
        alt={`${title} — After clinical treatment`}
        fill
        isLcp={isHeroLcp}
        sizes={sizes}
        className="object-cover pointer-events-none"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <OptimizedImage
          src={beforeImage}
          alt={`${title} — Before clinical treatment`}
          fill
          sizes={sizes}
          className="object-cover pointer-events-none"
        />
      </div>

      <span className="absolute top-3 left-3 rounded-lg bg-proof-dark/85 backdrop-blur-sm text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 pointer-events-none">
        Before
      </span>
      <span className="absolute top-3 right-3 rounded-lg bg-verified text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 pointer-events-none">
        After
      </span>

      <div
        className="absolute inset-y-0 w-0.5 bg-white shadow-proof pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-brand border border-[rgba(15,23,42,0.12)] shadow-proof flex items-center justify-center ${
            showWiggleHint ? 'animate-slider-hint' : ''
          }`}
        >
          <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
