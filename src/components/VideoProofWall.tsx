'use client';

import { Play, X } from 'lucide-react';
import { useState } from 'react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';
import type { VideoProofItem } from '@/config/site';

export function VideoProofWall() {
  const [selectedVideo, setSelectedVideo] = useState<VideoProofItem | null>(null);

  return (
    <section className="bg-proof-dark px-4 py-14 text-white md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-blue-300 uppercase">
              UNSCRIPTED PATIENT STORIES
            </p>
            <h2 className="mt-3 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-white md:text-[40px]">
              Hear directly from Jaipur patients
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300">
            20-second unedited chairside reviews recorded after treatment completion.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.videoProofs.map((item) => (
            <article
              key={item.id}
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/15 bg-slate-900"
            >
              <OptimizedImage
                src={item.thumbnail}
                alt={`${item.patientName} — ${item.treatment} patient story`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover opacity-80 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-proof-dark via-proof-dark/30 to-transparent" />

              <span className="absolute top-3 right-3 rounded-lg bg-proof-dark/80 px-2.5 py-1 text-xs font-semibold text-white">
                {item.duration}
              </span>

              <button
                type="button"
                onClick={() =>{  setSelectedVideo(item); }}
                aria-label={`Play patient testimonial from ${item.patientName} about ${item.treatment}`}
                className="shadow-proof absolute top-1/2 left-1/2 flex min-h-[56px] min-w-[56px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
              </button>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-block rounded-lg bg-verified px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase">
                  {item.treatment}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {item.patientName}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <dialog
          open
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center bg-proof-dark/85 p-4 backdrop-blur-sm"
        >
          <div className="shadow-proof relative w-full max-w-md rounded-2xl bg-white p-6 text-ink">
            <button
              type="button"
              onClick={() =>{  setSelectedVideo(null); }}
              aria-label="Close patient story dialog"
              className="absolute top-4 right-4 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[rgba(15,23,42,0.12)] text-ink hover:bg-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <span className="inline-block rounded-lg bg-verified-bg px-2.5 py-1 text-xs font-bold text-verified-ink">
              {selectedVideo.treatment} • Verified Patient
            </span>
            <h3 id="video-modal-title" className="mt-3 font-display text-2xl font-bold text-ink">
              {selectedVideo.patientName}
            </h3>
            <p className="mt-2 text-base font-medium text-ink">
              &ldquo;{selectedVideo.quote}&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{selectedVideo.summary}</p>
            <div className="mt-6 flex gap-3">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                  `Hi ${siteConfig.name}, I watched ${selectedVideo.patientName}'s ${selectedVideo.treatment} story and would like to book a consultation.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Book Similar Consultation
              </a>
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
