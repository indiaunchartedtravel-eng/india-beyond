import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import PrivacyAnalytics from './components/privacy-analytics';

export const metadata: Metadata = {
  title: { default: 'India Beyond | Private India Tours, Holidays & Wellness Retreats', template: '%s | India Beyond' },
  description: 'Plan a memorable India holiday with private tours, Rajasthan and Golden Triangle journeys, Kerala escapes, Goa yoga retreats, Ayurveda stays and tailor-made travel across India.',
  keywords: ['India tour packages','India private tours','Rajasthan tour','Kerala holidays','Goa yoga retreat','Ayurveda retreat India','Panchakarma Kerala','surf and yoga retreat India','Kashmir holiday','India wellness holidays'],
  metadataBase: new URL('https://india-beyond.vercel.app'),
  alternates: { canonical: '/' },
  openGraph: { title: 'India Beyond | Discover India Beyond the Ordinary', description: 'Private tours, tailor-made holidays, yoga and Ayurveda retreats across India.', type: 'website', url: 'https://india-beyond.vercel.app', siteName: 'India Beyond' },
  twitter: { card: 'summary_large_image', title: 'India Beyond | Private India Tours & Retreats', description: 'Discover tailor-made journeys, local experiences and wellness holidays across India.' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}<PrivacyAnalytics /></body></html>;
}
