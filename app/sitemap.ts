import type { MetadataRoute } from 'next';
import { destinations, tours } from '../lib/travel-data';
import { blogPosts } from './blog/blog-data';
import { wellnessPackages } from '../lib/wellness-data';
import { retreatDestinations } from '../lib/retreat-directory';

const site = 'https://indiauncharted.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site + '/', lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...destinations.map((destination) => ({
      url: site + '/destinations/' + destination.slug,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...tours.map((tour) => ({
      url: site + '/tours/' + tour.slug,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: site + '/group-departures', lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/experiences', lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/wellness', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  { url: site + '/wellness/india', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  ...retreatDestinations.map((destination) => ({ url: site + '/wellness/destinations/' + destination.slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.85 })),
  { url: site + '/wellness/host-a-retreat', lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ...wellnessPackages.map((programme) => ({ url: site + '/wellness/programmes/' + programme.slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
  { url: site + '/blog', lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...blogPosts.map((post) => ({
      url: site + '/blog/' + post.slug,
      lastModified: new Date(post.published),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
