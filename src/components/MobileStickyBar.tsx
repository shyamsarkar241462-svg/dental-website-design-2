import { MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I want to send my dental photo for a quick assessment.`,
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center gap-2.5 border-t border-[rgba(15,23,42,0.12)] bg-white/95 px-3 backdrop-blur-md md:hidden">
      <a
        href={`tel:${siteConfig.phone}`}
        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[rgba(15,23,42,0.18)] bg-white text-sm font-semibold text-ink"
      >
        <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
        Call Clinic
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] flex-[1.3] items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white hover:bg-brand-hover"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp Assessment
      </a>
    </div>
  );
}
