import type { Metadata } from 'next';
import { HomePageClient } from './home-client';

const site = 'https://indiauncharted.com';
const pageTitle = 'India Tours & Tailor-Made Holidays | India Uncharted';
const pageDescription = 'Discover private India tours across India, plus Goa wellness holidays with yoga and Ayurveda packages at Nalanda Retreat and Alpa Viram Retreat.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: site },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: site,
    siteName: 'India Uncharted',
    type: 'website',
    locale: 'en_IN'
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription
  },
  robots: { index: true, follow: true }
};

export default function Home() {
  return <HomePageClient />;
}
