import type { Metadata } from 'next';
import { BookingEmbed } from '@/components/agency/BookingEmbed';
import { BookingAssessmentForm } from '@/components/BookingAssessmentForm';
import { MapFacade } from '@/components/MapFacade';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Contact & Appointments',
  description: `Book an appointment with ${siteConfig.doctor.name} at ${siteConfig.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}. Call ${siteConfig.phone}.`,
  canonicalPath: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'Contact', item: '/contact' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-24">
        <p className="inline-flex items-center rounded-full bg-tint px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
          VISIT {siteConfig.shortName.toUpperCase()}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-5xl">
          Contact {siteConfig.name}
        </h1>
        <p className="mt-3 max-w-[58ch] text-base text-muted">
          Book via WhatsApp in 30 seconds or schedule directly with {siteConfig.doctor.name}.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white p-7">
              <h2 className="font-display text-2xl font-bold text-ink">Clinic Details</h2>
              <dl className="mt-4 space-y-3 text-sm text-muted">
                <div>
                  <dt className="font-semibold text-ink">Address</dt>
                  <dd>
                    {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                    {siteConfig.address.city}, {siteConfig.address.state}{' '}
                    {siteConfig.address.postalCode}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="font-semibold text-brand underline"
                    >
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Email</dt>
                  <dd>
                    <a href={`mailto:${siteConfig.email}`} className="underline">
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Timings</dt>
                  <dd className="space-y-1">
                    {siteConfig.openingHours.map((slot) => (
                      <p key={slot.label}>{slot.label}</p>
                    ))}
                  </dd>
                </div>
              </dl>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm font-semibold text-brand underline"
              >
                Open {siteConfig.name} in Google Maps →
              </a>
            </div>

            <BookingAssessmentForm />
          </div>

          <div className="space-y-6 lg:col-span-7">
            <MapFacade />
            <BookingEmbed url={siteConfig.bookingUrl} />
          </div>
        </div>
      </section>
    </>
  );
}
