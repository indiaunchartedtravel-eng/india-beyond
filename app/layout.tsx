import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import SiteFooter from './components/site-footer';
export const metadata: Metadata = {
  title: { default: 'India Beyond | India Tours 2027, Group Departures & Private Holidays', template: '%s | India Beyond' },
  description: 'Plan India holidays for 2027 with India Beyond: Rajasthan tours, Golden Triangle journeys, Kerala holidays, Goa wellness retreats, group departures and private tailor-made trips.',
  keywords: ['India tour packages','India holiday packages','private India tours','Rajasthan tour packages','Golden Triangle tour','Goa yoga retreat','Ayurveda retreat India','Kerala holiday packages','Kashmir tours','India travel blog'],
  metadataBase: new URL('https://india-beyond.vercel.app'),
  alternates: { canonical: '/' },
  openGraph: { title: 'India Beyond | Discover India Beyond the Ordinary', description: 'India tour packages, private tailor-made holidays, yoga retreats and Ayurveda wellness journeys across India.', type: 'website', url: 'https://india-beyond.vercel.app', siteName: 'India Beyond' },
  twitter: { card: 'summary_large_image', title: 'India Beyond | Private India Tours & Retreats', description: 'Discover tailor-made journeys, local experiences and wellness holidays across India.' },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}<SiteFooter /></body></html>;
}
