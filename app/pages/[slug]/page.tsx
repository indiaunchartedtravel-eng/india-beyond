import type { Metadata } from "next";
import { notFound } from "next/navigation";

import SiteChrome from "../../components/SiteChrome";
export const revalidate = 60;

type CmsPage = {
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  seo_title: string | null;
  seo_description: string | null;
};

async function getPublishedPage(slug: string): Promise<CmsPage | null> {
  const base = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.SUPABASE_ANON_KEY;
  if (!base || !key) return null;

  const query = new URLSearchParams({
    select: "title,slug,excerpt,content,seo_title,seo_description",
    slug: `eq.${slug}`,
    status: "eq.published",
    limit: "1",
  });
  const response = await fetch(`${base}/rest/v1/ib_cms_pages?${query.toString()}`, {
    headers: { apikey: key },
    next: { revalidate: 60 },
  });
  if (!response.ok) return null;
  const rows = (await response.json()) as CmsPage[];
  return rows[0] ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublishedPage(slug);
  if (!page) return { title: "Page not found | India Uncharted" };
  return {
    title: page.seo_title || page.title,
    description: page.seo_description || page.excerpt || undefined,
    alternates: { canonical: `/pages/${page.slug}` },
  };
}

export default async function CmsPublicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPublishedPage(slug);
  if (!page) notFound();

  return (
    <SiteChrome><main style={{ maxWidth: 960, margin: "0 auto", padding: "clamp(32px, 7vw, 76px) 22px 90px", color: "#20352d" }}>
      <article>        <div className="editorial-photo-band editorial-photo-band-short" role="img" aria-label="India Uncharted travel photography" style={{backgroundImage:"linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=85')"}} />

        <span style={{ color: "#8a6a3e", fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase" }}>INDIA UNCHARTED</span>
        <h1 style={{ fontSize: "clamp(34px, 6vw, 58px)", lineHeight: 1.08, margin: "18px 0", letterSpacing: "-0.035em" }}>{page.title}</h1>
        {page.excerpt ? <p style={{ fontSize: 19, lineHeight: 1.7, color: "#617168", marginBottom: 34 }}>{page.excerpt}</p> : null}
        <div style={{ whiteSpace: "pre-wrap", fontSize: 16, lineHeight: 1.9, color: "#34483e" }}>{page.content}</div>
      </article>
    </main></SiteChrome>
  );
}
