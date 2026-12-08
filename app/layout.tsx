import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import SiteHeader from './components/site-header';
import SiteFooter from './components/site-footer';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://india-beyond-new.vercel.app').replace(/\/$/, '');

export const metadata: Metadata = {
  title: { default: 'India Tours, Private Holidays & Wellness Retreats | India Beyond', template: '%s | India Beyond' },
  description: 'Plan a tailor-made India holiday with India Beyond. Explore private tours, Rajasthan and Golden Triangle journeys, group trips, yoga retreats and Ayurveda wellness programmes across India.',
  keywords: ['India tour packages','India holiday packages','private India tours','Rajasthan tour packages','Golden Triangle tour','Goa yoga retreat','Ayurveda retreat India','Kerala holiday packages','Kashmir tours','India travel blog'],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: '/' },
  openGraph: { title: 'India Tours, Private Holidays & Wellness Retreats | India Beyond', description: 'Explore private India tours, group journeys, yoga retreats and Ayurveda wellness programmes across India.', type: 'website', url: siteUrl, siteName: 'India Beyond', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title: 'India Beyond | Private India Tours & Retreats', description: 'Discover tailor-made journeys, local experiences and wellness holidays across India.' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
