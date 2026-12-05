'use client';

import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '@/config/site';

const concerns = [
  'Dental Implants',
  'Clear Aligners',
  'Laser Whitening',
  'Porcelain Veneers',
  'Painless Root Canal',
  'Kids / General Checkup',
];

const timeSlots = [
  'Morning (9:30 AM – 1:30 PM)',
  'Evening (5:30 PM – 8:00 PM)',
  'Sunday (11:00 AM – 1:30 PM)',
];

export function BookingAssessmentForm() {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedConcern, setSelectedConcern] = useState(concerns[0] ?? 'Dental Implants');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState(timeSlots[0] ?? '');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `Hi ${siteConfig.name}, I'd like to book a Clinical Smile Assessment with ${siteConfig.doctor.name}.\n• Concern: ${selectedConcern}\n• Name: ${name.trim() || 'Patient'}\n• Phone: ${phone.trim() || 'Not provided'}\n• Preferred Time: ${preferredTime}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="shadow-proof rounded-2xl border border-[rgba(15,23,42,0.10)] bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4 border-b border-[rgba(15,23,42,0.08)] pb-5">
        <div>
          <span className="text-xs font-bold tracking-[0.12em] text-brand uppercase">
            STEP {step} OF 2
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
            {step === 1 ? 'Select your primary dental concern' : 'Your details & preferred slot'}
          </h3>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-verified-bg px-3 py-1 text-xs font-bold text-verified-ink">
          <CheckCircle2 className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
          Instant Reply
        </span>
      </div>

      {step === 1 ? (
        <div className="mt-6">
          <div
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            role="group"
            aria-label="Primary dental concern"
          >
            {concerns.map((concern) => {
              const isSelected = selectedConcern === concern;
              return (
                <button
                  key={concern}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>{  setSelectedConcern(concern); }}
                  className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                    isSelected
                      ? 'border-brand bg-tint text-brand'
                      : 'border-[rgba(15,23,42,0.10)] bg-canvas text-ink hover:bg-tint/50'
                  }`}
                >
                  {concern}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>{  setStep(2); }}
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Continue to Slot Details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-tint px-4 py-2.5 text-xs font-semibold text-brand">
            <span>Selected: {selectedConcern}</span>
            <button
              type="button"
              onClick={() =>{  setStep(1); }}
              className="inline-flex min-h-[36px] items-center gap-1 rounded px-2 underline hover:text-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Change
            </button>
          </div>

          <div>
            <label
              htmlFor="assessment-name"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Full Name
            </label>
            <input
              id="assessment-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) =>{  setName(e.target.value); }}
              placeholder="e.g. Aarav Sharma"
              className="min-h-[48px] w-full rounded-xl border border-[rgba(15,23,42,0.18)] bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            />
          </div>

          <div>
            <label
              htmlFor="assessment-phone"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              WhatsApp / Mobile Number
            </label>
            <input
              id="assessment-phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) =>{  setPhone(e.target.value); }}
              placeholder="e.g. 98290XXXXX"
              className="min-h-[48px] w-full rounded-xl border border-[rgba(15,23,42,0.18)] bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            />
          </div>

          <div>
            <label
              htmlFor="assessment-time"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Preferred Visit Slot
            </label>
            <select
              id="assessment-time"
              name="preferredTime"
              value={preferredTime}
              onChange={(e) =>{  setPreferredTime(e.target.value); }}
              className="min-h-[48px] w-full rounded-xl border border-[rgba(15,23,42,0.18)] bg-white px-4 py-3 text-base text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Get Assessment &amp; Slot on WhatsApp
          </button>
        </form>
      )}
    </div>
  );
}
