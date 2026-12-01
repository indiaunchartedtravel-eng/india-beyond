import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://india-beyond-new.vercel.app').replace(/\/$/, '');

export const metadata: Metadata = {
  title: { default: 'India Beyond | Wellness Retreats & Ayurveda Programmes Across India', template: '%s | India Beyond' },
  description: 'Discover complete yoga, Ayurveda and wellness retreat programmes across India. Explore destinations, compare retreat options and enquire for dates, inclusions and prices with India Beyond.',
  keywords: ['wellness retreats India','Ayurveda retreats India','yoga retreats India','Panchakarma programmes','wellness holidays India','Goa yoga retreat','Kerala Ayurveda retreat','India wellness marketplace'],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  openGraph: { title: 'India Beyond | Wellness Retreats Across India', description: 'Explore complete yoga, Ayurveda and wellness retreat programmes across India.', type: 'website', url: siteUrl, siteName: 'India Beyond' },
  twitter: { card: 'summary_large_image', title: 'India Beyond | Wellness Retreats Across India', description: 'Discover yoga, Ayurveda and complete wellness programmes across India.' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
