import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "../components/SiteChrome";

type CmsPage = {
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  seo_title: string | null;
  seo_description: string | null;
  status: string;
};

async function getPage(slug: string): Promise<CmsPage | null> {
  const base = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.SUPABASE_ANON_KEY;
  if (!base || !key) return null;
  try {
    const query = new URLSearchParams({
      select: "title,slug,excerpt,content,seo_title,seo_description,status",
      slug: `eq.${slug}`,
      status: "eq.published",
      limit: "1",
    });
    const response = await fetch(`${base}/rest/v1/ib_cms_pages?${query.toString()}`, {
      headers: { apikey: key },
      next: { revalidate: 60 },
    });
    if (!response.ok) return null;
    const pages = (await response.json()) as CmsPage[];
    return pages[0] ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) return { title: "Page not found | India Uncharted", robots: { index: false, follow: true } };
  const title = page.seo_title?.trim() || page.title;
  const description = page.seo_description?.trim() || page.excerpt?.trim() || "Explore India with India Uncharted.";
  const canonical = `https://indiauncharted.com/${page.slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: "India Uncharted", type: "article" },
    robots: { index: true, follow: true },
  };
}

export default async function CmsPageRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();

  return (
    <SiteChrome>
      <main className="editorial-page" style={{ minHeight: "65vh", padding: "clamp(56px, 8vw, 110px) 7%" }}>
        <div className="editorial-photo-band editorial-photo-band-short" role="img" aria-label="India Uncharted travel photography" style={{backgroundImage:"linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=85')"}} />
        <article style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="eyebrow dark">INDIA UNCHARTED · TRAVEL DIFFERENTLY</div>
          <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", fontWeight: 500, fontSize: "clamp(38px, 6vw, 64px)", lineHeight: 1.08, margin: "20px 0" }}>{page.title}</h1>
          {page.excerpt && <p style={{ color: "#667571", fontSize: "clamp(16px, 2vw, 20px)", lineHeight: 1.8, maxWidth: 760, marginBottom: 36 }}>{page.excerpt}</p>}
          <div style={{ color: "#34443d", fontSize: 16, lineHeight: 1.9, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{page.content}</div>
        </article>
      </main>
    </SiteChrome>
  );
}
