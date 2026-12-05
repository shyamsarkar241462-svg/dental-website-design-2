import { CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookingAssessmentForm } from '@/components/BookingAssessmentForm';
import { BreadcrumbSchema, FAQSchema, ServiceSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

type ServicePageProps = {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return siteConfig.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((item) => item.slug === slug);

  if (!service) {
    return constructMetadata({ title: 'Service Not Found', noIndex: true });
  }

  return constructMetadata({
    title: `${service.title} in ${siteConfig.address.city}`,
    description: service.shortDescription,
    canonicalPath: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = siteConfig.services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: service.title, item: `/services/${service.slug}` },
        ]}
      />
      <FAQSchema faqs={service.faqs} />
      <ServiceSchema service={service} />

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-22">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-ink">{service.title}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-5xl">
              {service.title} in {siteConfig.address.city}
            </h1>

            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <span className="rounded-xl bg-tint px-4 py-1.5 font-semibold text-brand">
                Cost: {service.priceRange}
              </span>
              <span className="rounded-xl bg-verified-bg px-4 py-1.5 font-semibold text-verified-ink">
                Duration: {service.duration}
              </span>
            </div>

            <p className="mt-6 text-base leading-[1.6] text-muted">{service.fullDescription}</p>

            <div className="mt-8 rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white p-6">
              <h2 className="font-display text-2xl font-bold text-ink">Clinical Procedure Steps</h2>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                {service.procedureSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-verified"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.faqs.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-bold text-ink">{service.title} FAQs</h2>
                <dl className="mt-4 space-y-4">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white p-5"
                    >
                      <dt className="font-semibold text-ink">{faq.question}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted">{faq.answer}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <BookingAssessmentForm />
          </div>
        </div>
      </section>
    </>
  );
}
