import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { tours } from "../../../lib/travel-data";
import { travelPhotoForRegion } from "../../../lib/visual-assets";
import { experiences } from "../../../lib/experience-data";
import TourRouteMap from "../../components/tour-route-map";

import SiteChrome from "../../components/SiteChrome";
import { cmsPlainText, getPublishedCmsPage, getPublishedCmsPages } from "../../../lib/public-cms";
const site = "https://indiauncharted.com";
const money = (n:number) => n > 0 ? "₹" + n.toLocaleString("en-IN") : "Price on request";
const tourImageFor = (region: string) => travelPhotoForRegion(region);
export async function generateStaticParams() { const cms = await getPublishedCmsPages("tour_package"); return [...tours.map((t) => ({ slug: t.slug })), ...cms.filter(page => !tours.some(t => t.slug === page.slug)).map(page => ({slug:page.slug}))]; }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = tours.find((item) => item.slug === slug);
  const cmsPage = t ? null : await getPublishedCmsPage("tour_package", slug);
  if (!t && cmsPage) return { title: cmsPage.seo_title || cmsPage.title, description: cmsPage.seo_description || cmsPage.excerpt || undefined, alternates: { canonical: site + "/tours/" + slug } };
  if (!t) return {};
  return {
    title: `${t.name} – ${t.days}-Day Tour`,
    description: `${t.summary} Explore the suggested itinerary, trip highlights, inclusions and planning notes, then request a tailored quote.`.slice(0, 160),
    alternates: { canonical: `${site}/tours/${t.slug}` },
    openGraph: {
      title: `${t.name} | India Uncharted`,
      description: t.summary,
      url: `${site}/tours/${t.slug}`,
      type: "article",
      ...(tourImageFor(t.region) ? { images: [{ url: tourImageFor(t.region) as string, alt: `${t.name} tour in ${t.region}` }] } : {}),
    },
  };
}
export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = tours.find((item) => item.slug === slug);
  const cmsPage = t ? null : await getPublishedCmsPage("tour_package", slug);
  if (!t && cmsPage) { const paragraphs = cmsPlainText(cmsPage.content).split(/\\n\\s*\\n/).filter(Boolean); return <SiteChrome><main className="editorial-page"><nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/tours">Tours</Link><span>/</span><span>{cmsPage.title}</span></nav><header className="editorial-hero"><div className="eyebrow">INDIA UNCHARTED · TOUR</div><h1>{cmsPage.title}</h1><p>{cmsPage.excerpt}</p><Link className="search-btn editorial-cta" href={"/?package="+encodeURIComponent(cmsPage.title)+"#enquiry"}>Request this tour <ArrowRight size={16}/></Link></header><article className="editorial-content">{paragraphs.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</article></main></SiteChrome>; }
  if (!t) notFound();
  const relatedExperiences = experiences.filter((item) =>
    t.region.toLowerCase().includes(item.region.toLowerCase()) ||
    item.region.toLowerCase().includes(t.region.toLowerCase())
  ).slice(0, 3);
  const heroImage = tourImageFor(t.region);
  const jsonLd = { "@context":"https://schema.org", "@type":"TouristTrip", name:t.name, description:t.summary, touristType:t.bestFor, itinerary:t.itinerary.map(d=>({ "@type":"TouristAttraction", name:d.title, description:d.description })), url:`${site}/tours/${t.slug}` };
  const breadcrumbJsonLd = { "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement: [{ "@type":"ListItem", position: 1, name: "Home", item: site }, { "@type":"ListItem", position: 2, name: "India tours", item: `${site}/tours` }, { "@type":"ListItem", position: 3, name: t.name, item: `${site}/tours/${t.slug}` }] };
  return <SiteChrome><main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd)}}/>
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#packages">Tours</Link><span>/</span><span>{t.name}</span></nav>
    <header className={heroImage ? "editorial-hero tour-editorial-hero tour-visual-hero" : "editorial-hero tour-editorial-hero"} aria-label={heroImage ? `${t.region} tour photography` : undefined}>{heroImage && <img className="tour-hero-image" src={heroImage} alt={`${t.name} in ${t.region}`} loading="eager" />}<div className="tour-hero-copy"><div className="eyebrow">INDIA UNCHARTED · {t.category.toUpperCase()}</div><h1>{t.name}</h1><p>{t.summary}</p><div className="editorial-hero-meta"><span>{t.days} days / {t.days-1} nights</span><span>{t.region}</span><span>Private tailor-made journey · quote on request</span></div><div className="tour-hero-price"><small>PRICE ON REQUEST</small><strong>{money(t.priceFrom)}</strong><span>Planning guide only · request a date-specific quote</span></div><a className="search-btn editorial-cta" href={`/?destination=${encodeURIComponent(t.region)}&package=${encodeURIComponent(t.name)}#enquiry`}>Request this tour <span>→</span></a></div></header>
    <div className="editorial-layout"><article className="editorial-content">
      <section><div className="eyebrow dark">AT A GLANCE</div><h2>Who this journey is for</h2><div className="editorial-chip-list">{t.bestFor.map(x=><span key={x}>{x}</span>)}</div><h2>Trip highlights</h2><ul className="editorial-check-list">{t.highlights.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><div className="eyebrow dark">EXPLORE THE ROUTE</div><h2>Your journey on the map</h2><TourRouteMap stops={t.region.split("·").map((stop) => stop.trim()).filter(Boolean)} /><p className="route-map-note">Route overview is indicative. Final stop order, overnight stays and road connections are confirmed in your personalised itinerary.</p></section>
      <section><div className="eyebrow dark">YOUR ROUTE</div><h2>Day-by-day itinerary</h2><p>The following is a suggested programme. Sightseeing order, hotel names, timings, guides and transport are finalised in your written quotation.</p><div className="editorial-itinerary">{t.itinerary.map((d,i)=><article key={d.day}><span>{String(i+1).padStart(2,"0")}</span><div><small>{d.day}</small><h3>{d.title}</h3><p>{d.description}</p></div></article>)}</div></section>
      <section><div className="eyebrow dark">CLEAR BEFORE YOU BOOK</div><h2>What’s included</h2><ul className="editorial-check-list">{t.included.map(x=><li key={x}>{x}</li>)}</ul><h2>What’s not included</h2><ul className="editorial-minus-list">{t.excluded.map(x=><li key={x}>{x}</li>)}</ul></section>
      {relatedExperiences.length>0&&<section className="tour-related-experiences"><div className="eyebrow dark">MAKE MORE OF YOUR JOURNEY</div><h2>Local experiences you can add</h2><p>Ask us to check these activities for your dates and include suitable options in your itinerary.</p><div>{relatedExperiences.map(item=><article key={item.slug}><img src={item.image} alt={item.title} loading="lazy"/><span><b>{item.title}</b><small>{item.destination} · {item.duration}</small><Link href={`/experiences/${item.slug}`}>View experience →</Link></span></article>)}</div><Link className="experience-inline-link" href="/experiences">Explore all experiences <ArrowRight size={16}/></Link></section>}
      <section><div className="eyebrow dark">IMPORTANT TRIP NOTES</div><h2>Good to know</h2><ul className="editorial-check-list">{t.notes.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section className="editorial-final-cta"><h2>Make this private journey your own</h2><p>Share your travel dates, number of travellers, hotel preference and any places you would like to add or skip. We’ll review the route and return with a tailored proposal.</p><a className="search-btn" href={`/?destination=${encodeURIComponent(t.region)}&package=${encodeURIComponent(t.name)}#enquiry`}>Get a personalised quote <span>→</span></a></section>
    </article><aside className="editorial-sidebar"><div><small>TRIP OVERVIEW</small><strong>{t.days} days / {t.days-1} nights</strong><p>{t.region}</p><small>PRICE ON REQUEST</small><strong>{money(t.priceFrom)}</strong><p>Per person, subject to group size, dates, accommodation and confirmed services.</p><a href={`/?destination=${encodeURIComponent(t.region)}&package=${encodeURIComponent(t.name)}#enquiry`}>Request availability →</a></div><div><small>PRICE & BOOKING CLARITY</small><p>No live inventory or instant booking is connected yet. An enquiry is not a reservation. Your trip is confirmed only after written supplier, price and payment confirmation.</p></div></aside></div>
  </main></SiteChrome>;
}
