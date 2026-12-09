import type { MetadataRoute } from 'next';
import { destinations, tours } from '../lib/travel-data';
import { blogPosts } from './blog/blog-data';
import { wellnessPackages } from '../lib/wellness-data';
import { retreatDestinations } from '../lib/retreat-directory';

const site = 'https://www.indiauncharted.com';

type CmsPage = { slug?: string; updated_at?: string | null };

async function getPublishedCmsPages(): Promise<CmsPage[]> {
  const base = process.env.SUPABASE_URL?.replace(/\/+$/, '');
  const key = process.env.SUPABASE_ANON_KEY;
  if (!base || !key) return [];
  try {
    const query = new URLSearchParams({ select: 'slug,updated_at', status: 'eq.published', order: 'updated_at.desc', limit: '500' });
    const response = await fetch(`${base}/rest/v1/ib_cms_pages?${query.toString()}`, { headers: { apikey: key }, next: { revalidate: 300 } });
    if (!response.ok) return [];
    const rows = (await response.json()) as CmsPage[];
    return rows.filter((row) => typeof row.slug === 'string' && row.slug.length > 0);
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cmsPages = await getPublishedCmsPages();
  return [
    { url: site, changeFrequency: 'weekly', priority: 1 },
    { url: site + '/tours', changeFrequency: 'weekly', priority: 0.95 },
    { url: site + '/destinations', changeFrequency: 'weekly', priority: 0.95 },
    { url: site + '/about', changeFrequency: 'monthly', priority: 0.6 },
    { url: site + '/about-us', changeFrequency: 'monthly', priority: 0.6 },
    { url: site + '/why-india-uncharted', changeFrequency: 'monthly', priority: 0.6 },
    { url: site + '/custom-travel', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/private-india-tours', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/group-tours-india', changeFrequency: 'monthly', priority: 0.8 },
    { url: site + '/family-holidays-india', changeFrequency: 'monthly', priority: 0.75 },
    { url: site + '/couples-holidays-india', changeFrequency: 'monthly', priority: 0.75 },
    { url: site + '/corporate-travel', changeFrequency: 'monthly', priority: 0.7 },
    { url: site + '/travel-agents-b2b', changeFrequency: 'monthly', priority: 0.7 },
    { url: site + '/taxi-services', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/delhi-taxi-service', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/agra-taxi-service', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/jaipur-taxi-service', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/jodhpur-taxi-service', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/jaisalmer-taxi-service', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/udaipur-taxi-service', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/goa-taxi-service', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/srinagar-taxi-service', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/delhi-to-agra-taxi', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/delhi-to-jaipur-taxi', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/agra-to-jaipur-taxi', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/jaipur-to-jodhpur-taxi', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/jodhpur-to-jaisalmer-taxi', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/jaipur-to-udaipur-taxi', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/jaipur-to-pushkar-taxi', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/udaipur-to-jodhpur-taxi', changeFrequency: 'monthly', priority: 0.65 },
    { url: site + '/one-way-taxi', changeFrequency: 'monthly', priority: 0.75 },
    { url: site + '/outstation-taxi', changeFrequency: 'monthly', priority: 0.75 },
    { url: site + '/rajasthan-taxi-service', changeFrequency: 'monthly', priority: 0.75 },
    { url: site + '/tempo-traveller', changeFrequency: 'monthly', priority: 0.7 },
    { url: site + '/travel-guides', changeFrequency: 'weekly', priority: 0.75 },
    { url: site + '/contact', changeFrequency: 'monthly', priority: 0.6 },
    { url: site + '/booking-policy', changeFrequency: 'monthly', priority: 0.5 },
    { url: site + '/cancellation-policy', changeFrequency: 'monthly', priority: 0.5 },
    { url: site + '/terms-and-conditions', changeFrequency: 'monthly', priority: 0.5 },
    { url: site + '/faq', changeFrequency: 'monthly', priority: 0.6 },
    ...destinations.map((destination) => ({ url: site + '/destinations/' + destination.slug, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...tours.map((tour) => ({ url: site + '/tours/' + tour.slug, changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: site + '/group-departures', changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/experiences', changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/sightseeing', changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/transfers', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/bike-tours', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/yoga-teacher-training', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/wellness', changeFrequency: 'weekly', priority: 0.9 },
    { url: site + '/wellness/india', changeFrequency: 'weekly', priority: 0.9 },
    ...retreatDestinations.map((destination) => ({ url: site + '/wellness/destinations/' + destination.slug, changeFrequency: 'monthly' as const, priority: 0.85 })),
    { url: site + '/wellness/host-a-retreat', changeFrequency: 'monthly', priority: 0.8 },
    ...wellnessPackages.map((programme) => ({ url: site + '/wellness/programmes/' + programme.slug, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: site + '/blog', changeFrequency: 'weekly', priority: 0.8 },
    ...cmsPages.map((page) => ({
      url: site + '/pages/' + page.slug,
      ...(page.updated_at && !Number.isNaN(Date.parse(page.updated_at)) ? { lastModified: new Date(page.updated_at) } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
    ...blogPosts.map((post) => ({
      url: site + '/blog/' + post.slug,
      lastModified: new Date(post.published),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
