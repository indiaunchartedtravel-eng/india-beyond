import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock3 } from 'lucide-react';
import { blogPosts } from './blog-data';
import { getPublishedCmsPages } from '../../lib/public-cms';

export const metadata: Metadata = {
  title: 'India Travel Blog & Holiday Guides',
  description: 'Read practical India travel guides, Rajasthan itineraries, Goa yoga and wellness advice, Kerala holiday ideas and Golden Triangle planning tips from India Uncharted.',
  alternates: { canonical: 'https://indiauncharted.com/blog' },
  openGraph: {
    title: 'India Travel Blog | India Uncharted',
    description: 'Ideas, practical advice and destination inspiration for planning your India holiday.',
    type: 'website',
    url: 'https://indiauncharted.com/blog'
  }
};

export default async function BlogIndex() {
  const cmsArticles = await getPublishedCmsPages('blog_article');
  const cmsPosts = cmsArticles.map((page) => ({ slug: page.slug, title: page.title, excerpt: page.excerpt || '', category: 'India Uncharted', image: blogPosts[0]?.image || '', readTime: 'Read article', published: page.updated_at || '' }));
  const posts = [...cmsPosts, ...blogPosts.filter((post) => !cmsArticles.some((page) => page.slug === post.slug))];
  return (
    <main className="blog-page">
      <div className="blog-topbar"><Link href="/">← India Uncharted</Link><span>TRAVEL DIFFERENTLY</span></div>
      <header className="blog-hero">
        <div className="eyebrow dark">THE INDIA UNCHARTED JOURNAL</div>
        <h1>Ideas for your next India journey.</h1>
        <p>Thoughtful destination guides, practical planning advice and inspiration for discovering India at your own pace.</p>
      </header>
      <section className="blog-listing">
        <div className="blog-listing-heading"><div><span className="eyebrow dark">TRAVEL STORIES & PRACTICAL GUIDES</span><h2>Explore the journal</h2></div><span>{posts.length} guides</span></div>
        <div className="blog-grid">
          {posts.map((post, index) => (
            <article className={index === 0 ? 'blog-card blog-card-featured' : 'blog-card'} key={post.slug}>
              <Link className="blog-card-image" href={`/blog/${post.slug}`} style={{ backgroundImage: `url('${post.image}')` }} aria-label={`Read ${post.title}`} />
              <div className="blog-card-copy">
                <span className="blog-category">{post.category}</span>
                <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.excerpt}</p>
                <div className="blog-card-meta"><span><Clock3 size={13}/>{post.readTime}</span><Link href={`/blog/${post.slug}`}>Read article <ArrowRight size={14}/></Link></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="blog-bottom-cta"><div><span className="eyebrow dark">READY TO START PLANNING?</span><h2>Turn inspiration into your India itinerary.</h2><p>Tell us where you would like to go, when you plan to travel and what you want to experience.</p></div><Link href="/#enquiry">Plan your trip <ArrowRight size={16}/></Link></section>
      <footer className="blog-footer"><Link href="/">India Uncharted</Link><span>Private tours · Local experiences · Wellness journeys</span></footer>
    </main>
  );
}
