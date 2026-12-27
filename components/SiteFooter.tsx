'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '@/lib/cake-data';
import { CallStudioModal } from './CallStudioModal';

interface SiteFooterProps {
  activeRoute: 'home' | 'inquiry';
}

export function SiteFooter({ activeRoute }: SiteFooterProps) {
  const [callModalOpen, setCallModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-surface-band border-t hairline-border pt-14 lg:pt-16 pb-28 md:pb-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:pr-24">
          <div className="flex flex-col gap-3">
            <span className="font-display text-[20px] font-bold tracking-tight text-on-surface uppercase">
              CAKE STUDIO
            </span>
            <p className="font-body text-[13px] leading-[20px] text-muted-text">
              Artisanal custom cake studio near Zero Mile, Nagpur. Baked fresh daily with Belgian
              couverture and 100% eggless options.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-kicker text-[12px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-primary">
              NAVIGATION
            </span>
            <ul className="flex flex-col gap-2 font-body text-[13px] leading-[20px] text-body-text">
              <li>
                {activeRoute === 'home' ? (
                  <a href="#top" className="hover:text-primary transition-colors">
                    Home
                  </a>
                ) : (
                  <Link href="/" prefetch={false} className="hover:text-primary transition-colors">
                    Home
                  </Link>
                )}
              </li>
              <li>
                {activeRoute === 'home' ? (
                  <a href="#our-story" className="hover:text-primary transition-colors">
                    Our Story
                  </a>
                ) : (
                  <Link
                    href="/#our-story"
                    prefetch={false}
                    className="hover:text-primary transition-colors"
                  >
                    Our Story
                  </Link>
                )}
              </li>
              <li>
                {activeRoute === 'home' ? (
                  <a href="#cakes" className="hover:text-primary transition-colors">
                    Cakes
                  </a>
                ) : (
                  <Link
                    href="/#cakes"
                    prefetch={false}
                    className="hover:text-primary transition-colors"
                  >
                    Cakes
                  </Link>
                )}
              </li>
              <li>
                {activeRoute === 'home' ? (
                  <a href="#gallery" className="hover:text-primary transition-colors">
                    Gallery
                  </a>
                ) : (
                  <Link
                    href="/#gallery"
                    prefetch={false}
                    className="hover:text-primary transition-colors"
                  >
                    Gallery
                  </Link>
                )}
              </li>
              <li>
                <Link href="/inquiry" className="hover:text-primary transition-colors">
                  Inquiry &amp; Order
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-kicker text-[12px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-primary">
              SPECIALTIES
            </span>
            <ul className="flex flex-col gap-2 font-body text-[13px] leading-[20px] text-body-text">
              <li>
                <Link
                  href="/inquiry?category=Custom%20Theme%20Cake"
                  className="hover:text-primary transition-colors"
                >
                  Custom Theme Cakes
                </Link>
              </li>
              <li>
                <Link
                  href="/inquiry?category=Belgian%20Chocolate%20Truffle"
                  className="hover:text-primary transition-colors"
                >
                  Belgian Chocolate Truffle
                </Link>
              </li>
              <li>
                <Link
                  href="/inquiry?category=Wedding%20%2F%20Multi-Tier"
                  className="hover:text-primary transition-colors"
                >
                  Wedding &amp; Tiered Cakes
                </Link>
              </li>
              <li>
                <Link
                  href="/inquiry?category=Photo%20Print%20Cake"
                  className="hover:text-primary transition-colors"
                >
                  Photo Cakes &amp; Cupcakes
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-kicker text-[12px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-primary">
              VISIT &amp; CONTACT
            </span>
            <p className="font-body text-[13px] leading-[20px] text-body-text">
              {STUDIO_INFO.address}
            </p>
            <button
              type="button"
              onClick={() => setCallModalOpen(true)}
              className="text-left font-kicker text-[14px] tracking-[2px] font-semibold text-gold-highlight tabular-nums hover:underline cursor-pointer"
            >
              {STUDIO_INFO.phoneDisplayShort}
            </button>
            <p className="font-body text-[13px] leading-[20px] text-muted-text">
              {STUDIO_INFO.hours}
            </p>
          </div>
        </div>

        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 mt-12 pt-6 border-t hairline-border flex flex-wrap items-center justify-between gap-4 lg:pr-24">
          <span className="font-body text-[13px] text-muted-text">
            © 2026 Cake Studio, Nagpur. Client Presentation Mockup.
          </span>
          <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-muted-text">
            4.8★ RATED · ZERO MILE, NAGPUR
          </span>
        </div>
      </footer>

      {/* Desktop Fixed 60px Pulsing Green WhatsApp FAB */}
      <Link
        href={activeRoute === 'inquiry' ? '#whatsapp-card' : '/inquiry#whatsapp-card'}
        aria-label="WhatsApp Inquiry"
        className="whatsapp-fab hidden md:inline-flex fixed bottom-6 right-6 z-40 h-[60px] w-[60px] items-center justify-center rounded-full bg-whatsapp text-on-whatsapp shadow-2xl transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp"
      >
        <MessageCircle className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
      </Link>

      {/* Mobile Fixed Split Action Bar (matching Mobile_View__390px_.html) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 border-t hairline-border shadow-2xl">
        <button
          type="button"
          onClick={() => setCallModalOpen(true)}
          className="flex items-center justify-center gap-2 bg-primary text-on-primary py-3.5 font-button text-[13px] tracking-[1.4px] font-semibold uppercase cursor-pointer"
        >
          <Phone className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          <span>CALL NOW</span>
        </button>

        <Link
          href={activeRoute === 'inquiry' ? '#whatsapp-card' : '/inquiry#whatsapp-card'}
          className="flex items-center justify-center gap-2 bg-whatsapp text-on-whatsapp py-3.5 font-button text-[13px] tracking-[1.4px] font-semibold uppercase"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          <span>WHATSAPP</span>
        </Link>
      </div>

      <CallStudioModal open={callModalOpen} onClose={() => setCallModalOpen(false)} />
    </>
  );
}
