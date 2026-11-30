import type { MetadataRoute } from 'next';
import { destinations, tours } from '../lib/travel-data';
import { blogPosts } from './blog/blog-data';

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
    { url: site + '/blog', lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...blogPosts.map((post) => ({
      url: site + '/blog/' + post.slug,
      lastModified: new Date(post.published),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
