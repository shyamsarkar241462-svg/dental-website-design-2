import { Check, Phone } from 'lucide-react';
import Link from 'next/link';
import { MobileMenu } from '@/components/MobileMenu';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#results', label: 'Real Results' },
  { href: '/#treatments', label: 'Treatments' },
  { href: '/#technology', label: 'Technology' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#faqs', label: 'FAQs' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Micro-Bar (36px) */}
      <div className="flex min-h-[36px] items-center bg-proof-dark px-4 text-white md:px-8">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between py-1.5 text-xs">
          <p className="flex items-center gap-2 truncate font-medium text-slate-100">
            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
            <span className="truncate">{siteConfig.tickerText}</span>
          </p>
          <a
            href={`tel:${siteConfig.phone}`}
            className="ml-4 hidden shrink-0 items-center gap-1.5 rounded font-semibold text-white hover:text-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {siteConfig.phone}
          </a>
        </div>
      </div>

      {/* Main Sticky Navbar (72px) */}
      <div className="relative flex h-[72px] items-center border-b border-[rgba(15,23,42,0.10)] bg-white/95 px-4 backdrop-blur-md md:px-8">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-lg font-bold text-white"
              aria-hidden="true"
            >
              A
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-tight text-ink">
                {siteConfig.shortName}
              </span>
              <span className="text-[10px] font-semibold tracking-[0.12em] text-muted uppercase">
                {siteConfig.address.locality}, {siteConfig.address.city}
              </span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded py-2 text-sm font-semibold text-muted transition-colors hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#book"
              className="hidden min-h-[44px] items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 md:inline-flex"
            >
              Book Smile Analysis
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
