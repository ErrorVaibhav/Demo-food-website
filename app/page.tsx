import Link from 'next/link';
import Image from 'next/image';
import { Check, ImageIcon, Sparkles, Clock, ShieldCheck } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { HeroSection } from '@/components/HeroSection';
import { GalleryLightboxSection } from '@/components/GalleryLightboxSection';
import { FaqAccordion } from '@/components/FaqAccordion';
import { HomeActionsRow } from '@/components/HomeActionsRow';
import { ZeroMileGoogleMap } from '@/components/ZeroMileGoogleMap';
import {
  MARQUEE_ITEMS,
  SIGNATURE_COLLECTIONS,
  SPECIALTY_TAGS,
  TESTIMONIALS,
} from '@/lib/cake-data';

export const dynamic = 'force-dynamic';

const COMPACT_TILES = [
  {
    icon: ImageIcon,
    title: 'Photo Cakes',
    subtitle: 'Edible HD prints',
    href: '/inquiry?category=Photo%20Print%20Cake',
  },
  {
    icon: Sparkles,
    title: 'Cupcake Boxes',
    subtitle: 'Sets of 6, 12 & 24',
    href: '/inquiry?category=Cupcake%20Gift%20Box',
  },
  {
    icon: Clock,
    title: 'Same-Day Pickup',
    subtitle: 'Ready in 3–4 hours',
    href: '/inquiry?notes=Urgent%20same-day%20pickup%20inquiry',
  },
  {
    icon: ShieldCheck,
    title: '100% Eggless',
    subtitle: 'Pure veg kitchen',
    href: '/inquiry?diet=Eggless',
  },
];

