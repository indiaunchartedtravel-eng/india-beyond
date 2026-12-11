import type { Metadata } from 'next';
import HomePageV2 from './homepage-v2';

const site = 'https://indiauncharted.com';
const pageTitle = 'Rajasthan Private Tours & Goa Wellness Holidays | India Uncharted';
const pageDescription = 'Explore private Rajasthan heritage journeys and Goa yoga and Ayurveda escapes with India Uncharted. Share your plans and receive a clear written travel proposal.';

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
    locale: 'en_IN',
    images: [{ url: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85', width: 1200, height: 630, alt: 'Rajasthan landscape in India' }]
  },
  twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription },
  robots: { index: true, follow: true }
};

export default function Home() { return <HomePageV2 />; }
