'use client';

import { useState, useEffect } from 'react';
import { Phone, Copy, Check, X, MapPin, Clock } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_INFO } from '@/lib/cake-data';

interface CallStudioModalProps {
  open: boolean;
  onClose: () => void;
}

export function CallStudioModal({ open, onClose }: CallStudioModalProps) {
  const [copied, setCopied] = useState(false);
  const [showDemoNotice, setShowDemoNotice] = useState(false);

  const handleClose = () => {
    setShowDemoNotice(false);
    setCopied(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowDemoNotice(false);
        setCopied(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.phoneDisplayShort);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="call-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-surface-card border hairline-border p-7 flex flex-col gap-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-primary">
                  DIRECT STUDIO LINE
                </span>
                <h2
                  id="call-modal-title"
                  className="font-headline text-[24px] font-extrabold text-on-surface"
                >
                  Call Studio Counter
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border hairline-border bg-surface-band text-body-text hover:text-on-surface hover:border-primary transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-xl bg-surface-band border hairline-border p-5 flex flex-col gap-2">
              <p className="font-stat text-[30px] leading-tight font-semibold text-gold-highlight tabular-nums">
                {STUDIO_INFO.phoneDisplayShort}
              </p>
              <p className="font-body text-[13px] text-muted-text">
                Demo contact number for this client presentation mockup. Speak directly with our
                counter for same-day pickup or custom tier consultations.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 text-[13px] text-body-text">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-primary shrink-0" strokeWidth={1.6} />
                <span>{STUDIO_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-primary shrink-0" strokeWidth={1.6} />
                <span>{STUDIO_INFO.hours}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowDemoNotice(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-button text-[12px] tracking-[1.2px] font-semibold uppercase hover:bg-gold-highlight transition-colors cursor-pointer"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>Dial Studio</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border hairline-border bg-surface-band text-on-surface px-6 py-3 font-button text-[12px] tracking-[1.2px] font-semibold uppercase hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-whatsapp" strokeWidth={2} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      <span>Copy Number</span>
                    </>
                  )}
                </button>
              </div>
              {showDemoNotice && (
                <p
                  role="status"
                  className="rounded-lg border border-primary/35 bg-primary/10 px-3.5 py-2.5 text-center font-body text-[12px] text-gold-highlight"
                >
                  Demo preview — real number will be linked on launch
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
