import "server-only";

export type PublicCmsPage = {
  title: string;
  slug: string;
  page_type: "destination" | "experience" | "blog_article" | "tour_package";
  excerpt: string | null;
  content: string | null;
  seo_title: string | null;
  seo_description: string | null;
  status: "published";
  updated_at?: string;
};

const allowedTypes = new Set(["destination", "experience", "blog_article", "tour_package"]);

function config() {
  const url = process.env.SUPABASE_URL?.replace(/\\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return { url, key };
}

export async function getPublishedCmsPages(pageType: PublicCmsPage["page_type"]): Promise<PublicCmsPage[]> {
  if (!allowedTypes.has(pageType)) return [];
  const credentials = config();
  if (!credentials) return [];
  try {
    const query = new URLSearchParams({
      select: "title,slug,page_type,excerpt,content,seo_title,seo_description,status,updated_at",
      page_type: "eq." + pageType,
      status: "eq.published",
      order: "updated_at.desc",
      limit: "200",
    });
    const response = await fetch(credentials.url + "/rest/v1/ib_cms_pages?" + query.toString(), {
      headers: { apikey: credentials.key, Authorization: "Bearer " + credentials.key },
      next: { revalidate: 60 },
    });
    if (!response.ok) return [];
    const rows = await response.json();
    return Array.isArray(rows) ? rows.filter((row) =>
      row && typeof row.title === "string" && typeof row.slug === "string" &&
      row.page_type === pageType && row.status === "published"
    ) as PublicCmsPage[] : [];
  } catch {
    return [];
  }
}

export async function getPublishedCmsPage(pageType: PublicCmsPage["page_type"], slug: string) {
  const pages = await getPublishedCmsPages(pageType);
  return pages.find((page) => page.slug === slug) ?? null;
}

export function cmsPlainText(content: string | null | undefined): string {
  if (!content) return "";
  try {
    const parsed: unknown = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed.map((block) => {
        if (!block || typeof block !== "object") return "";
        const item = block as { type?: string; text?: string; items?: string[] };
        if (item.type === "list" && Array.isArray(item.items)) return item.items.join("\\n");
        return typeof item.text === "string" ? item.text : "";
      }).filter(Boolean).join("\\n\\n");
    }
  } catch { /* Plain-text CMS content is supported. */ }
  return content;
}
