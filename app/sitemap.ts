import type { MetadataRoute } from 'next';
import { destinations, tours } from '../lib/travel-data';
import { blogPosts } from './blog/blog-data';
import { wellnessPackages } from '../lib/wellness-data';
import { retreatDestinations } from '../lib/retreat-directory';
import { rajasthanDestinations } from '../lib/india-destination-expansion';

const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://india-beyond-new.vercel.app').replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site + '/', changeFrequency: 'weekly', priority: 1 },
    ...destinations.map((d) => ({ url: site + '/destinations/' + d.slug, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: site + '/destinations/india', changeFrequency: 'weekly', priority: 0.9 },
    { url: site + '/destinations/india/rajasthan', changeFrequency: 'weekly', priority: 0.9 },
    ...rajasthanDestinations.map((d) => ({ url: site + '/destinations/india/rajasthan/' + d.slug, changeFrequency: 'monthly' as const, priority: 0.85 })),
    ...tours.map((t) => ({ url: site + '/tours/' + t.slug, changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: site + '/group-departures', changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/experiences', changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/wellness', changeFrequency: 'weekly', priority: 0.9 },
    { url: site + '/wellness/india', changeFrequency: 'weekly', priority: 0.9 },
    ...retreatDestinations.map((destination) => ({ url: site + '/wellness/destinations/' + destination.slug, changeFrequency: 'monthly' as const, priority: 0.85 })),
    { url: site + '/wellness/host-a-retreat', changeFrequency: 'monthly', priority: 0.8 },
    ...wellnessPackages.map((programme) => ({ url: site + '/wellness/programmes/' + programme.slug, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: site + '/blog', changeFrequency: 'weekly', priority: 0.8 },
    ...blogPosts.map((post) => ({ url: site + '/blog/' + post.slug, lastModified: new Date(post.published), changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
