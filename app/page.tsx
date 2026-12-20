import type { Metadata } from 'next';
import { HomePageClient } from './home-client';
import { preload } from 'react-dom';

const site = 'https://indiauncharted.com';
const pageTitle = 'India Tours & Tailor-Made Holidays | India Uncharted';
const pageDescription = 'Plan private India tours and tailor-made holidays with India Uncharted. Explore Rajasthan, the Golden Triangle, Goa, Kerala and journeys across India.';

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: site },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: site,
    siteName: 'India Uncharted',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hawa%20Mahal%2C%20Jaipur%2C%20Rajasthan.JPG?width=1400?auto=format&fit=crop&w=1200&q=85', width: 1200, height: 630, alt: 'Rajasthan heritage landscape in India' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['https://commons.wikimedia.org/wiki/Special:FilePath/Hawa%20Mahal%2C%20Jaipur%2C%20Rajasthan.JPG?width=1400?auto=format&fit=crop&w=1200&q=85']
  },
  robots: { index: true, follow: true }
};

export default function Home() {
  preload('https://commons.wikimedia.org/wiki/Special:FilePath/Hawa%20Mahal%2C%20Jaipur%2C%20Rajasthan.JPG?width=1400?auto=format&fit=crop&w=1600&q=78', { as: 'image', fetchPriority: 'high' });
  return <HomePageClient />;
}
