import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { HeroProofShowcase } from '@/components/HeroProofShowcase';
import { siteConfig } from '@/config/site';

export function HeroSection() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I would like to send my dental photo for a quick clinical assessment with ${siteConfig.doctor.name}.`,
  )}`;

  return (
    <section className="bg-canvas px-4 pt-8 pb-12 md:px-8 md:pt-14 md:pb-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Mobile: Headline first, Slider second, Subheadline + CTAs third */}
        <div className="order-1 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-verified-bg px-3.5 py-1.5 text-xs font-bold tracking-[0.1em] text-verified-ink uppercase">
            <span className="h-2 w-2 rounded-full bg-verified" aria-hidden="true" />
            {siteConfig.hero.badge}
          </div>

          <h1 className="mt-4 font-display text-[34px] leading-[1.08] font-bold tracking-[-0.03em] text-ink sm:text-[42px] lg:text-[54px]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-5 hidden max-w-[58ch] text-base leading-[1.6] text-muted lg:block">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-7 hidden flex-wrap items-center gap-3 lg:flex">
            <Link
              href="/#book"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Book Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[rgba(15,23,42,0.18)] bg-white px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-tint hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4 text-verified" aria-hidden="true" />
              Send Photo on WhatsApp
            </a>
          </div>

          <ul className="mt-6 hidden flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-muted lg:flex">
            {siteConfig.hero.trustItems.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Interactive Before/After Slider */}
        <div className="order-2 lg:col-span-7">
          <HeroProofShowcase cases={siteConfig.smileCases.slice(0, 3)} />
        </div>

        {/* Mobile-only Subheadline + Dual CTA below slider */}
        <div className="order-3 lg:hidden">
          <p className="max-w-[58ch] text-[15px] leading-[1.6] text-muted">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#book"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Book Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[rgba(15,23,42,0.18)] bg-white px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-tint hover:text-brand"
            >
              <MessageCircle className="h-4 w-4 text-verified" aria-hidden="true" />
              Send Photo on WhatsApp
            </a>
          </div>

          <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-muted">
            {siteConfig.hero.trustItems.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
