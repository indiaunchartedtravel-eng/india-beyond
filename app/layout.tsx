import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://india-beyond-new.vercel.app').replace(/\\/$/, '');

export const metadata: Metadata = {
  title: { default: 'India Beyond | India Tours, Private Holidays & Wellness Journeys Across India', template: '%s | India Beyond' },
  description: 'Plan holidays across India with India Beyond. Discover private tours, small-group journeys, cultural experiences and complete wellness holidays from the Himalayas to the coast.',
  keywords: ['India tour packages','India holiday packages','private India tours','Rajasthan tour packages','Golden Triangle tour','Goa yoga retreat','Ayurveda retreat India','Kerala holiday packages','Kashmir tours','India travel blog'],
  metadataBase: new URL(site),
  alternates: { canonical: '/' },
  openGraph: { title: 'India Beyond | Discover India Beyond the Ordinary', description: 'Explore India-wide private tours, group journeys, local experiences and complete yoga and Ayurveda wellness holidays.', type: 'website', url: site, siteName: 'India Beyond' },
  twitter: { card: 'summary_large_image', title: 'India Beyond | Private India Tours & Wellness Holidays', description: 'Discover tailor-made journeys, local experiences and wellness holidays across India.' },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
