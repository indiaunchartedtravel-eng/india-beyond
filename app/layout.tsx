import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = {
  title: { default: 'India Beyond | India Tour Packages, Private Holidays & Wellness Retreats', template: '%s | India Beyond' },
  description: 'Explore India tour packages, private Rajasthan and Golden Triangle tours, Goa yoga retreats, Kerala holidays and tailor-made wellness journeys with India Beyond.',
  keywords: ['India tour packages','India holiday packages','private India tours','Rajasthan tour packages','Golden Triangle tour','Goa yoga retreat','Ayurveda retreat India','Kerala holiday packages','Kashmir tours','India travel blog'],
  metadataBase: new URL('https://india-beyond.vercel.app'),
  alternates: { canonical: '/' },
  openGraph: { title: 'India Beyond | Discover India Beyond the Ordinary', description: 'India tour packages, private tailor-made holidays, yoga retreats and Ayurveda wellness journeys across India.', type: 'website', url: 'https://india-beyond.vercel.app', siteName: 'India Beyond' },
  twitter: { card: 'summary_large_image', title: 'India Beyond | Private India Tours & Retreats', description: 'Discover tailor-made journeys, local experiences and wellness holidays across India.' },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
