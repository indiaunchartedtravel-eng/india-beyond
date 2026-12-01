import type { MetadataRoute } from 'next';
import { wellnessPackages } from '../lib/wellness-data';
import { retreatDestinations } from '../lib/retreat-directory';

const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://india-beyond-new.vercel.app').replace(/\\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site + '/', lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: site + '/wellness', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: site + '/wellness/india', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    ...retreatDestinations.map((destination) => ({ url: site + '/wellness/destinations/' + destination.slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.85 })),
    { url: site + '/wellness/host-a-retreat', lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...wellnessPackages.map((programme) => ({ url: site + '/wellness/programmes/' + programme.slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
