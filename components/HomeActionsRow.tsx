'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CallStudioModal } from './CallStudioModal';

interface HomeActionsRowProps {
  tertiaryLabel: string;
  tertiaryHref: string;
  frostedTertiary?: boolean;
}

export function HomeActionsRow({
  tertiaryLabel,
  tertiaryHref,
  frostedTertiary = false,
}: HomeActionsRowProps) {
  const [callModalOpen, setCallModalOpen] = useState(false);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="button"
          onClick={() => setCallModalOpen(true)}
          className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-button text-[12px] leading-[16px] tracking-[1.2px] font-semibold uppercase transition-colors duration-150 hover:bg-gold-highlight whitespace-nowrap cursor-pointer"
        >
          CALL NOW
        </button>

        <Link
          href="/inquiry#whatsapp-card"
          className="inline-flex items-center justify-center rounded-full bg-whatsapp text-on-whatsapp px-6 py-3 font-button text-[12px] leading-[16px] tracking-[1.2px] font-semibold uppercase transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
        >
          WHATSAPP INQUIRY
        </Link>

        <Link
          href={tertiaryHref}
          className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-button text-[12px] leading-[16px] tracking-[1.2px] font-semibold uppercase transition-colors duration-150 hover:border-primary hover:text-primary whitespace-nowrap ${
            frostedTertiary
              ? 'border border-on-surface/30 bg-surface-card/70 backdrop-blur-md text-on-surface'
              : 'border hairline-border bg-transparent text-on-surface'
          }`}
        >
          {tertiaryLabel}
        </Link>
      </div>

      <CallStudioModal open={callModalOpen} onClose={() => setCallModalOpen(false)} />
    </>
  );
}
