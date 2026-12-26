'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Phone,
  MessageCircle,
  Copy,
  Check,
  X,
  ExternalLink,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CAKE_CATEGORIES,
  CAKE_FLAVOURS,
  CAKE_WEIGHTS,
  TIME_SLOTS,
  STUDIO_INFO,
} from '@/lib/cake-data';
import { NagpurMapCard } from './NagpurMapCard';
import { CallStudioModal } from './CallStudioModal';

interface SavedInquiry {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  category: string;
  flavour: string;
  weight: string;
  diet: 'Eggless' | 'With Egg';
  fulfilment: 'Store Pickup' | 'Delivery';
  date: string;
  timeSlot: string;
  notes: string;
}

const STORAGE_KEY = 'cake_studio_inquiry_drafts_v1';

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

function isValidPhoneNumber(raw: string): boolean {
  const digits = normalizePhoneDigits(raw);
  return digits.length >= 10 && digits.length <= 15;
}

function buildWhatsAppMessage(draft: Omit<SavedInquiry, 'id' | 'createdAt'>): string {
  const lines = [
    'Hello, I would like to inquire about a custom cake order near Zero Mile, Nagpur:',
    '',
    `Name: ${draft.name.trim() || 'Guest'}`,
    `Customer Phone / WhatsApp: ${draft.phone.trim() || 'Not provided'}`,
    `Category: ${draft.category}`,
    `Flavour: ${draft.flavour}`,
    `Weight: ${draft.weight}`,
    `Dietary Preference: ${draft.diet}`,
    `Fulfilment: ${draft.fulfilment}`,
    `Celebration Date: ${draft.date || 'To be confirmed'}`,
    `Preferred Time Slot: ${draft.timeSlot}`,
  ];
  if (draft.notes.trim()) {
    lines.push(`Message / Design Notes: ${draft.notes.trim()}`);
  }
  lines.push('', 'Please confirm availability and share pricing. Thank you!');
  return lines.join('\n');
}

interface InquiryFormExperienceProps {
  mapsApiKey: string;
}

