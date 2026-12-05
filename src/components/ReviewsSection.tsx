import { ArrowUpRight, CheckCircle2, Star } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ReviewsSection() {
  const googleReviewsUrl = siteConfig.socials.googleReviewsUrl ?? siteConfig.googleMapsUrl;

  return (
    <section
      id="reviews"
      className="border-y border-[rgba(15,23,42,0.10)] bg-white px-4 py-14 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="inline-flex items-center rounded-full bg-tint px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
            VERIFIED GOOGLE REVIEWS
          </p>
          <h2 className="mt-3 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Consistent 4.9★ patient satisfaction
          </h2>
        </div>

        {/* Top Summary Box */}
        <div className="mb-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-[rgba(15,23,42,0.10)] bg-canvas p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold text-ink">
                {siteConfig.socials.ratingValue}
              </span>
              <span className="text-2xl text-amber-500" aria-hidden="true">
                ★
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-muted">
              Based on {siteConfig.socials.reviewCount}+ Google Reviews
            </p>
          </div>

          <div className="space-y-2.5 lg:col-span-6">
            {siteConfig.ratingBreakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs font-semibold">
                <span className="w-10 shrink-0 text-ink">{row.stars} ★</span>
                <div
                  className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200"
                  role="progressbar"
                  aria-valuenow={row.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${row.stars} star reviews: ${row.percentage}%`}
                >
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${row.percentage}%` }}
                  />
                </div>
                <span className="w-10 shrink-0 text-right text-muted">{row.percentage}%</span>
              </div>
            ))}
          </div>

          <div className="flex lg:col-span-3 lg:justify-end">
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[rgba(15,23,42,0.15)] bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-tint hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:w-auto"
            >
              Verify on Google Maps
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3-Column Review Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {siteConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[rgba(15,23,42,0.10)] bg-canvas p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg bg-tint px-2.5 py-1 text-xs font-semibold text-brand">
                    {review.treatment}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-verified-ink">
                    <CheckCircle2 className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
                    Verified
                  </span>
                </div>

                <div
                  className="mt-4 flex items-center gap-0.5 text-amber-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <p className="mt-3 text-sm leading-[1.6] text-ink">&ldquo;{review.text}&rdquo;</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[rgba(15,23,42,0.08)] pt-4 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-proof-dark font-semibold text-white">
                    {review.initials}
                  </span>
                  <span className="font-semibold text-ink">{review.name}</span>
                </div>
                <span className="text-muted">{review.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
