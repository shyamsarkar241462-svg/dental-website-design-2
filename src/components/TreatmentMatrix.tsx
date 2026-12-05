import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function TreatmentMatrix() {
  return (
    <section
      id="treatments"
      className="border-y border-[rgba(15,23,42,0.10)] bg-white px-4 py-14 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-tint px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
            CLINICAL PROTOCOLS
          </p>
          <h2 className="mt-3 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Problem → Protocol Matrix
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-[1.6] text-muted">
            Every concern has an evidence-based dental protocol, predictable timeline, and upfront
            price range.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {siteConfig.treatmentMatrix.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[rgba(15,23,42,0.10)] bg-canvas p-6 sm:p-7"
            >
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold tracking-[0.1em] text-muted uppercase">
                    The Problem
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink sm:text-xl">
                    {item.problem}
                  </h3>
                </div>

                <div className="space-y-2.5 rounded-xl border border-[rgba(15,23,42,0.08)] bg-white p-4">
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.1em] text-brand uppercase">
                      Our Protocol
                    </span>
                    <p className="mt-0.5 text-sm font-semibold text-ink">{item.protocol}</p>
                  </div>
                  <div className="border-t border-[rgba(15,23,42,0.08)] pt-2">
                    <span className="text-[11px] font-bold tracking-[0.1em] text-verified-ink uppercase">
                      Expected Timeline
                    </span>
                    <p className="mt-0.5 text-sm text-muted">{item.timeline}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[rgba(15,23,42,0.08)] pt-2">
                <span className="text-sm font-bold text-ink">{item.priceHint}</span>
                <Link
                  href={`/services/${item.slug}`}
                  aria-label={`See pricing and details for ${item.protocol}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-brand hover:text-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  See Pricing &amp; Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
