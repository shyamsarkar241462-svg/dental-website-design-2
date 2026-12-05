import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function HonestGuaranteeBanner() {
  return (
    <section className="bg-canvas px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl rounded-2xl border border-blue-200 bg-tint p-8 md:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-white px-3 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
              <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
              RISK REVERSAL GUARANTEE
            </span>
            <h2 className="mt-3 font-display text-[26px] leading-[1.15] font-bold text-ink md:text-[34px]">
              {siteConfig.honestPromise.headline}
            </h2>
            <p className="mt-2.5 text-sm leading-[1.6] text-muted md:text-base">
              {siteConfig.honestPromise.subheadline}
            </p>
          </div>

          <ul className="space-y-4 lg:col-span-7">
            {siteConfig.honestPromise.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-xl border border-blue-100 bg-white p-4"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-verified"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-ink sm:text-base">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
