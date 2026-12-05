import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = {
  title: 'India Uncharted | India Tours, Yoga, Ayurveda & Wellness Retreats',
  description: 'Explore India with curated private tours, Rajasthan holidays, Kerala backwaters, Goa surf and yoga retreats, Ayurveda wellness stays and Himalayan adventures.',
  keywords: ['India tour packages','India private tours','Rajasthan tour','Kerala holidays','Goa yoga retreat','Ayurveda retreat India','Panchakarma Kerala','surf and yoga retreat India','Kashmir holiday','India wellness holidays'],
  metadataBase: new URL('https://indiauncharted.com'),
  openGraph: { title: 'India Uncharted | Discover India Uncharted the Ordinary', description: 'Tours, yoga, Ayurveda, surf and wellness journeys across India.', type: 'website' },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