export function InquiryFormExperience({ mapsApiKey }: InquiryFormExperienceProps) {
  const searchParams = useSearchParams();

  const qCategory = searchParams.get('category');
  const qFlavour = searchParams.get('flavour');
  const qWeight = searchParams.get('weight');
  const qDiet = searchParams.get('diet');
  const qNotes = searchParams.get('notes');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<string>(() =>
    qCategory && (CAKE_CATEGORIES as readonly string[]).includes(qCategory)
      ? qCategory
      : CAKE_CATEGORIES[0]
  );
  const [flavour, setFlavour] = useState<string>(() =>
    qFlavour && (CAKE_FLAVOURS as readonly string[]).includes(qFlavour)
      ? qFlavour
      : CAKE_FLAVOURS[0]
  );
  const [weight, setWeight] = useState<string>(() =>
    qWeight && (CAKE_WEIGHTS as readonly string[]).includes(qWeight) ? qWeight : '1 kg'
  );
  const [diet, setDiet] = useState<'Eggless' | 'With Egg'>(() =>
    qDiet === 'With Egg' ? 'With Egg' : 'Eggless'
  );
  const [fulfilment, setFulfilment] = useState<'Store Pickup' | 'Delivery'>('Store Pickup');
  const [date, setDate] = useState<string>(() => getTomorrowIso());
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [notes, setNotes] = useState<string>(() => qNotes ?? '');

  const [copied, setCopied] = useState(false);
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showBriefPreview, setShowBriefPreview] = useState(false);
  const [whatsappSheetOpen, setWhatsappSheetOpen] = useState(false);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  // Hydrate saved local drafts after mount
  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as SavedInquiry[];
          if (Array.isArray(parsed)) setSavedInquiries(parsed.slice(0, 5));
        }
      } catch {
        // ignore storage failures
      }
    }, 0);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!whatsappSheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWhatsappSheetOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [whatsappSheetOpen]);

  const formattedMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        name,
        phone,
        category,
        flavour,
        weight,
        diet,
        fulfilment,
        date,
        timeSlot,
        notes,
      }),
    [name, phone, category, flavour, weight, diet, fulfilment, date, timeSlot, notes]
  );

  // Target the studio's WhatsApp number with the customer's verified phone included in the brief
  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  // Direct verification link for the customer's entered phone number
  const customerWaDigits = normalizePhoneDigits(phone);
  const customerWaTarget =
    customerWaDigits.length === 10 ? `91${customerWaDigits}` : customerWaDigits;
  const verifyCustomerWhatsappUrl = `https://wa.me/${customerWaTarget}?text=${encodeURIComponent(
    `Hello ${name.trim() || 'there'}, confirming your custom cake inquiry (${category}, ${weight}, ${flavour}) for ${date || 'your upcoming celebration'}.`
  )}`;

  const persistDraft = () => {
    const entry: SavedInquiry = {
      id: `${Date.now()}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      }),
      name: name.trim(),
      phone: phone.trim(),
      category,
      flavour,
      weight,
      diet,
      fulfilment,
      date,
      timeSlot,
      notes,
    };
    const next = [entry, ...savedInquiries].slice(0, 5);
    setSavedInquiries(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage failures
    }
  };

  const validateRequiredFields = (): boolean => {
    let valid = true;
    if (!name.trim()) {
      setNameError('Please enter your full name.');
      valid = false;
    } else {
      setNameError('');
    }

    if (!phone.trim()) {
      setPhoneError(
        'Phone / WhatsApp number is compulsory to confirm your order and prevent prank inquiries.'
      );
      valid = false;
    } else if (!isValidPhoneNumber(phone)) {
      setPhoneError('Please enter a valid 10-digit phone number (with country code if outside India).');
      valid = false;
    } else {
      setPhoneError('');
    }

    if (!valid) {
      if (!name.trim()) {
        document.getElementById('field-name')?.focus();
      } else {
        document.getElementById('field-phone')?.focus();
      }
    }
    return valid;
  };

  const handleCopy = async () => {
    if (!validateRequiredFields()) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
    } catch {
      // fallback silently in restricted clipboard contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateRequiredFields()) return;
    persistDraft();
    setWhatsappSheetOpen(true);
  };

  const handleOpenWhatsAppCard = () => {
    if (!validateRequiredFields()) {
      document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setWhatsappSheetOpen(true);
  };

  const loadDraft = (item: SavedInquiry) => {
    setName(item.name === 'Guest' ? '' : item.name);
    setPhone(item.phone ?? '');
    setCategory(item.category);
    setFlavour(item.flavour);
    setWeight(item.weight);
    setDiet(item.diet);
    setFulfilment(item.fulfilment);
    setDate(item.date);
    setTimeSlot(item.timeSlot);
    setNotes(item.notes);
    setNameError('');
    setPhoneError('');
  };

  const deleteDraft = (id: string) => {
    const next = savedInquiries.filter((entry) => entry.id !== id);
    setSavedInquiries(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage failures
    }
  };

  return (
    <>
      <section id="inquiry-form" className="py-12 lg:py-16 bg-background">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT (58% -> 7 cols): DARK INQUIRY FORM CARD */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <form
              onSubmit={handleSubmitWhatsApp}
              noValidate
              className="rounded-[18px] bg-surface-card border hairline-border p-6 sm:p-8 flex flex-col gap-6"
            >
              {/* Full Name + Compulsory Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-[13px] font-medium text-on-surface">
                    Full Name <span className="text-primary">*</span>
                  </span>
                  <input
                    id="field-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    placeholder="e.g. Aarav Deshmukh"
                    className={`rounded-[12px] bg-surface-band border px-4 py-3 font-body text-[15px] text-on-surface placeholder:text-muted-text focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none ${
                      nameError ? 'border-primary' : 'hairline-border'
                    }`}
                  />
                  {nameError && (
                    <span className="text-[12px] font-medium text-gold-highlight">{nameError}</span>
                  )}
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-[13px] font-medium text-on-surface">
                    Phone / WhatsApp Number <span className="text-primary">*</span>
                  </span>
                  <input
                    id="field-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (phoneError) setPhoneError('');
                    }}
                    placeholder="e.g. +91 98765 43210"
                    className={`rounded-[12px] bg-surface-band border px-4 py-3 font-body text-[15px] text-on-surface placeholder:text-muted-text focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums ${
                      phoneError ? 'border-primary' : 'hairline-border'
                    }`}
                  />
                  {phoneError ? (
                    <span className="text-[12px] font-medium text-gold-highlight">
                      {phoneError}
                    </span>
                  ) : (
                    <span className="text-[12px] leading-[17px] text-muted-text">
                      Required to verify genuine orders, coordinate pickup, and confirm cake
                      details on WhatsApp.
                    </span>
                  )}
                </label>
              </div>

              {/* Category + Flavour */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-[13px] font-medium text-on-surface">
                    Cake Category
                  </span>
                  <select
                    id="field-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded-[12px] bg-surface-band border hairline-border px-4 py-3 font-body text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CAKE_CATEGORIES.map((opt) => (
                      <option key={opt} value={opt} className="bg-surface-card text-on-surface">
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-[13px] font-medium text-on-surface">
                    Flavour
                  </span>
                  <select
                    id="field-flavour"
                    value={flavour}
                    onChange={(e) => setFlavour(e.target.value)}
                    className="rounded-[12px] bg-surface-band border hairline-border px-4 py-3 font-body text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {CAKE_FLAVOURS.map((opt) => (
                      <option key={opt} value={opt} className="bg-surface-card text-on-surface">
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Cake Weight Pills */}
              <div className="flex flex-col gap-2.5">
                <span className="font-label text-[13px] font-medium text-on-surface">
                  Cake Weight
                </span>
                <div className="flex flex-wrap gap-2.5" role="group" aria-label="Cake weight">
                  {CAKE_WEIGHTS.map((w) => {
                    const active = weight === w;
                    return (
                      <button
                        key={w}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setWeight(w)}
                        className={`rounded-full border px-4 py-2 font-button text-[12px] tracking-[1.2px] font-semibold uppercase transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-primary bg-primary text-on-primary'
                            : 'hairline-border bg-surface-band text-body-text hover:border-primary'
                        }`}
                      >
                        {w}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Eggless / With Egg + Delivery / Store Pickup Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2.5">
                  <span className="font-label text-[13px] font-medium text-on-surface">
                    Dietary Preference
                  </span>
                  <div
                    className="grid grid-cols-2 rounded-full bg-surface-band border hairline-border p-1"
                    role="group"
                    aria-label="Dietary preference"
                  >
                    {(['Eggless', 'With Egg'] as const).map((option) => {
                      const active = diet === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setDiet(option)}
                          className={`rounded-full py-2 font-button text-[12px] tracking-[1.2px] font-semibold uppercase transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-primary text-on-primary'
                              : 'text-body-text hover:text-on-surface'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <span className="font-label text-[13px] font-medium text-on-surface">
                    Fulfilment
                  </span>
                  <div
                    className="grid grid-cols-2 rounded-full bg-surface-band border hairline-border p-1"
                    role="group"
                    aria-label="Fulfilment"
                  >
                    {(['Store Pickup', 'Delivery'] as const).map((option) => {
                      const active = fulfilment === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFulfilment(option)}
                          className={`rounded-full py-2 font-button text-[12px] tracking-[1.2px] font-semibold uppercase transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-primary text-on-primary'
                              : 'text-body-text hover:text-on-surface'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Date + Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-[13px] font-medium text-on-surface">
                    Celebration Date
                  </span>
                  <input
                    id="field-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="rounded-[12px] bg-surface-band border hairline-border px-4 py-3 font-body text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-[13px] font-medium text-on-surface">
                    Preferred Time Slot
                  </span>
                  <select
                    id="field-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="rounded-[12px] bg-surface-band border hairline-border px-4 py-3 font-body text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot} className="bg-surface-card text-on-surface">
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Cake Message & Design Notes */}
              <label className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-on-surface">
                  Cake Message &amp; Design Notes
                </span>
                <textarea
                  id="field-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write the message on the cake, colour palette, theme details, or mention if you have a reference photo to share..."
                  className="rounded-[12px] bg-surface-band border hairline-border px-4 py-3 font-body text-[15px] text-on-surface placeholder:text-muted-text focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-y"
                />
              </label>

              {/* Subtle Live Preview Toggle */}
              <div className="border-t hairline-border pt-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setShowBriefPreview((prev) => !prev)}
                  className="self-start font-label text-[12px] font-medium text-muted-text hover:text-gold-highlight transition-colors cursor-pointer"
                >
                  {showBriefPreview
                    ? 'Hide WhatsApp brief preview'
                    : 'Preview formatted WhatsApp brief'}
                </button>
                <AnimatePresence initial={false}>
                  {showBriefPreview && (
                    <motion.pre
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden rounded-[12px] bg-surface-band border hairline-border p-4 font-body text-[13px] leading-[20px] text-body-text whitespace-pre-wrap"
                    >
                      {formattedMessage}
                    </motion.pre>
                  )}
                </AnimatePresence>
              </div>

              {/* Primary & Secondary Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-7 py-4 font-button text-[14px] leading-[18px] tracking-[1.4px] font-semibold uppercase transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>SEND INQUIRY ON WHATSAPP →</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border hairline-border bg-surface-band text-on-surface px-6 py-4 font-button text-[12px] tracking-[1.2px] font-semibold uppercase transition-colors duration-150 hover:border-primary hover:text-primary cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-whatsapp" strokeWidth={2} aria-hidden="true" />
                      <span>COPIED ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      <span>COPY MESSAGE</span>
                    </>
                  )}
                </button>
              </div>

              <p className="font-body text-[12px] leading-[18px] text-muted-text">
                Submitting opens WhatsApp with your details pre-filled so you send the message
                directly from your WhatsApp account—ensuring your number is verified with the
                bakery.
              </p>
            </form>

            {/* Saved Drafts (shown only after saving inquiries locally) */}
            {savedInquiries.length > 0 && (
              <section className="rounded-[18px] bg-surface-card border hairline-border p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-primary">
                    RECENT SAVED BRIEFS
                  </span>
                  <span className="font-body text-[12px] text-muted-text tabular-nums">
                    {savedInquiries.length} saved
                  </span>
                </div>
                <div className="flex flex-col divide-y divide-border-hairline">
                  {savedInquiries.map((draft) => (
                    <div
                      key={draft.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="font-label text-[14px] font-medium text-on-surface truncate">
                          {draft.name} · {draft.category} ({draft.weight})
                        </span>
                        <span className="font-body text-[12px] text-muted-text truncate tabular-nums">
                          {draft.phone ? `${draft.phone} · ` : ''}
                          {draft.flavour} · {draft.date || draft.createdAt}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => loadDraft(draft)}
                          title="Load brief into form"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border hairline-border bg-surface-band text-body-text hover:text-primary hover:border-primary transition-colors cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteDraft(draft.id)}
                          title="Remove saved brief"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border hairline-border bg-surface-band text-body-text hover:text-on-surface hover:border-outline transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* RIGHT (42% -> 5 cols): DEMO CONTACT CARDS + GOOGLE MAP */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* 1. Call Card */}
            <article
              id="call-card"
              className="rounded-[18px] bg-surface-card border hairline-border p-7 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-primary">
                  DIRECT STUDIO LINE
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border hairline-border text-primary">
                  <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>
              <p className="font-stat text-[32px] lg:text-[36px] leading-[40px] tracking-[-0.5px] font-semibold text-on-surface tabular-nums">
                {STUDIO_INFO.phoneDisplayShort}
              </p>
              <p className="font-body text-[13px] leading-[20px] text-muted-text">
                Call our Zero Mile counter for urgent same-day cake availability or custom tier
                consultations.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setCallModalOpen(true)}
                  className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3 font-button text-[12px] tracking-[1.2px] font-semibold uppercase transition-colors duration-150 hover:bg-gold-highlight cursor-pointer whitespace-nowrap"
                >
                  CALL NOW
                </button>
              </div>
            </article>

            {/* 2. WhatsApp Card */}
            <article
              id="whatsapp-card"
              className="rounded-[18px] bg-surface-card border hairline-border p-7 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-whatsapp">
                  INSTANT QUOTE &amp; PHOTO SHARE
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
              </div>
              <h2 className="font-title text-[20px] leading-[28px] font-bold text-on-surface">
                Chat on WhatsApp
              </h2>
              <p className="font-body text-[13px] leading-[20px] text-muted-text">
                Enter your required phone number in the form, then send your inspiration photo and
                cake brief directly via WhatsApp.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleOpenWhatsAppCard}
                  className="inline-flex items-center justify-center rounded-full bg-whatsapp text-on-whatsapp px-6 py-3 font-button text-[12px] tracking-[1.2px] font-semibold uppercase transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  OPEN WHATSAPP INQUIRY
                </button>
              </div>
            </article>

            {/* 3. Real Interactive Google Maps Card (Zero Mile, Nagpur) */}
            <NagpurMapCard mapsApiKey={mapsApiKey} />
          </div>
        </div>
      </section>

      {/* WhatsApp Brief Ready Sheet */}
      <AnimatePresence>
        {whatsappSheetOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="wa-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setWhatsappSheetOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-surface-card border hairline-border p-7 flex flex-col gap-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-whatsapp">
                    PHONE VERIFIED · READY TO SEND
                  </span>
                  <h2
                    id="wa-modal-title"
                    className="font-headline text-[24px] font-extrabold text-on-surface"
                  >
                    Send via WhatsApp
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setWhatsappSheetOpen(false)}
                  aria-label="Close WhatsApp preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border hairline-border bg-surface-band text-body-text hover:text-on-surface hover:border-primary transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>

              <div className="rounded-xl bg-surface-band border hairline-border px-4 py-3 flex items-center justify-between gap-3">
                <span className="font-body text-[12px] text-muted-text">Sender WhatsApp</span>
                <span className="font-label text-[14px] font-semibold text-gold-highlight tabular-nums">
                  {phone.trim()}
                </span>
              </div>

              <pre className="rounded-xl bg-surface-band border hairline-border p-4 font-body text-[13px] leading-[21px] text-body-text whitespace-pre-wrap max-h-60 overflow-y-auto">
                {formattedMessage}
              </pre>

              <p className="font-body text-[12px] leading-[18px] text-muted-text">
                Tap below to open WhatsApp on your device and send this brief directly from your
                WhatsApp account so the bakery receives your verified number. For store callbacks,
                the owner can also message{' '}
                <a
                  href={verifyCustomerWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-highlight hover:underline tabular-nums"
                >
                  {phone.trim()}
                </a>
                .
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp px-6 py-3 font-button text-[12px] tracking-[1.2px] font-semibold uppercase hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>Open WhatsApp &amp; Send</span>
                </a>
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
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CallStudioModal open={callModalOpen} onClose={() => setCallModalOpen(false)} />
    </>
  );
}
