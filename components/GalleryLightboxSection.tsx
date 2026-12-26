'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, type GalleryItem } from '@/lib/cake-data';

export function GalleryLightboxSection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="py-16 lg:py-28 bg-surface-band border-y hairline-border">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-kicker text-[14px] tracking-[2px] font-semibold uppercase text-primary">
              — RECENT CREATIONS
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[48px] lg:leading-[54px] tracking-[-0.5px] lg:tracking-[-1px] font-extrabold text-on-surface text-balance">
              From Our Zero Mile Kitchen.
            </h2>
          </div>
          <Link
            href="/inquiry"
            className="font-button text-[12px] tracking-[1.2px] font-semibold uppercase text-primary hover:text-gold-highlight hover:underline whitespace-nowrap shrink-0"
          >
            REQUEST CUSTOM DESIGN →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-[18px] overflow-hidden border hairline-border bg-surface-card aspect-[4/3] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                referrerPolicy="no-referrer"
                style={{ objectPosition: item.objectPosition ?? 'center' }}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5">
                <span className="font-kicker text-[11px] tracking-[1.6px] uppercase text-gold-highlight">
                  {item.category} · {item.weightSuggestion}
                </span>
                <span className="font-title text-[17px] font-bold text-on-surface mt-0.5">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-surface-card border hairline-border overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/10] bg-surface-band">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: selectedItem.objectPosition ?? 'center' }}
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close preview"
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur-md border hairline-border text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
              <div className="p-6 sm:p-7 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-kicker text-[12px] tracking-[1.8px] uppercase text-primary">
                    {selectedItem.category} · Suggested {selectedItem.weightSuggestion}
                  </span>
                  <h3
                    id="gallery-modal-title"
                    className="font-headline text-[24px] font-extrabold text-on-surface"
                  >
                    {selectedItem.title}
                  </h3>
                </div>
                <p className="font-body text-[15px] leading-[24px] text-body-text">
                  {selectedItem.description}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={`/inquiry?category=${encodeURIComponent(
                      selectedItem.category
                    )}&flavour=${encodeURIComponent(
                      selectedItem.flavour
                    )}&weight=${encodeURIComponent(
                      selectedItem.weightSuggestion
                    )}&notes=${encodeURIComponent(
                      `Inspired by "${selectedItem.title}" from the Zero Mile gallery.`
                    )}`}
                    onClick={() => setSelectedItem(null)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-button text-[12px] tracking-[1.3px] font-semibold uppercase hover:bg-gold-highlight transition-colors"
                  >
                    <span>Request This Design</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="inline-flex items-center justify-center rounded-full border hairline-border bg-surface-band text-body-text px-5 py-3 font-button text-[12px] tracking-[1.2px] font-semibold uppercase hover:text-on-surface hover:border-primary transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
