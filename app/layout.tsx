import type { Metadata } from 'next';
import { Sora, Oswald, Plus_Jakarta_Sans } from 'next/font/google';
import { GoogleMapsQuotaBanner } from '@/components/GoogleMapsQuotaBanner';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-sora',
  display: 'swap',
});

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const SHARE_IMAGE_URL =
  'https://errorvaibhav.github.io/Demo-food-website/images/hero_ganache_pour.jpg';

export const metadata: Metadata = {
  title: 'Cake Studio — Custom Artisanal Cakes near Zero Mile, Nagpur',
  description:
    'Bespoke celebration cakes, slow-poured Belgian chocolate truffles, and 100% eggless artisanal bakes crafted fresh daily near Zero Mile, Nagpur.',
  openGraph: {
    title: 'Cake Studio — Custom Artisanal Cakes near Zero Mile, Nagpur',
    description:
      'Bespoke celebration cakes, slow-poured Belgian chocolate truffles, and 100% eggless artisanal bakes crafted fresh daily near Zero Mile, Nagpur.',
    url: 'https://errorvaibhav.github.io/Demo-food-website/',
    siteName: 'Cake Studio',
    type: 'website',
    images: [
      {
        url: SHARE_IMAGE_URL,
        width: 1200,
        height: 675,
        alt: 'Slow-motion dark Belgian chocolate ganache pouring over a luxury Cake Studio cake',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cake Studio — Custom Artisanal Cakes near Zero Mile, Nagpur',
    description:
      'Bespoke celebration cakes, slow-poured Belgian chocolate truffles, and 100% eggless artisanal bakes crafted fresh daily near Zero Mile, Nagpur.',
    images: [SHARE_IMAGE_URL],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${sora.variable} ${oswald.variable} ${plusJakartaSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-background text-body-text font-body antialiased selection:bg-primary selection:text-on-primary"
      >
        <GoogleMapsQuotaBanner />
        {children}
      </body>
    </html>
  );
}
