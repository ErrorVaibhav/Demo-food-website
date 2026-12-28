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
  { label: 'Home', hash: '#top', href: '/', key: 'home' },
  { label: 'Our Story', hash: '#our-story', href: '/#our-story', key: 'our-story' },
  { label: 'Cakes', hash: '#cakes', href: '/#cakes', key: 'cakes' },
  { label: 'Gallery', hash: '#gallery', href: '/#gallery', key: 'gallery' },
  { label: 'Reviews', hash: '#reviews', href: '/#reviews', key: 'reviews' },
  { label: 'FAQ', hash: '#faq', href: '/#faq', key: 'faq' },
  { label: 'Inquiry', hash: null, href: '/inquiry', key: 'inquiry' },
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
      <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b hairline-border">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 h-[72px] lg:h-[84px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Wordmark */}
          {activeRoute === 'home' ? (
            <a
              href="#top"
              className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-2"
            >
              <span className="inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full border border-primary/45 bg-surface-card text-primary transition-colors duration-200 group-hover:border-primary">
                <Cake className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="font-display text-[18px] lg:text-[21px] font-extrabold tracking-[-0.02em] text-on-surface uppercase whitespace-nowrap">
                CAKE STUDIO
              </span>
            </a>
          ) : (
            <Link
              href="/"
              prefetch={false}
              className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-2"
            >
              <span className="inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full border border-primary/45 bg-surface-card text-primary transition-colors duration-200 group-hover:border-primary">
                <Cake className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="font-display text-[18px] lg:text-[21px] font-extrabold tracking-[-0.02em] text-on-surface uppercase whitespace-nowrap">
                CAKE STUDIO
              </span>
            </Link>
          )}

          {/* Centered Desktop Nav */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 xl:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive =
                (activeRoute === 'home' && link.key === 'home') ||
                (activeRoute === 'inquiry' && link.key === 'inquiry');
              const className = `py-1 font-label text-[14px] tracking-[0.1px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm border-b-2 ${
                isActive
                  ? 'text-on-surface font-semibold border-primary'
                  : 'text-on-surface/85 font-medium hover:text-on-surface border-transparent'
              }`;

              if (activeRoute === 'home' && link.hash) {
                return (
                  <a key={link.key} href={link.hash} className={className}>
                    {link.label}
                  </a>
                );
              }

              return (
                <Link
                  key={link.key}
                  href={link.href}
                  prefetch={link.hash ? false : undefined}
                  className={className}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => setCallModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 font-label text-[14px] font-semibold text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
            >
              <Phone className="h-[18px] w-[18px] text-primary" strokeWidth={1.7} aria-hidden="true" />
              <span>Call Now</span>
            </button>

            <Link
              href={activeRoute === 'inquiry' ? '#whatsapp-card' : '/inquiry#whatsapp-card'}
              aria-label="WhatsApp Inquiry"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-on-whatsapp transition-opacity duration-150 hover:opacity-90 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp"
            >
              <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
            </Link>

            <Link
              href={activeRoute === 'inquiry' ? '#inquiry-form' : '/inquiry'}
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary text-on-primary px-6 font-button text-[13px] font-bold tracking-[1.2px] uppercase transition-colors duration-150 hover:bg-gold-highlight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-highlight"
            >
              INQUIRE NOW
            </Link>
          </div>

          {/* Mobile Compact Actions */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link
              href={activeRoute === 'inquiry' ? '#inquiry-form' : '/inquiry'}
              className="rounded-full bg-primary text-on-primary px-4 py-2 font-button text-[12px] font-bold tracking-[1.2px] uppercase transition-colors hover:bg-gold-highlight whitespace-nowrap"
            >
              INQUIRE
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border hairline-border bg-surface-card text-on-surface hover:border-primary transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation (fixed overlay outside header so header height stays 72px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed left-0 right-0 top-[72px] bottom-0 z-40 bg-black/60 backdrop-blur-[2px] cursor-default"
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden fixed left-0 right-0 top-[72px] z-50 max-h-[calc(100svh-72px)] overflow-y-auto border-b border-t hairline-border bg-surface-band/95 backdrop-blur-lg px-5 py-4 shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    (activeRoute === 'home' && link.key === 'home') ||
                    (activeRoute === 'inquiry' && link.key === 'inquiry');
                  const className = `px-3 py-2.5 rounded-lg font-label text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-primary bg-surface-card'
                      : 'text-body-text hover:text-on-surface hover:bg-surface-card/60'
                  }`;

                  if (activeRoute === 'home' && link.hash) {
                    return (
                      <a
                        key={link.key}
                        href={link.hash}
                        onClick={() => setMobileMenuOpen(false)}
                        className={className}
                      >
                        {link.label}
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={link.key}
                      href={link.href}
                      prefetch={link.hash ? false : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={className}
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
          </>
        )}
      </AnimatePresence>

      <CallStudioModal open={callModalOpen} onClose={() => setCallModalOpen(false)} />
    </>
  );
}
