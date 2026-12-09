import type { Metadata } from 'next';
import { HomePageClient } from './home-client';

const site = 'https://www.indiauncharted.com';

export const metadata: Metadata = {
  title: 'Private India Tours & Tailor-Made Holidays | India Uncharted',
  description: 'Plan a private, tailor-made India holiday with local insight. Explore Rajasthan, the Golden Triangle, Goa, Kashmir, wildlife, heritage and wellness journeys with India Uncharted.',
  alternates: { canonical: site },
  openGraph: {
    title: 'Private India Tours & Tailor-Made Holidays | India Uncharted',
    description: 'Discover India through private, tailor-made journeys across Rajasthan, the Golden Triangle, Goa, Kashmir, wildlife and heritage destinations.',
    url: site,
    siteName: 'India Uncharted',
    type: 'website',
    locale: 'en_IN'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Private India Tours & Tailor-Made Holidays | India Uncharted',
    description: 'Discover private, tailor-made journeys across India with India Uncharted.'
  },
  robots: { index: true, follow: true }
};

export default function Home() {
  return <HomePageClient />;
}
