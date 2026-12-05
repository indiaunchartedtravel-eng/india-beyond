import type { MetadataRoute } from 'next';
import { destinations, tours } from '../lib/travel-data';
import { blogPosts } from './blog/blog-data';
import { wellnessPackages } from '../lib/wellness-data';
import { retreatDestinations } from '../lib/retreat-directory';

const site = 'https://indiauncharted.com';

async function getPublishedCmsSlugs(): Promise<string[]> {
  const base = process.env.SUPABASE_URL?.replace(/\/+$/, '');
  const key = process.env.SUPABASE_ANON_KEY;
  if (!base || !key) return [];
  try {
    const query = new URLSearchParams({ select: 'slug', status: 'eq.published', order: 'updated_at.desc', limit: '500' });
    const response = await fetch(`${base}/rest/v1/ib_cms_pages?${query.toString()}`, { headers: { apikey: key }, next: { revalidate: 300 } });
    if (!response.ok) return [];
    const rows = (await response.json()) as Array<{ slug?: string }>;
    return rows.map((row) => row.slug).filter((slug): slug is string => !!slug);
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const cmsSlugs = await getPublishedCmsSlugs();
  return [
    { url: site + '/', lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: site + '/tours', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: site + '/destinations', lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: site + '/about', lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: site + '/contact', lastModified: now, changeFrequency: 'monthly', priority: 0.6 },\n    { url: site + '/faq', lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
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
    { url: site + '/sightseeing', lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/transfers', lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/bike-tours', lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/yoga-teacher-training', lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/wellness', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  { url: site + '/wellness/india', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  ...retreatDestinations.map((destination) => ({ url: site + '/wellness/destinations/' + destination.slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.85 })),
  { url: site + '/wellness/host-a-retreat', lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ...wellnessPackages.map((programme) => ({ url: site + '/wellness/programmes/' + programme.slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
  { url: site + '/blog', lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...cmsSlugs.map((slug) => ({ url: site + '/pages/' + slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.65 })),
    ...blogPosts.map((post) => ({
      url: site + '/blog/' + post.slug,
      lastModified: new Date(post.published),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
