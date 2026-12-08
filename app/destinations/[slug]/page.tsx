import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, tours } from "../../../lib/travel-data";

const destinationImages: Record<string, string> = {
  rajasthan: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=88",
  kerala: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=88",
  goa: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1800&q=88",
  kashmir: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1800&q=88",
  ladakh: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=88",
  uttarakhand: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1800&q=88",
  "himachal-pradesh": "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=88",
  "tamil-nadu": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1800&q=88",
  karnataka: "https://images.unsplash.com/photo-1606293926075-69a00dbbade85?auto=format&fit=crop&w=1800&q=88",
};
const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://india-beyond-new.vercel.app').replace(/\/$/, '');
export function generateStaticParams() { return destinations.map((d) => ({ slug: d.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = destinations.find((item) => item.slug === params.slug);
  if (!d) return {};
  return {
    title: `${d.name} Tours & Travel Guide | India Beyond`,
    description: `Plan a ${d.suggestedDays} ${d.name} holiday. Explore highlights, best time to visit, travel tips and private tour ideas with India Beyond.`,
    alternates: { canonical: `${site}/destinations/${d.slug}` },
    openGraph: { title: `${d.name} Tours & Travel Guide | India Beyond`, description: d.intro, url: `${site}/destinations/${d.slug}`, type: "article" },
  };
}
export default function DestinationPage({ params }: { params: { slug: string } }) {
  const d = destinations.find((item) => item.slug === params.slug);
  if (!d) notFound();
  const related = tours.filter((t) => (d.slug === "rajasthan" && ["royal-rajasthan-discovery","ranthambore-wildlife-escape"].includes(t.slug)) || (d.slug === "kerala" && t.slug === "kerala-backwater-and-hills") || (d.slug === "goa" && t.slug === "goa-coast-and-culture") || (d.slug === "kashmir" && t.slug === "kashmir-valley-escape") || (d.slug === "ladakh" && t.slug === "ladakh-high-pass-adventure") || (d.slug === "uttarakhand" && t.slug === "rishikesh-yoga-and-ganges") || (d.slug === "varanasi" && t.slug === "varanasi-spiritual-experience"));
  const jsonLd = { "@context": "https://schema.org", "@type": "TouristDestination", name: d.name, description: d.intro, touristType: d.idealFor, url: `${site}/destinations/${d.slug}` };
  return <main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#destinations">Destinations</Link><span>/</span><span>{d.name}</span></nav>
    <header className="editorial-hero" style={{backgroundImage: "linear-gradient(90deg,rgba(15,39,33,.88),rgba(15,39,33,.38)),url(" + (destinationImages[d.slug] || destinationImages.rajasthan) + ")"}}><div className="eyebrow">DESTINATION GUIDE · {d.region.toUpperCase()}</div><h1>Discover {d.name}</h1><p>{d.intro}</p><div className="editorial-hero-meta"><span>Suggested time: {d.suggestedDays}</span><span>Best time: {d.bestTime}</span></div><a className="search-btn editorial-cta" href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Plan a {d.name} trip <span>→</span></a></header>
    <div className="editorial-layout"><article className="editorial-content">
      <section><div className="eyebrow dark">WHY VISIT</div><h2>A region with many ways to travel</h2><p>{d.intro}</p><div className="editorial-chip-list">{d.idealFor.map(x=><span key={x}>{x}</span>)}</div></section>
      <section><div className="eyebrow dark">EXPERIENCES TO LOOK FOR</div><h2>Highlights of {d.name}</h2><ul className="editorial-check-list">{d.highlights.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><div className="eyebrow dark">PLACES TO EXPLORE</div><h2>Where to go in {d.name}</h2><div className="editorial-place-grid">{d.places.map(p=><div key={p.name}><h3>{p.name}</h3><p>{p.detail}</p></div>)}</div></section>
      <section><div className="eyebrow dark">WHEN TO TRAVEL</div><h2>Best time to visit</h2><p>{d.bestTime}</p></section>
      <section><div className="eyebrow dark">TRAVEL SMART</div><h2>Practical notes before you go</h2><ul className="editorial-check-list">{d.travelNotes.map(x=><li key={x}>{x}</li>)}</ul></section>
      {related.length>0&&<section><div className="eyebrow dark">SUGGESTED ITINERARIES</div><h2>Explore {d.name} tours</h2><div className="editorial-tour-grid">{related.map(t=><Link className="editorial-tour-card" href={`/tours/${t.slug}`} key={t.slug}><span>{t.days} days · {t.category}</span><h3>{t.name}</h3><p>{t.summary}</p><b>View itinerary →</b></Link>)}</div></section>}
      <section className="editorial-final-cta"><h2>Let’s plan your {d.name} journey</h2><p>Tell us your dates, group size, travel pace and interests. We’ll help shape a route and share a written quote for the services that can be confirmed.</p><a className="search-btn" href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Enquire about {d.name} <span>→</span></a></section>
    </article><aside className="editorial-sidebar"><div><small>PLAN YOUR TRIP</small><strong>{d.suggestedDays}</strong><p>A useful starting point for exploring this region. Your final route depends on arrival city, interests and travel pace.</p><a href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Request a tailored quote →</a></div><div><small>EXPLORE MORE</small>{destinations.filter(x=>x.slug!==d.slug).slice(0,6).map(x=><Link key={x.slug} href={`/destinations/${x.slug}`}>{x.name} <span>→</span></Link>)}</div></aside></div>
  </main>;
}
