import type { MetadataRoute } from 'next';
import { destinations, tours } from '../lib/travel-data';
const site = 'https://india-beyond.vercel.app';
export default function sitemap(): MetadataRoute.Sitemap {
 const now = new Date();
 return [
  { url: site + '/', lastModified: now, changeFrequency: 'weekly', priority: 1 },
  ...destinations.map((d) => ({ url: site + '/destinations/' + d.slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ...tours.map((t) => ({ url: site + '/tours/' + t.slug, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.9 })),
 ];
}
