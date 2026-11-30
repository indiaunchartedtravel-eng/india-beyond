import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const siteUrl = 'https://indiauncharted.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'India Uncharted | India Tours, Private Holidays & Wellness Retreats', template: '%s | India Uncharted' },
  description: 'Plan a thoughtful India holiday with India Uncharted. Explore Rajasthan, the Golden Triangle, Kerala, Goa, Kashmir, private journeys, group departures and yoga and Ayurveda retreats.',
  keywords: ['India tour packages','India holiday packages','private India tours','Rajasthan tour packages','Golden Triangle tour','Goa yoga retreat','Ayurveda retreat India','Kerala holiday packages','Kashmir tours','India travel guide'],
  alternates: { canonical: '/' },
  openGraph: { title: 'India Uncharted | Discover India Uncharted', description: 'India tour packages, private tailor-made holidays, yoga retreats and Ayurveda wellness journeys across India.', type: 'website', url: siteUrl, siteName: 'India Uncharted' },
  twitter: { card: 'summary_large_image', title: 'India Uncharted | Private India Tours & Retreats', description: 'Discover tailor-made journeys, local experiences and wellness holidays across India.' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
