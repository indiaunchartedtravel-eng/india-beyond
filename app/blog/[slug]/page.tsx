import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import { blogPosts, getBlogPost } from '../blog-data';

const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://india-beyond-new.vercel.app').replace(/\/$/, '');

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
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
      url: `${site}/blog/${post.slug}`,
      images: [{ url: post.image, alt: post.title }]
    }
  };
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const related = blogPosts.filter((item) => item.slug !== post.slug && item.category !== post.category).slice(0, 3);
  const articleUrl = `${site}/blog/${post.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.published,
    dateModified: post.published,
    mainEntityOfPage: articleUrl,
    author: { '@type': 'Organization', name: 'India Beyond' },
    publisher: { '@type': 'Organization', name: 'India Beyond', url: site }
  };
  return (
    <main className="blog-article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="blog-topbar"><Link href="/">← India Beyond</Link><Link href="/blog">THE JOURNAL</Link></div>
      <header className="article-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(18,42,36,.82),rgba(18,42,36,.28)),url('${post.image}')` }}>
        <div className="article-hero-inner">
          <span className="blog-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="article-meta"><span><Clock3 size={14}/>{post.readTime}</span><span>India Beyond Editorial</span></div>
        </div>
      </header>
      <div className="article-layout">
        <article className="article-content">
          <p className="article-intro">{post.intro}</p>
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            </section>
          ))}
          <p className="article-disclaimer">Travel details, access, prices, opening arrangements and availability can change. Check current information with official authorities and confirmed local providers before departure.</p>
          <Link className="article-back" href="/blog"><ArrowLeft size={15}/> Back to all travel guides</Link>
        </article>
        <aside className="article-sidebar">
          <span className="eyebrow dark">PLAN WITH INDIA BEYOND</span>
          <h3>Make this journey your own.</h3>
          <p>Our team can help shape a private route around your dates, interests and preferred pace.</p>
          <Link href="/#enquiry">Talk to our team <ArrowRight size={14}/></Link>
          <div className="article-related"><b>More from the journal</b>{related.map((item) => <Link key={item.slug} href={`/blog/${item.slug}`}>{item.title}<ArrowRight size={13}/></Link>)}</div>
        </aside>
      </div>
      <footer className="blog-footer"><Link href="/">India Beyond</Link><Link href="/blog">More travel guides</Link></footer>
    </main>
  );
}
