import { siteConfig } from '@/config/site';

export function MetricsStrip() {
  return (
    <section
      aria-label="Clinical proof metrics"
      className="bg-proof-dark px-4 py-10 text-white md:px-8 md:py-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4">
        {siteConfig.metrics.map((metric) => (
          <div key={metric.label} className="border-l-2 border-brand/70 pl-4 md:pl-5">
            <p className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
              {metric.value}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
