import type { Metadata } from 'next';
import { BookingSection } from '@/components/BookingSection';
import { ClinicalAuthoritySection } from '@/components/ClinicalAuthoritySection';
import { FaqSection } from '@/components/FaqSection';
import { HeroSection } from '@/components/HeroSection';
import { HonestGuaranteeBanner } from '@/components/HonestGuaranteeBanner';
import { MetricsStrip } from '@/components/MetricsStrip';
import { ReviewsSection } from '@/components/ReviewsSection';
import { FAQSchema, PhysicianSchema, ReviewSchema } from '@/components/seo/SchemaMarkup';
import { TransformationGallery } from '@/components/TransformationGallery';
import { TreatmentMatrix } from '@/components/TreatmentMatrix';
import { VideoProofWall } from '@/components/VideoProofWall';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  canonicalPath: '/',
});

export default function HomePage() {
  return (
    <>
      <FAQSchema faqs={siteConfig.faqs} />
      <PhysicianSchema />
      <ReviewSchema />
      <HeroSection />
      <MetricsStrip />
      <div className="below-fold">
        <TransformationGallery />
      </div>
      <div className="below-fold">
        <TreatmentMatrix />
      </div>
      <div className="below-fold">
        <VideoProofWall />
      </div>
      <div className="below-fold">
        <ClinicalAuthoritySection />
      </div>
      <div className="below-fold">
        <ReviewsSection />
      </div>
      <div className="below-fold">
        <HonestGuaranteeBanner />
      </div>
      <FaqSection />
      <div className="below-fold">
        <BookingSection />
      </div>
    </>
  );
}