export default function HomePage() {
  const mapsApiKey =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY || '';

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader activeRoute="home" />

      <main className="flex-1">
        {/* 2. Full-Bleed Hero (Desktop & Mobile) */}
        <HeroSection />

        {/* 3. Thin Marquee Strip */}
        <div className="bg-surface-band border-y hairline-border py-4 overflow-x-auto">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center lg:justify-center gap-6 whitespace-nowrap min-w-max">
            {MARQUEE_ITEMS.map((item, idx) => (
              <div key={item.label} className="flex items-center gap-6">
                <span
                  className={`font-kicker text-[13px] lg:text-[14px] tracking-[2px] font-semibold uppercase ${
                    item.accent ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  {item.label}
                </span>
                {idx < MARQUEE_ITEMS.length - 1 && (
                  <span className="text-primary/60 text-xs" aria-hidden="true">
                    ✦
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 4. Our Story Split (2 Cols) */}
        <section id="our-story" className="py-16 lg:py-28 bg-background">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Photo + Overlapping Gold Badge */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[360px] sm:h-[460px] rounded-[18px] overflow-hidden border hairline-border bg-surface-card">
                <Image
                  src="/images/story_decorating.jpg"
                  alt="Pastry chef piping caramel buttercream rosettes on a custom cake"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-3 lg:-left-4 rounded-full bg-primary text-on-primary px-6 py-3 shadow-xl flex items-center gap-2">
                <span className="font-button text-[14px] leading-[18px] tracking-[1.4px] font-semibold uppercase">
                  4.8★ RATED
                </span>
              </div>
            </div>

            {/* Right Copy + 3 Checkmarks + CTA */}
            <div className="lg:col-span-6 flex flex-col items-start gap-6 pt-3 lg:pt-0">
              <span className="font-kicker text-[14px] tracking-[2px] font-semibold uppercase text-primary">
                — OUR STORY
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] lg:text-[48px] lg:leading-[54px] tracking-[-0.5px] lg:tracking-[-1px] font-extrabold text-on-surface text-balance">
                Nagpur’s studio for bespoke celebration cakes.
              </h2>
              <p className="font-body text-[15px] leading-[24px] lg:text-[17px] lg:leading-[27px] text-body-text text-pretty">
                From intimate midnight birthdays to multi-tier wedding centerpieces, every creation
                starts with slow-whisked sponge, pure Belgian couverture chocolate, and zero frozen
                shortcuts.
              </p>

              <ul className="flex flex-col gap-3.5 pt-1">
                {[
                  '100% eggless sponges available across every signature flavour',
                  'Custom colour palettes, edible gold leaf, and photo-print finishes',
                  'Same-day pickup & careful doorstep delivery across Nagpur',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-primary/40 text-primary shrink-0">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="font-body text-[15px] leading-[24px] text-on-surface">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/inquiry"
                  className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-7 py-3.5 font-button text-[14px] leading-[18px] tracking-[1.4px] font-semibold uppercase transition-colors duration-150 hover:bg-gold-highlight whitespace-nowrap"
                >
                  INQUIRE NOW →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 4-Column Hairline Stats Bar */}
        <section className="bg-surface-band border-y hairline-border">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-border-hairline">
            {[
              { value: '1,957+', label: 'VERIFIED GOOGLE REVIEWS', highlight: false },
              { value: '4.8★', label: 'NAGPUR CUSTOMER RATING', highlight: true },
              { value: '365', label: 'DAYS BAKED FRESH', highlight: false },
              { value: '100%', label: 'EGGLESS OPTIONS', highlight: false },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-8 lg:py-10 px-4 lg:px-6 flex flex-col gap-1 ${
                  idx % 2 === 1 ? 'border-l lg:border-l-0 border-border-hairline' : ''
                }`}
              >
                <span
                  className={`font-stat text-[30px] leading-[34px] lg:text-[44px] lg:leading-[48px] tracking-[0.5px] font-semibold tabular-nums ${
                    stat.highlight ? 'text-gold-highlight' : 'text-on-surface'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="font-kicker text-[11px] lg:text-[12px] leading-[16px] tracking-[1.8px] font-semibold uppercase text-muted-text">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Signature Collections Showcase */}
        <section id="cakes" className="py-16 lg:py-28 bg-background">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-10 lg:gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 lg:gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-kicker text-[14px] tracking-[2px] font-semibold uppercase text-primary">
                  — SIGNATURE COLLECTIONS
                </span>
                <h2 className="font-headline text-[30px] leading-[36px] lg:text-[48px] lg:leading-[54px] tracking-[-0.5px] lg:tracking-[-1px] font-extrabold text-on-surface text-balance">
                  Cakes Crafted to Celebrate.
                </h2>
              </div>
              <p className="font-body text-[15px] leading-[24px] text-muted-text max-w-md">
                Choose a signature style or send us your inspiration photo for a bespoke build.
              </p>
            </div>

            {/* 3 Tall Photo-Overlay Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SIGNATURE_COLLECTIONS.map((col) => (
                <Link
                  key={col.id}
                  href={`/inquiry?category=${encodeURIComponent(
                    col.categoryValue
                  )}&flavour=${encodeURIComponent(col.defaultFlavour)}`}
                  className="group relative rounded-[18px] overflow-hidden border hairline-border bg-surface-card min-h-[420px] lg:min-h-[440px] flex flex-col justify-end p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Image
                    src={col.image}
                    alt={col.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: col.imagePosition ?? 'center' }}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                  <div className="relative z-10 flex flex-col gap-2">
                    <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-primary">
                      {col.number}
                    </span>
                    <h3 className="font-headline text-[24px] lg:text-[26px] leading-[32px] tracking-[-0.4px] font-extrabold text-on-surface">
                      {col.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-body-text">
                      {col.description}
                    </p>
                    <span className="pt-2 font-button text-[12px] tracking-[1.2px] font-semibold uppercase text-gold-highlight group-hover:underline">
                      INQUIRE THIS STYLE →
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* 4 Compact Dark Surface Icon Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMPACT_TILES.map((tile) => {
                const Icon = tile.icon;
                return (
                  <Link
                    key={tile.title}
                    href={tile.href}
                    className="rounded-[12px] bg-surface-card border hairline-border p-5 flex items-center gap-4 hover:border-primary/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border hairline-border text-primary shrink-0">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-[17px] leading-[22px] font-bold text-on-surface truncate">
                        {tile.title}
                      </span>
                      <span className="font-body text-[13px] text-muted-text truncate">
                        {tile.subtitle}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Visit & Order Split Card */}
        <section id="location" className="py-16 lg:py-20 bg-surface-band border-y hairline-border">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="rounded-[18px] bg-surface-card border hairline-border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Photo + Frosted Badge */}
              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[380px]">
                <Image
                  src="/images/visit_bakery_display.jpg"
                  alt="Artisanal cake studio display counter near Zero Mile, Nagpur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute top-5 left-5 rounded-full bg-background/80 backdrop-blur-md border hairline-border px-4 py-2">
                  <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-on-surface">
                    ZERO MILE, NAGPUR
                  </span>
                </div>
              </div>

              {/* Right Details */}
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <span className="font-kicker text-[14px] tracking-[2px] font-semibold uppercase text-primary">
                    — VISIT &amp; ORDER
                  </span>
                  <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[42px] tracking-[-0.5px] lg:tracking-[-0.75px] font-extrabold text-on-surface">
                    Zero Mile Stone, Nagpur, Maharashtra
                  </h2>
                  <p className="font-body text-[15px] leading-[24px] text-body-text text-balance">
                    Drop by near Zero Mile in central Nagpur to taste daily truffle slices, browse
                    custom cake albums, or pick up your pre-booked celebration order. Open daily
                    10:00 AM – 10:00 PM.
                  </p>

                  {/* 6 Specialty Metadata Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {SPECIALTY_TAGS.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border hairline-border bg-surface-band px-3.5 py-1.5 font-label text-[12px] font-medium text-body-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <HomeActionsRow tertiaryLabel="OPEN INQUIRY FORM" tertiaryHref="/inquiry" />
              </div>
            </div>
          </div>
        </section>

        {/* 8. Why Choose Us Split (Reversed) */}
        <section className="py-16 lg:py-28 bg-background">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col items-start gap-6 order-2 lg:order-1">
              <span className="font-kicker text-[14px] tracking-[2px] font-semibold uppercase text-primary">
                — WHY CHOOSE US
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] lg:text-[48px] lg:leading-[54px] tracking-[-0.5px] lg:tracking-[-1px] font-extrabold text-on-surface text-balance">
                Real couverture, zero premixes.
              </h2>
              <p className="font-body text-[15px] leading-[24px] lg:text-[17px] lg:leading-[27px] text-body-text text-pretty">
                Most bakeries rely on commercial stabilizers and day-old sponges. We temper real
                Belgian dark chocolate, whip fresh dairy cream, and bake your sponge the morning of
                your celebration.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-2">
                <div className="rounded-[12px] bg-surface-card border hairline-border p-5 flex flex-col gap-1">
                  <span className="font-title text-[18px] font-bold text-on-surface">
                    Pure Dairy Cream
                  </span>
                  <span className="font-body text-[13px] leading-[20px] text-muted-text">
                    Light, clean finish without artificial aftertaste.
                  </span>
                </div>
                <div className="rounded-[12px] bg-surface-card border hairline-border p-5 flex flex-col gap-1">
                  <span className="font-title text-[18px] font-bold text-on-surface">
                    Custom Precision
                  </span>
                  <span className="font-body text-[13px] leading-[20px] text-muted-text">
                    Share a reference photo and we match every detail.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Photo + Overlapping Gold Badge */}
            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <div className="relative h-[340px] sm:h-[440px] rounded-[18px] overflow-hidden border hairline-border bg-surface-card">
                <Image
                  src="/images/artisan_ingredients_fusion.jpg"
                  alt="Belgian dark chocolate slabs, vanilla pods, saffron, and fresh berries"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 right-3 lg:-right-4 rounded-full bg-primary text-on-primary px-6 py-3 shadow-xl">
                <span className="font-button text-[14px] leading-[18px] tracking-[1.4px] font-semibold uppercase">
                  FRESH DAILY
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 9. 3x2 Rounded Cake Gallery Grid with Lightbox */}
        <GalleryLightboxSection />

        {/* 10. 3 Equal-Height Testimonial Cards */}
        <section id="reviews" className="py-16 lg:py-28 bg-background">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-10 lg:gap-12">
            <div className="flex flex-col gap-2">
              <span className="font-kicker text-[14px] tracking-[2px] font-semibold uppercase text-primary">
                — 4.8★ ON GOOGLE (1,957+ REVIEWS)
              </span>
              <h2 className="font-headline text-[30px] leading-[36px] lg:text-[48px] lg:leading-[54px] tracking-[-0.5px] lg:tracking-[-1px] font-extrabold text-on-surface">
                Loved Across Nagpur.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {TESTIMONIALS.map((review) => (
                <article
                  key={review.id}
                  className="h-full rounded-[18px] bg-surface-card border hairline-border p-7 flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col gap-4">
                    <div
                      className="flex items-center gap-1 text-gold-highlight text-[16px]"
                      aria-label="5 out of 5 stars"
                    >
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                    </div>
                    <p className="font-body text-[15px] leading-[24px] text-body-text">
                      {review.quote}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t hairline-border">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary font-title text-[16px] font-bold shrink-0">
                      {review.initial}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-[16px] leading-[22px] font-bold text-on-surface truncate">
                        {review.name}
                      </span>
                      <span className="font-body text-[13px] text-muted-text truncate">
                        {review.source}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Google Map — Zero Mile, Nagpur */}
            <div className="flex flex-col gap-4 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <span className="font-kicker text-[12px] tracking-[1.8px] font-semibold uppercase text-primary">
                    — FIND US ON GOOGLE MAPS
                  </span>
                  <h3 className="font-title text-[20px] lg:text-[24px] font-bold text-on-surface">
                    Zero Mile, Nagpur
                  </h3>
                </div>
                <span className="font-body text-[13px] text-muted-text">
                  Open Daily · 10:00 AM – 10:00 PM
                </span>
              </div>
              <div className="rounded-[18px] bg-surface-card border hairline-border overflow-hidden">
                <ZeroMileGoogleMap apiKey={mapsApiKey} heightClassName="h-[360px]" />
              </div>
            </div>
          </div>
        </section>

        {/* 11. FAQ Accordion (Centered 820px) */}
        <FaqAccordion />

        {/* 12. Pre-Footer CTA Banner (28px rounded) */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="relative rounded-[28px] overflow-hidden border hairline-border min-h-[320px] lg:min-h-[340px] flex items-center p-8 sm:p-12">
              <Image
                src="/images/hero_ganache_pour.jpg"
                alt="Dark chocolate and caramel cake with warm golden backlight"
                fill
                sizes="(max-width: 1240px) 100vw, 1240px"
                referrerPolicy="no-referrer"
                className="object-cover object-[75%_30%]"
              />
              <div className="absolute inset-0 cta-gold-glow" />

              <div className="relative z-10 max-w-xl flex flex-col items-start gap-6">
                <span className="font-kicker text-[14px] tracking-[2px] font-semibold uppercase text-primary">
                  — BESPOKE ORDERS
                </span>
                <h2 className="font-headline text-[30px] leading-[36px] lg:text-[48px] lg:leading-[54px] tracking-[-0.5px] lg:tracking-[-1px] font-extrabold text-on-surface text-balance">
                  Got a cake idea? Send us a photo.
                </h2>
                <HomeActionsRow
                  tertiaryLabel="OPEN INQUIRY FORM"
                  tertiaryHref="/inquiry"
                  frostedTertiary
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter activeRoute="home" />
    </div>
  );
}
