'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '@/lib/cake-data';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="scroll-mt-24 py-16 lg:py-28 bg-surface-band border-t hairline-border">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-10">
        <div className="flex flex-col items-center text-center gap-2">
          <span className="font-kicker text-[14px] tracking-[2px] font-semibold uppercase text-primary">
            — QUESTIONS
          </span>
          <h2 className="font-headline text-[30px] leading-[36px] lg:text-[48px] lg:leading-[54px] tracking-[-0.5px] lg:tracking-[-1px] font-extrabold text-on-surface">
            Frequently Asked.
          </h2>
        </div>

        <div className="divide-y divide-border-hairline border-y border-border-hairline">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
                >
                  <span className="font-title text-[17px] lg:text-[20px] leading-[26px] lg:leading-[28px] font-bold text-on-surface">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
                      isOpen
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'hairline-border text-on-surface'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-8 lg:pr-12 font-body text-[15px] leading-[24px] text-body-text">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
