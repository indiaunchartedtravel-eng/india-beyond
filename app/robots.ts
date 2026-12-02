import type { MetadataRoute } from 'next';

const sitemapUrl = 'https://india-beyond.vercel.app/sitemap.xml';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
      },
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
      },
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: sitemapUrl,
  };
}
