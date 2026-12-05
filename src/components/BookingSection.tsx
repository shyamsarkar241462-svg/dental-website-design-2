import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingAssessmentForm } from '@/components/BookingAssessmentForm';
import { MapFacade } from '@/components/MapFacade';
import { siteConfig } from '@/config/site';

export function BookingSection() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I would like to book an appointment with ${siteConfig.doctor.name}.`,
  )}`;

  return (
    <section id="book" className="bg-canvas px-4 py-14 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-tint px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
            INSTANT ASSESSMENT BOOKING
          </p>
          <h2 className="mt-3 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Book your clinical assessment in 30 seconds
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BookingAssessmentForm />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <MapFacade />

            <div className="space-y-4 rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">Clinic Address</h3>
                  <p className="mt-0.5 text-sm text-muted">
                    {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                    {siteConfig.address.city} {siteConfig.address.postalCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[rgba(15,23,42,0.08)] pt-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">Clinic Timings</h3>
                  <ul className="mt-0.5 space-y-1 text-sm text-muted">
                    {siteConfig.openingHours.map((slot) => (
                      <li key={slot.label}>
                        <span className="font-semibold text-ink">
                          {slot.dayOfWeek.length === 1 ? 'Sun:' : 'Mon–Sat:'}
                        </span>{' '}
                        {slot.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[rgba(15,23,42,0.08)] pt-3 sm:flex-row">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[rgba(15,23,42,0.15)] bg-canvas px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-tint hover:text-brand"
                >
                  <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-verified px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Clinic
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
