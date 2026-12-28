'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Phone, ArrowDown, Pause, Play } from 'lucide-react';
import { CallStudioModal } from './CallStudioModal';
import { STUDIO_IMAGES } from '@/lib/cake-data';

export function HeroSection() {
  const [paused, setPaused] = useState(false);
  const [callModalOpen, setCallModalOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-[calc(100svh-72px)] lg:min-h-[calc(100svh-84px)] flex items-end lg:items-center overflow-hidden bg-background">
        {/* Animated Full-Bleed Hero Visual */}
        <div className="absolute inset-0 overflow-hidden bg-[#120f0e]">
          <Image
            src={STUDIO_IMAGES.heroGanachePour}
            alt="Slow-motion dark Belgian chocolate ganache pouring over a luxury cake"
            fill
            priority
            unoptimized
            sizes="100vw"
            className={`video-motion object-cover object-center ${paused ? 'paused' : ''}`}
          />
          <div className="hidden lg:block absolute inset-0 hero-scrim" />
          <div className="lg:hidden absolute inset-0 mobile-hero-scrim" />
          <div className="absolute inset-0 hero-gold-glow pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-20 lg:py-24">
          <div className="max-w-2xl flex flex-col items-start gap-4 lg:gap-7">
            {/* Mobile rating pill matching Mobile_View__390px_.html */}
            <div className="lg:hidden inline-flex items-center gap-2 rounded-full border hairline-border bg-surface-card/85 backdrop-blur-md px-3.5 py-1.5">
              <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-gold-highlight">
                4.8★
              </span>
              <span className="font-body text-[12px] font-medium text-body-text">
                1,957+ Nagpur Reviews
              </span>
            </div>

            <span className="inline-flex items-center rounded-full border hairline-border bg-background/65 backdrop-blur-sm px-3.5 py-1 lg:border-0 lg:bg-transparent lg:backdrop-blur-none lg:px-0 lg:py-0 font-kicker text-[12px] lg:text-[14px] leading-[18px] tracking-[2px] font-semibold uppercase text-primary [text-shadow:0_1px_8px_rgba(0,0,0,0.65)] lg:[text-shadow:none]">
              — ZERO MILE · NAGPUR
            </span>

            <h1 className="font-display text-[36px] leading-[40px] sm:text-[50px] sm:leading-[54px] lg:text-[64px] lg:leading-[68px] tracking-[-0.75px] lg:tracking-[-1.5px] font-extrabold text-on-surface uppercase text-balance">
              CRAFTED
              <br />
              <span className="text-gold-highlight">FRESH.</span>
              <br />
              BAKED DAILY.
            </h1>

            <p className="font-body text-[15px] leading-[24px] lg:text-[17px] lg:leading-[27px] text-body-text max-w-lg text-pretty">
              Bespoke celebration cakes, slow-poured Belgian chocolate truffles, and 100% eggless
              artisanal bakes—handcrafted to order near Zero Mile, Nagpur.
            </p>

            {/* 3 Action Buttons (Full width stack on mobile, inline on desktop) */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 lg:gap-3 pt-1">
              <Link
                href="/inquiry"
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-7 py-3.5 font-button text-[14px] leading-[18px] tracking-[1.4px] font-semibold uppercase transition-colors duration-150 hover:bg-gold-highlight whitespace-nowrap"
              >
                SEND INQUIRY →
              </Link>

              <Link
                href="/inquiry#whatsapp-card"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-7 py-3.5 font-button text-[14px] leading-[18px] tracking-[1.4px] font-semibold uppercase transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span>WHATSAPP INQUIRY</span>
              </Link>

              <button
                type="button"
                onClick={() => setCallModalOpen(true)}
                className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full border border-on-surface/25 bg-surface-card/60 backdrop-blur-md text-on-surface px-7 py-3.5 font-button text-[14px] leading-[18px] tracking-[1.4px] font-semibold uppercase transition-colors duration-150 hover:border-primary hover:text-primary whitespace-nowrap cursor-pointer"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>CALL NOW</span>
              </button>
            </div>

            {/* Inline Stats (Desktop/Tablet) */}
            <div className="hidden sm:flex flex-wrap items-center gap-6 pt-4 border-t hairline-border text-[13px]">
              <div className="flex items-center gap-2">
                <span className="font-stat text-[20px] font-semibold text-on-surface tabular-nums">
                  1,957+
                </span>
                <span className="text-muted-text">Reviews</span>
              </div>
              <span className="h-4 w-px bg-border-hairline" aria-hidden="true" />
              <div className="flex items-center gap-1.5">
                <span className="font-stat text-[20px] font-semibold text-gold-highlight tabular-nums">
                  4.8★
                </span>
                <span className="text-muted-text">Rating</span>
              </div>
              <span className="h-4 w-px bg-border-hairline" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <span className="font-stat text-[20px] font-semibold text-on-surface tabular-nums">
                  100%
                </span>
                <span className="text-muted-text">Fresh</span>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Scroll Cue (Desktop) */}
        <a
          href="#our-story"
          className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-muted-text hover:text-primary transition-colors duration-150"
        >
          <span className="font-kicker text-[12px] tracking-[2.4px] font-semibold uppercase">
            SCROLL
          </span>
          <ArrowDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </a>

        {/* Circular Frosted Pause/Play Toggle (Top-right below header, clear of WhatsApp FAB) */}
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Play background animation' : 'Pause background animation'}
          className="absolute top-5 right-5 lg:top-6 lg:right-8 z-20 inline-flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full border hairline-border bg-surface-card/75 backdrop-blur-md text-on-surface hover:border-primary hover:text-primary transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {paused ? (
            <Play className="h-4 w-4 ml-0.5" strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          )}
        </button>
      </section>

      <CallStudioModal open={callModalOpen} onClose={() => setCallModalOpen(false)} />
    </>
  );
}
