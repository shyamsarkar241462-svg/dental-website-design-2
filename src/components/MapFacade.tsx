'use client';

import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '@/config/site';

export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.10)] bg-tint">
      {loaded ? (
        <iframe
          src={siteConfig.googleMapsEmbedUrl}
          title={`${siteConfig.name} Location Map in ${siteConfig.address.locality}, ${siteConfig.address.city}`}
          loading="lazy"
          className="h-[220px] w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-[220px] flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand shadow-sm">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-ink">
              {siteConfig.address.locality}, {siteConfig.address.city}{' '}
              {siteConfig.address.postalCode}
            </p>
            <p className="mt-0.5 text-xs text-muted">{siteConfig.address.landmark}</p>
          </div>
          <button
            type="button"
            onClick={() =>{  setLoaded(true); }}
            className="min-h-[44px] rounded-xl border border-[rgba(15,23,42,0.15)] bg-white px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Load Interactive Google Map
          </button>
        </div>
      )}
    </div>
  );
}
