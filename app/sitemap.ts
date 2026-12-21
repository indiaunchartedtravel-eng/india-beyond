import type { MetadataRoute } from 'next';
import { destinations, tours } from '../lib/travel-data';
import { blogPosts } from './blog/blog-data';
import { goaWellnessPackages } from '../lib/goa-wellness-data';
import { experiences } from '../lib/experience-data';

const site = 'https://indiauncharted.com';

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
    return rows.filter((row) => typeof row.slug === 'string' && row.slug.length > 0 && row.slug !== 'host-a-retreat');
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cmsPages = await getPublishedCmsPages();
  return [
    { url: site, changeFrequency: 'weekly', priority: 1, alternates: { languages: { en: site + '/', fr: site + '/fr' } } },
    { url: site + '/tours', changeFrequency: 'weekly', priority: 0.95, alternates: { languages: { en: site + '/tours', fr: site + '/fr/circuits' } } },
    { url: site + '/destinations', changeFrequency: 'weekly', priority: 0.95 },
    { url: site + '/about', changeFrequency: 'monthly', priority: 0.6 },
    { url: site + '/why-india-uncharted', changeFrequency: 'monthly', priority: 0.6 },
    { url: site + '/custom-travel', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/plan-your-trip', changeFrequency: 'monthly', priority: 0.9 },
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
    { url: site + '/terms-and-conditions', changeFrequency: 'monthly', priority: 0.5 },
    { url: site + '/photo-credits', changeFrequency: 'yearly', priority: 0.2 },
    { url: site + '/faq', changeFrequency: 'monthly', priority: 0.6 },
    ...destinations.map((destination) => ({ url: site + '/destinations/' + destination.slug, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...tours.map((tour) => ({ url: site + '/tours/' + tour.slug, ...(tour.slug === 'royal-rajasthan-discovery' ? { alternates: { languages: { en: site + '/tours/' + tour.slug, fr: site + '/fr/circuit-rajasthan' } } } : {}), changeFrequency: 'monthly' as const, priority: 0.9 })),
    ...experiences.map((experience) => ({ url: site + '/experiences/' + experience.slug, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: site + '/group-departures', changeFrequency: 'monthly', priority: 0.9, alternates: { languages: { en: site + '/group-departures', fr: site + '/fr/circuits-en-groupe' } } },
    { url: site + '/experiences', changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/sightseeing', changeFrequency: 'monthly', priority: 0.9 },
    { url: site + '/transfers', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/bike-tours', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/yoga-teacher-training', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/goa-wellness-retreats', changeFrequency: 'weekly', priority: 0.9 },
    { url: site + '/host-a-retreat', changeFrequency: 'monthly', priority: 0.85 },
    ...['goa','rishikesh','kerala','rajasthan','himachal-pradesh'].map((region) => ({ url: site + '/host-a-retreat/' + region, changeFrequency: 'monthly' as const, priority: 0.75 })),
    { url: site + '/nalanda-retreat-goa', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/alpa-viram-retreat-goa', changeFrequency: 'monthly', priority: 0.85 },
    ...goaWellnessPackages.map((programme) => ({ url: site + '/goa-wellness-retreats/' + programme.slug, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: site + '/blog', changeFrequency: 'weekly', priority: 0.8 },
    ...cmsPages.map((page) => ({
      url: site + '/' + page.slug,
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
    { url: site + '/fr', changeFrequency: 'weekly', priority: 0.95, alternates: { languages: { en: site, fr: site + '/fr' } } },
    { url: site + '/fr/circuits', changeFrequency: 'weekly', priority: 0.9, alternates: { languages: { en: site + '/tours', fr: site + '/fr/circuits' } } },
    { url: site + '/fr/circuits-en-groupe', changeFrequency: 'monthly', priority: 0.95, alternates: { languages: { en: site + '/group-departures', fr: site + '/fr/circuits-en-groupe' } } },
    { url: site + '/fr/circuit-rajasthan', changeFrequency: 'monthly', priority: 0.95, alternates: { languages: { en: site + '/tours/royal-rajasthan-discovery', fr: site + '/fr/circuit-rajasthan' } } },
    { url: site + '/fr/circuit-rajasthan-10-jours', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/fr/destinations', changeFrequency: 'monthly', priority: 0.85 },
    { url: site + '/fr/jaipur', changeFrequency: 'monthly', priority: 0.8, alternates: { languages: { en: site + '/destinations/jaipur', fr: site + '/fr/jaipur' } } },
    { url: site + '/fr/jodhpur', changeFrequency: 'monthly', priority: 0.8, alternates: { languages: { en: site + '/destinations/jodhpur', fr: site + '/fr/jodhpur' } } },
    { url: site + '/fr/jaisalmer', changeFrequency: 'monthly', priority: 0.85, alternates: { languages: { en: site + '/destinations/jaisalmer', fr: site + '/fr/jaisalmer' } } },
    { url: site + '/fr/udaipur', changeFrequency: 'monthly', priority: 0.8, alternates: { languages: { en: site + '/destinations/udaipur', fr: site + '/fr/udaipur' } } },
    { url: site + '/fr/a-propos', changeFrequency: 'monthly', priority: 0.5 },
    { url: site + '/fr/contact', changeFrequency: 'monthly', priority: 0.5 },
  ];
}
