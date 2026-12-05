'use client';

import { Menu, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#results', label: 'Real Results' },
  { href: '/#treatments', label: 'Treatments' },
  { href: '/#technology', label: 'Technology' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#faqs', label: 'FAQs' },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() =>{  setOpen((prev) => !prev); }}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[rgba(15,23,42,0.12)] bg-white text-ink hover:bg-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="shadow-proof absolute top-[72px] right-0 left-0 z-50 border-b border-[rgba(15,23,42,0.10)] bg-white px-4 py-5"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() =>{  setOpen(false); }}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-medium text-ink hover:bg-tint hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-[rgba(15,23,42,0.10)] pt-3">
              <a
                href={`tel:${siteConfig.phone}`}
                onClick={() =>{  setOpen(false); }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[rgba(15,23,42,0.15)] px-4 py-3 text-sm font-semibold text-ink hover:bg-tint"
              >
                <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
                Call {siteConfig.phone}
              </a>
              <Link
                href="/#book"
                onClick={() =>{  setOpen(false); }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Book Smile Analysis
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
