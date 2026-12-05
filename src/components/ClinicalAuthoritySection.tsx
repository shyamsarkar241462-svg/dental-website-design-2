import { Award, CheckCircle2, Cpu, ShieldCheck } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function ClinicalAuthoritySection() {
  const { doctor, techProofs } = siteConfig;

  return (
    <section id="technology" className="bg-canvas px-4 py-14 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-tint px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">
            CLINICAL AUTHORITY &amp; EQUIPMENT
          </p>
          <h2 className="mt-3 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-ink md:text-[40px]">
            Specialist-led care with US-FDA approved technology
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Lead Doctor Profile Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[rgba(15,23,42,0.10)]">
                  <OptimizedImage
                    src={siteConfig.hero.image}
                    alt={`${doctor.name}, ${doctor.role}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-verified-bg px-2.5 py-0.5 text-[11px] font-bold text-verified-ink">
                    <Award className="h-3 w-3 text-verified" aria-hidden="true" />
                    {doctor.registrationNumber}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-ink">{doctor.name}</h3>
                  <p className="text-sm font-semibold text-brand">{doctor.role}</p>
                </div>
              </div>

              <p className="mt-4 text-xs font-bold tracking-wider text-muted uppercase">
                {doctor.degrees} • {doctor.experience}
              </p>

              <p className="mt-4 text-sm leading-[1.6] text-muted">{doctor.bio}</p>

              <ul className="mt-5 space-y-2.5">
                {doctor.credentials.map((cred) => (
                  <li key={cred} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-verified"
                      aria-hidden="true"
                    />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="mt-6 border-t border-[rgba(15,23,42,0.10)] pt-5 text-sm text-muted italic">
              &ldquo;{doctor.quote}&rdquo;
            </blockquote>
          </article>

          {/* Right: 2x2 Tech Proof Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {techProofs.map((tech) => (
              <article
                key={tech.id}
                className="flex flex-col justify-between rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-tint text-brand">
                      <Cpu className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-verified-bg px-2.5 py-1 text-[11px] font-bold text-verified-ink">
                      <ShieldCheck className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
                      {tech.certification}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{tech.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{tech.benefit}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
