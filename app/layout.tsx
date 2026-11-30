import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = {
  title: { default: 'India Uncharted | India Tours 2027, Group Departures & Private Holidays', template: '%s | India Uncharted' },
  description: 'Plan India holidays for 2027 with India Uncharted: Rajasthan tours, Golden Triangle journeys, Kerala holidays, Goa wellness retreats, group departures and private tailor-made trips.',
  keywords: ['India tour packages','India holiday packages','private India tours','Rajasthan tour packages','Golden Triangle tour','Goa yoga retreat','Ayurveda retreat India','Kerala holiday packages','Kashmir tours','India travel blog'],
  metadataBase: new URL('https://india-uncharted.vercel.app'),
  alternates: { canonical: '/' },
  openGraph: { title: 'India Uncharted | Discover India Uncharted the Ordinary', description: 'India tour packages, private tailor-made holidays, yoga retreats and Ayurveda wellness journeys across India.', type: 'website', url: 'https://india-uncharted.vercel.app', siteName: 'India Uncharted' },
  twitter: { card: 'summary_large_image', title: 'India Uncharted | Private India Tours & Retreats', description: 'Discover tailor-made journeys, local experiences and wellness holidays across India.' },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
