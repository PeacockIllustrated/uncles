import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import AmbientBackground from '@/components/customer/AmbientBackground';
import SiteNav from '@/components/customer/SiteNav';
import Reveal from '@/components/customer/Reveal';
import MobileBar from '@/components/customer/MobileBar';
import { SITE_URL } from '@/lib/seo';
import './globals.css';
import './site.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

const description =
  "Uncle's is a family-run Italian kitchen in North Shields. Freshly baked panuozzo filled to order, Italian sandwiches, proper coffee and desserts. See the full menu and prices.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Uncle's | Panuozzo & Italian Sandwiches in North Shields",
    template: "%s | Uncle's North Shields",
  },
  description,
  applicationName: "Uncle's",
  keywords: ['panuozzo', 'panuozzo North Shields', 'Italian sandwiches North Shields', 'sandwich shop North Shields', 'Italian coffee North Shields', 'takeaway North Shields'],
  alternates: { canonical: '/' },
  openGraph: {
    title: "Uncle's | Panuozzo & Italian Sandwiches in North Shields",
    description,
    url: '/',
    type: 'website',
    locale: 'en_GB',
    siteName: "Uncle's Panuozzo & Sandwiches",
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: "Uncle's Panuozzo & Sandwiches, North Shields" }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: '#13241D',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable}`}>
      <body>
        <AmbientBackground />
        <SiteNav />
        <Reveal />
        <MobileBar />
        {children}
      </body>
    </html>
  );
}
