import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import { blogPosts, getBlogPost } from '../blog-data';
import { cmsPlainText, getPublishedCmsPage } from '../../../lib/public-cms';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const cmsPage = await getPublishedCmsPage('blog_article', slug);
  if (!post && !cmsPage) return { title: 'Article not found' };
  if (!post && cmsPage) return { title: cmsPage.seo_title || cmsPage.title, description: cmsPage.seo_description || cmsPage.excerpt || undefined, alternates: { canonical: '/blog/' + cmsPage.slug }, openGraph: { title: cmsPage.seo_title || cmsPage.title, description: cmsPage.seo_description || cmsPage.excerpt || '', type: 'article', url: 'https://indiauncharted.com/blog/' + cmsPage.slug } };
  if (!post) return { title: 'Article not found' };
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `https://indiauncharted.com/blog/${post.slug}`,
      images: [{ url: post.image, alt: post.title }]
    }
  };
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const cmsPage = await getPublishedCmsPage('blog_article', slug);
  if (!post && !cmsPage) notFound();
  if (!post && cmsPage) {
    const articleText = cmsPlainText(cmsPage.content);
    const paragraphs = articleText.split(/\n\s*\n/).filter(Boolean);
    return <main className="blog-article-page"><div className="blog-topbar"><Link href="/">← India Uncharted</Link><Link href="/blog">THE JOURNAL</Link></div><header className="article-hero"><div className="article-hero-inner"><span className="blog-category">India Uncharted</span><h1>{cmsPage.title}</h1><p>{cmsPage.excerpt}</p><div className="article-meta"><span>India Uncharted Editorial</span></div></div></header><div className="article-layout"><article className="article-content">{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<Link className="article-back" href="/blog">← Back to all travel guides</Link></article></div><footer className="blog-footer"><Link href="/">India Uncharted</Link><Link href="/blog">More travel guides</Link></footer></main>;
  }
  if (!post) notFound();
  const related = [...blogPosts.filter((item) => item.slug !== post.slug && item.category === post.category), ...blogPosts.filter((item) => item.slug !== post.slug && item.category !== post.category)].slice(0, 4);
  const articleUrl = `https://indiauncharted.com/blog/${post.slug}`;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://indiauncharted.com' },
      { '@type': 'ListItem', position: 2, name: 'Travel Blog', item: 'https://indiauncharted.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl }
    ]
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.published,
    dateModified: post.published,
    mainEntityOfPage: articleUrl,
    author: { '@type': 'Organization', name: 'India Uncharted' },
    publisher: { '@type': 'Organization', name: 'India Uncharted', url: 'https://indiauncharted.com' }
  };
  return (
    <main className="blog-article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <div className="blog-topbar"><Link href="/">← India Uncharted</Link><Link href="/blog">THE JOURNAL</Link></div>
      <header className="article-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(18,42,36,.82),rgba(18,42,36,.28)),url('${post.image}')` }}>
        <div className="article-hero-inner">
          <span className="blog-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="article-meta"><span><Clock3 size={14}/>{post.readTime}</span><span>India Uncharted Editorial</span></div>
        </div>
      </header>
      <div className="article-layout">
        <article className="article-content">
          <section className="article-quick-answer" aria-label="Quick answer"><h2>Quick answer</h2><p>{post.intro}</p></section>
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            </section>
          ))}
          <section className="article-internal-links" aria-label="Related India Uncharted travel guides">
            <h2>Related travel guides</h2>
            <ul>{related.map((item) => <li key={item.slug}><Link href={`/blog/${item.slug}`}>{item.title}</Link></li>)}</ul>
            <p>Planning the trip itself? Explore our <Link href="/destinations">India destinations</Link>, browse <Link href="/tours">private tours and holiday packages</Link>, or ask about <Link href="/taxi-services">private transport in India</Link>. For a coastal break, see our <Link href="/goa-wellness-retreats">Goa wellness holidays</Link>.</p>
          </section>
          <p className="article-disclaimer">Travel details, access, prices, opening arrangements and availability can change. Check current information with official authorities and confirmed local providers before departure.</p>
          <Link className="article-back" href="/blog"><ArrowLeft size={15}/> Back to all travel guides</Link>
        </article>
        <aside className="article-sidebar">
          <span className="eyebrow dark">PLAN WITH INDIA UNCHARTED</span>
          <h3>Make this journey your own.</h3>
          <p>Our team can help shape a private route around your dates, interests and preferred pace.</p>
          <Link href="/#enquiry">Talk to our team <ArrowRight size={14}/></Link>
          <div className="article-related"><b>Explore with India Uncharted</b><Link href="/destinations">Explore destinations <ArrowRight size={13}/></Link><Link href="/tours">Browse tours and holidays <ArrowRight size={13}/></Link><Link href="/goa-wellness-retreats">Discover wellness holidays <ArrowRight size={13}/></Link><Link href="/taxi-services">Explore taxi services <ArrowRight size={13}/></Link><Link href="/contact">Plan a journey with our team <ArrowRight size={13}/></Link><b>More from the journal</b>{related.map((item) => <Link key={item.slug} href={`/blog/${item.slug}`}>{item.title}<ArrowRight size={13}/></Link>)}</div>
        </aside>
      </div>
      <footer className="blog-footer"><Link href="/">India Uncharted</Link><Link href="/blog">More travel guides</Link></footer>
    </main>
  );
}
