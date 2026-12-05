import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'About Arvane Dental Clinic',
  description: `Learn about ${siteConfig.name} and ${siteConfig.doctor.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />

      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8 md:py-24">
        <p className="inline-flex items-center rounded-full bg-tint px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
          ABOUT {siteConfig.shortName.toUpperCase()}
        </p>
        <h1 className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] text-ink sm:text-5xl">
          {siteConfig.name} — Led by {siteConfig.doctor.name}
        </h1>
        <p className="mt-5 max-w-[60ch] text-base leading-[1.6] text-muted sm:text-lg">
          {siteConfig.doctor.bio}
        </p>

        <div className="shadow-proof mt-10 grid gap-6 rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white p-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-bold text-brand">
              {siteConfig.socials.ratingValue} ★
            </p>
            <p className="mt-1 text-sm text-muted">
              {siteConfig.socials.reviewCount}+ Verified Google Reviews
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-brand">
              {siteConfig.services.length} Specialties
            </p>
            <p className="mt-1 text-sm text-muted">
              Implants, Aligners, Veneers &amp; Painless RCT
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-brand">
              {siteConfig.address.locality}
            </p>
            <p className="mt-1 text-sm text-muted">{siteConfig.address.city}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            Book a Consultation
          </Link>
          <Link
            href="/#treatments"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[rgba(15,23,42,0.15)] bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-tint hover:text-brand"
          >
            Explore Clinical Protocols
          </Link>
        </div>
      </section>
    </>
  );
}
