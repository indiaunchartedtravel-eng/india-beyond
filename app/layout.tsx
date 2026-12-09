import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const siteUrl = 'https://www.indiauncharted.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Private India Tours & Tailor-Made Holidays | India Uncharted', template: '%s | India Uncharted' },
  description: 'Plan a private, tailor-made India holiday with local insight. Explore Rajasthan, the Golden Triangle, Goa, Kashmir, wildlife, heritage and wellness journeys with India Uncharted.',
  keywords: ['private India tours', 'tailor-made India holidays', 'luxury India tours', 'Rajasthan private tours', 'Golden Triangle tour India', 'India wildlife tours', 'Goa wellness retreats'],
  alternates: { canonical: '/' },
  openGraph: { title: 'Private India Tours & Tailor-Made Holidays | India Uncharted', description: 'Discover private, tailor-made journeys across India, from Rajasthan and the Golden Triangle to wildlife, heritage and wellness destinations.', type: 'website', url: siteUrl, siteName: 'India Uncharted', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title: 'Private India Tours & Tailor-Made Holidays | India Uncharted', description: 'Discover tailor-made journeys and local experiences across India with India Uncharted.' },
  robots: { index: true, follow: true }
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: 'India Uncharted',
  url: siteUrl,
  description: 'Private, tailor-made tours and travel experiences across India.'
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />{children}</body></html>;
}
