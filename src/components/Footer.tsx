import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="bg-proof-dark px-4 pt-14 pb-24 text-white md:px-8 md:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-display font-bold text-white"
                aria-hidden="true"
              >
                A
              </span>
              <span className="font-display text-lg font-bold text-white">{siteConfig.name}</span>
            </div>
            <p className="mt-4 text-sm leading-[1.6] text-slate-300">{siteConfig.description}</p>
            <p className="mt-3 text-xs font-semibold text-emerald-400">
              {siteConfig.doctor.name} • {siteConfig.doctor.registrationNumber}
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-[0.1em] text-slate-300 uppercase">
              Clinical Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-200 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Local Areas Served */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-[0.1em] text-slate-300 uppercase">
              Local Areas Served
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.localities.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="text-slate-200 transition-colors hover:text-white"
                  >
                    Dental Clinic in {loc.name}, {loc.city}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/about" className="text-slate-200 transition-colors hover:text-white">
                  About {siteConfig.doctor.name} &amp; Sterilisation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-200 transition-colors hover:text-white">
                  Book Dental Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Policies */}
          <div>
            <h2 className="font-display text-sm font-semibold tracking-[0.1em] text-slate-300 uppercase">
              Contact &amp; Policies
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                {siteConfig.address.city} {siteConfig.address.postalCode}
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="font-semibold text-white hover:text-blue-300"
                >
                  Phone: {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="pt-1 text-xs text-slate-300">
                Zero-Filter Photo Policy • Class-B Autoclave Sterilisation • Written Pre-Treatment
                Costing
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-slate-300 sm:flex-row">
          <p>
            © {siteConfig.name} • {siteConfig.address.locality}, {siteConfig.address.city}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-white">
              Clinical Standards
            </Link>
            <Link href="/contact" className="hover:text-white">
              Directions &amp; Timings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
