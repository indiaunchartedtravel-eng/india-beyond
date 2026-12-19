import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "../../components/SiteChrome";

export const revalidate = 60;

type CmsBlock = { type: "heading" | "paragraph" | "image" | "button" | "list"; text?: string; url?: string; items?: string[]; alt?: string };
type CmsPage = {
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  seo_title: string | null;
  seo_description: string | null;
};

function parseCmsBlocks(content: string): CmsBlock[] | null {
  try {
    const parsed: unknown = JSON.parse(content);
    if (!Array.isArray(parsed)) return null;
    const allowed = new Set(["heading", "paragraph", "image", "button", "list"]);
    return parsed.filter((item): item is CmsBlock => Boolean(
      item && typeof item === "object" &&
      allowed.has(String((item as { type?: unknown }).type)) &&
      (typeof (item as { text?: unknown }).text === "string" ||
        typeof (item as { url?: unknown }).url === "string" ||
        Array.isArray((item as { items?: unknown }).items))
    ));
  } catch {
    return null;
  }
}

function safeCmsUrl(value: string): string | null {
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

async function getPublishedPage(slug: string): Promise<CmsPage | null> {
  const base = process.env.SUPABASE_URL?.replace(/\\/+$/, "");
  const key = process.env.SUPABASE_ANON_KEY;
  if (!base || !key) return null;

  const query = new URLSearchParams({
    select: "title,slug,excerpt,content,seo_title,seo_description",
    slug: `eq.${slug}`,
    status: "eq.published",
    limit: "1",
  });
  try {
    const response = await fetch(`${base}/rest/v1/ib_cms_pages?${query.toString()}`, {
      headers: { apikey: key },
      next: { revalidate: 60 },
    });
    if (!response.ok) return null;
    const rows = (await response.json()) as CmsPage[];
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublishedPage(slug);
  if (!page) return { title: "Page not found | India Uncharted", robots: { index: false, follow: true } };
  const title = page.seo_title?.trim() || page.title;
  const description = page.seo_description?.trim() || page.excerpt?.trim() || undefined;
  const canonical = `https://indiauncharted.com/pages/${page.slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: "India Uncharted", type: "article" },
    robots: { index: true, follow: true },
  };
}

export default async function CmsPublicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPublishedPage(slug);
  if (!page) notFound();
  const blocks = parseCmsBlocks(page.content);

  return (
    <SiteChrome>
      <main style={{ maxWidth: 1040, margin: "0 auto", padding: "clamp(32px, 7vw, 76px) 22px 90px", color: "#20352d" }}>
        <article>
          <div className="editorial-photo-band editorial-photo-band-short" role="img" aria-label="India Uncharted travel photography" style={{ backgroundImage: "linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=85')" }} />
          <span style={{ color: "#8a6a3e", fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase" }}>INDIA UNCHARTED</span>
          <h1 style={{ fontFamily: "Playfair Display, Georgia, serif", fontWeight: 500, fontSize: "clamp(34px, 6vw, 58px)", lineHeight: 1.08, margin: "18px 0" }}>{page.title}</h1>
          {page.excerpt ? <p style={{ fontSize: 19, lineHeight: 1.7, color: "#617168", marginBottom: 34 }}>{page.excerpt}</p> : null}
          <div style={{ fontSize: 16, lineHeight: 1.9, color: "#34483e", overflowWrap: "anywhere" }}>
            {blocks ? blocks.map((block, index) => {
              const url = block.url ? safeCmsUrl(block.url) : null;
              if (block.type === "heading") return <h2 key={index} style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: "clamp(25px, 3vw, 34px)", lineHeight: 1.2, margin: "34px 0 12px" }}>{block.text}</h2>;
              if (block.type === "paragraph") return <p key={index} style={{ margin: "0 0 18px", whiteSpace: "pre-wrap" }}>{block.text}</p>;
              if (block.type === "image" && url) return <figure key={index} style={{ margin: "28px 0" }}><img src={url} alt={block.alt || block.text || ""} style={{ width: "100%", height: "auto", borderRadius: 12 }} />{block.text && <figcaption style={{ color: "#667571", fontSize: 13, marginTop: 8 }}>{block.text}</figcaption>}</figure>;
              if (block.type === "button" && url) return <p key={index} style={{ margin: "24px 0" }}><a href={url} style={{ display: "inline-block", background: "#173d32", color: "#fff", padding: "12px 20px", borderRadius: 6, textDecoration: "none", fontWeight: 600 }}>{block.text || "Learn more"}</a></p>;
              if (block.type === "list" && block.items) return <ul key={index} style={{ margin: "0 0 20px", paddingLeft: 24 }}>{block.items.filter((item) => typeof item === "string").map((item, itemIndex) => <li key={itemIndex} style={{ marginBottom: 7 }}>{item}</li>)}</ul>;
              return null;
            }) : <div style={{ whiteSpace: "pre-wrap" }}>{page.content}</div>}
          </div>
        </article>
      </main>
    </SiteChrome>
  );
}
