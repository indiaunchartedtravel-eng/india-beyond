import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const siteUrl = 'https://indiauncharted.com';
const defaultTitle = 'India Tours & Tailor-Made Holidays | India Uncharted';
const defaultDescription = 'Discover India through tailor-made tours, Rajasthan holidays, Golden Triangle routes, Goa wellness escapes and private journeys planned around you.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: '%s | India Uncharted' },
  description: defaultDescription,
  keywords: ['India tours', 'tailor-made India holidays', 'private India tours', 'Rajasthan tour packages', 'Golden Triangle tours', 'Goa wellness holidays', 'India travel planner'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: { title: defaultTitle, description: defaultDescription, type: 'website', url: siteUrl, siteName: 'India Uncharted', locale: 'en_IN', images: [{ url: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85', width: 1200, height: 630, alt: 'India Uncharted tailor-made India journeys' }] },
  twitter: { card: 'summary_large_image', title: defaultTitle, description: defaultDescription, images: ['https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85'] }
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  '@id': `${siteUrl}/#travel-agency`,
  name: 'India Uncharted',
  url: siteUrl,
  email: 'indiaunchartedtravel@gmail.com',
  telephone: '+91 8005967178',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Killi Khana',
    addressLocality: 'Jodhpur',
    addressRegion: 'Rajasthan',
    addressCountry: 'IN'
  },
  areaServed: { '@type': 'Country', name: 'India' },
  description: 'India-based travel operator arranging tailor-made tours, regional holidays, local experiences, transport and wellness travel enquiries across India.'
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: 'India Uncharted',
  url: siteUrl,
  inLanguage: 'en-IN',
  publisher: { '@id': `${siteUrl}/#travel-agency` }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" />
  </head><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
    {children}
  </body></html>;
}
