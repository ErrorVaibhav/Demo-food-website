import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { InquiryFormExperience } from '@/components/InquiryFormExperience';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Send Your Cake Inquiry — Zero Mile, Nagpur',
  description:
    'Share your celebration details and phone number to pre-fill a verified WhatsApp brief for our pastry team near Zero Mile, Nagpur.',
};

function InquiryFormFallback() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 h-[560px] rounded-[18px] bg-surface-card border hairline-border animate-pulse" />
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="h-52 rounded-[18px] bg-surface-card border hairline-border animate-pulse" />
          <div className="h-52 rounded-[18px] bg-surface-card border hairline-border animate-pulse" />
          <div className="h-72 rounded-[18px] bg-surface-card border hairline-border animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export default function InquiryPage() {
  const mapsApiKey =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY || '';

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader activeRoute="inquiry" />

      <main className="flex-1">
        {/* Compact Header Band */}
        <section className="bg-surface-band border-b hairline-border py-12 lg:py-14">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-3">
            <span className="font-kicker text-[13px] lg:text-[14px] tracking-[2px] font-semibold uppercase text-primary">
              — CUSTOM ORDERS &amp; BOOKINGS
            </span>
            <h1 className="font-display text-[32px] leading-[36px] lg:text-[48px] lg:leading-[54px] tracking-[-0.75px] lg:tracking-[-1px] font-extrabold text-on-surface">
              Send Your Cake Inquiry.
            </h1>
            <p className="font-body text-[15px] leading-[24px] lg:text-[17px] lg:leading-[27px] text-body-text max-w-2xl">
              Share your celebration details and phone number below to send a verified WhatsApp
              inquiry to our pastry team near Zero Mile, Nagpur.
            </p>
          </div>
        </section>

        <Suspense fallback={<InquiryFormFallback />}>
          <InquiryFormExperience mapsApiKey={mapsApiKey} />
        </Suspense>
      </main>

      <SiteFooter activeRoute="inquiry" />
    </div>
  );
}
