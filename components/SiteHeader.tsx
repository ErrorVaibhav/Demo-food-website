'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Cake, Phone, MessageCircle, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CallStudioModal } from './CallStudioModal';

interface SiteHeaderProps {
  activeRoute: 'home' | 'inquiry';
}

const NAV_LINKS = [
  { label: 'Home', href: '/', key: 'home' },
  { label: 'Our Story', href: '/#our-story', key: 'our-story' },
  { label: 'Cakes', href: '/#cakes', key: 'cakes' },
  { label: 'Gallery', href: '/#gallery', key: 'gallery' },
  { label: 'Reviews', href: '/#reviews', key: 'reviews' },
  { label: 'FAQ', href: '/#faq', key: 'faq' },
  { label: 'Inquiry', href: '/inquiry', key: 'inquiry' },
] as const;

export function SiteHeader({ activeRoute }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [callModalOpen, setCallModalOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b hairline-border">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 lg:gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-2"
          >
            <span className="inline-flex h-8 w-8 lg:h-9 lg:w-9 items-center justify-center rounded-full border border-primary/40 bg-surface-card text-primary transition-colors duration-200 group-hover:border-primary">
              <Cake className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="font-display text-[17px] lg:text-[20px] font-bold tracking-tight text-on-surface uppercase whitespace-nowrap">
              CAKE STUDIO
            </span>
          </Link>

          {/* Centered Desktop Nav */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                (activeRoute === 'home' && link.key === 'home') ||
                (activeRoute === 'inquiry' && link.key === 'inquiry');
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  className={`py-1 font-label text-[13px] font-medium tracking-[0.1px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
                    isActive
                      ? 'text-on-surface border-b-2 border-primary'
                      : 'text-body-text hover:text-on-surface border-b-2 border-transparent'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCallModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 font-label text-[13px] font-medium text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
            >
              <Phone className="h-4 w-4 text-primary" strokeWidth={1.6} aria-hidden="true" />
              <span>Call Now</span>
            </button>

            <Link
              href={activeRoute === 'inquiry' ? '#whatsapp-card' : '/inquiry#whatsapp-card'}
              aria-label="WhatsApp Inquiry"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-whatsapp text-on-whatsapp transition-opacity duration-150 hover:opacity-90 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>

            <Link
              href={activeRoute === 'inquiry' ? '#inquiry-form' : '/inquiry'}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 font-button text-[12px] font-semibold tracking-[1.2px] uppercase transition-colors duration-150 hover:bg-gold-highlight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-highlight"
            >
              INQUIRE NOW
            </Link>
          </div>

          {/* Mobile Compact Actions */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link
              href="/inquiry"
              className="rounded-full bg-primary text-on-primary px-4 py-2 font-button text-[12px] font-semibold tracking-[1.2px] uppercase transition-colors hover:bg-gold-highlight whitespace-nowrap"
            >
              INQUIRE
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border hairline-border bg-surface-card text-on-surface hover:border-primary transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden border-t hairline-border bg-surface-band/95 backdrop-blur-lg px-5 py-4"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    (activeRoute === 'home' && link.key === 'home') ||
                    (activeRoute === 'inquiry' && link.key === 'inquiry');
                  return (
                    <Link
                      key={link.key}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2.5 rounded-lg font-label text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'text-primary bg-surface-card'
                          : 'text-body-text hover:text-on-surface hover:bg-surface-card/60'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCallModalOpen(true);
                  }}
                  className="mt-2 flex items-center gap-2 px-3 py-2.5 rounded-lg font-label text-[15px] font-medium text-on-surface border hairline-border bg-surface-card hover:border-primary transition-colors cursor-pointer"
                >
                  <Phone className="h-4 w-4 text-primary" strokeWidth={1.6} aria-hidden="true" />
                  <span>Call Studio Counter</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <CallStudioModal open={callModalOpen} onClose={() => setCallModalOpen(false)} />
    </>
  );
}
