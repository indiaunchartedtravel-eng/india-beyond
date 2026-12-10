import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const siteUrl = 'https://indiauncharted.com';
const defaultTitle = 'India Tours & Tailor-Made Holidays | India Uncharted';
const defaultDescription = 'Discover India through tailor-made tours, Rajasthan holidays, Golden Triangle routes, Goa wellness escapes and private journeys planned around you.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: '%s | India Uncharted' },
  description: defaultDescription,
  keywords: ['India tours', 'tailor-made India holidays', 'private India tours', 'Rajasthan tour packages', 'Golden Triangle tours', 'Goa wellness holidays', 'India travel planner'],
  alternates: { canonical: '/' },
  openGraph: { title: defaultTitle, description: defaultDescription, type: 'website', url: siteUrl, siteName: 'India Uncharted', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title: defaultTitle, description: defaultDescription },
  robots: { index: true, follow: true }
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: 'India Uncharted',
  url: siteUrl,
  description: 'Tailor-made tours and private travel experiences across India.'
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />{children}</body></html>;
}
