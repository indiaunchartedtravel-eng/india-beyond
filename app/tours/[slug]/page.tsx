import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { tours } from "../../../lib/travel-data";
import { experiences } from "../../../lib/experience-data";
import TourRouteMap from "../../components/tour-route-map";

import SiteChrome from "../../components/SiteChrome";
const site = "https://indiauncharted.com";
const money = (n:number) => n > 0 ? "₹" + n.toLocaleString("en-IN") : "[PRICE TO CONFIRM]";
const tourHeroImages: Record<string, string> = {
  rajasthan: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1800&q=85",
  jaipur: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1800&q=85",
  jodhpur: "https://images.unsplash.com/photo-1598434192043-71111c1c7c48?auto=format&fit=crop&w=1800&q=85",
  jaisalmer: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1800&q=85",
  udaipur: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1800&q=85",
  goa: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1800&q=85",
  kerala: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=85",
  kashmir: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1800&q=85",
  ladakh: "https://images.unsplash.com/photo-1566837497312-7be7830ae9b1?auto=format&fit=crop&w=1800&q=85",
  varanasi: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1800&q=85",
};
const tourImageFor = (region: string) => {
  const text = region.toLowerCase();
  // Do not use a Jaipur/fort photograph as a substitute for a wildlife destination.
  if (text.includes("ranthambore") || text.includes("sawai madhopur")) return undefined;
  const aliases: Record<string, string[]> = {
    kerala: ["kerala", "kochi", "munnar", "alleppey", "kollam", "munroe", "ashtamudi", "thenmala", "varkala", "kappil"],
    kashmir: ["kashmir", "srinagar", "pahalgam", "gulmarg"],
    ladakh: ["ladakh", "leh", "nubra", "pangong"],
  };
  const direct = ["rajasthan","jaipur","jodhpur","jaisalmer","udaipur","goa","kerala","kashmir","ladakh","varanasi"].find((place) => text.includes(place));
  const key = direct || Object.entries(aliases).find(([, terms]) => terms.some((term) => text.includes(term)))?.[0];
  return key ? tourHeroImages[key] : undefined;
};
export function generateStaticParams() { return tours.map((t) => ({ slug: t.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = tours.find((item) => item.slug === slug);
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
  if (!t) notFound();
  const relatedExperiences = experiences.filter((item) =>
    t.region.toLowerCase().includes(item.region.toLowerCase()) ||
    item.region.toLowerCase().includes(t.region.toLowerCase())
  ).slice(0, 3);
  const heroImage = tourImageFor(t.region);
  const jsonLd = { "@context":"https://schema.org", "@type":"TouristTrip", name:t.name, description:t.summary, touristType:t.bestFor, itinerary:t.itinerary.map(d=>({ "@type":"TouristAttraction", name:d.title, description:d.description })), url:`${site}/tours/${t.slug}` };
  const breadcrumbJsonLd = { "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement: [{ "@type":"ListItem", position: 1, name: "Home", item: site }, { "@type":"ListItem", position: 2, name: "India tours", item: `${site}/tours` }, { "@type":"ListItem", position: 3, name: t.name, item: `${site}/tours/${t.slug}` }] };
  const enquiryHref = "/contact?destination=" + encodeURIComponent(t.region) + "&package=" + encodeURIComponent(t.name);
  const whatsappHref = "https://wa.me/918005967178?text=" + encodeURIComponent("Hello India Uncharted, I would like to enquire about " + t.name + ".");
  const bestSeason = t.slug === "royal-rajasthan-discovery" ? "October to March (general guide)" : "Confirm for your route and dates";
  return <SiteChrome><main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd)}}/>
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#packages">Tours</Link><span>/</span><span>{t.name}</span></nav>
    <header className={heroImage ? "editorial-hero tour-editorial-hero tour-visual-hero" : "editorial-hero tour-editorial-hero"} style={heroImage ? {backgroundImage:`url("${heroImage}")`} : undefined} aria-label={heroImage ? `${t.region} tour photography` : undefined}><div className="tour-hero-copy"><div className="eyebrow">INDIA UNCHARTED · {t.category.toUpperCase()}</div><h1>{t.name}</h1><p>{t.summary}</p><div className="editorial-hero-meta"><span>{t.days} days / {t.days-1} nights</span><span>{t.region}</span><span>Private journey · Group departures only on confirmed dates</span></div><div className="tour-hero-price"><small>{t.priceFrom > 0 ? "STARTING PRICE" : "PRICE TO CONFIRM"}</small><strong>{money(t.priceFrom)}</strong><span>Planning guide only · request a date-specific quote</span></div><a className="search-btn editorial-cta" href={enquiryHref}>Request this tour <span>→</span></a></div></header>
    <section className="iu-tour-facts"><div><small>DURATION</small><strong>{t.days} days / {t.days-1} nights</strong></div><div><small>BEST SEASON</small><strong>{bestSeason}</strong></div><div><small>DIFFICULTY</small><strong>Walking varies by city and site</strong></div><div><small>GROUP SIZE</small><strong>Private by arrangement</strong></div><div><small>TRAVEL STYLE</small><strong>Private journey</strong></div><div><small>SUITABLE FOR</small><strong>{t.bestFor.slice(0,2).join(" · ")}</strong></div></section>
    {t.slug === "royal-rajasthan-discovery" && <div className="iu-tour-gallery" aria-label="Royal Rajasthan Discovery photo gallery"><div style={{backgroundImage:`url("${tourHeroImages.jaipur}")`}} role="img" aria-label="Jaipur heritage architecture"/><div style={{backgroundImage:`url("${tourHeroImages.jodhpur}")`}} role="img" aria-label="Jodhpur old city"/><div style={{backgroundImage:`url("${tourHeroImages.jaisalmer}")`}} role="img" aria-label="Jaisalmer desert landscape"/><div style={{backgroundImage:`url("${tourHeroImages.udaipur}")`}} role="img" aria-label="Udaipur lakeside heritage"/></div>}
    <div className="editorial-layout"><article className="editorial-content">
      <section><div className="eyebrow dark">AT A GLANCE</div><h2>Who this journey is for</h2><div className="editorial-chip-list">{t.bestFor.map(x=><span key={x}>{x}</span>)}</div><h2>Trip highlights</h2><ul className="editorial-check-list">{t.highlights.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><div className="eyebrow dark">EXPLORE THE ROUTE</div><h2>Your journey on the map</h2><TourRouteMap stops={t.region.split("·").map((stop) => stop.trim()).filter(Boolean)} /><p className="route-map-note">Route overview is indicative. Final stop order, overnight stays and road connections are confirmed in your personalised itinerary.</p></section>
      <section><div className="eyebrow dark">YOUR ROUTE</div><h2>Day-by-day itinerary</h2><p>The following is a suggested programme. Sightseeing order, hotel names, timings, guides and transport are finalised in your written quotation.</p><div className="editorial-itinerary">{t.itinerary.map((d,i)=><details key={d.day}><summary><span>{String(i+1).padStart(2,"0")}</span><div><small>{d.day}</small><h3>{d.title}</h3></div></summary><p>{d.description}</p></details>)}</div></section>
      <section><div className="eyebrow dark">CLEAR BEFORE YOU BOOK</div><h2>What’s included</h2><ul className="editorial-check-list">{t.included.map(x=><li key={x}>{x}</li>)}</ul><h2>What’s not included</h2><ul className="editorial-minus-list">{t.excluded.map(x=><li key={x}>{x}</li>)}</ul></section>
      {relatedExperiences.length>0&&<section className="tour-related-experiences"><div className="eyebrow dark">MAKE MORE OF YOUR JOURNEY</div><h2>Local experiences you can add</h2><p>Ask us to check these activities for your dates and include suitable options in your itinerary.</p><div>{relatedExperiences.map(item=><article key={item.slug}><img src={item.image} alt={item.title}/><span><b>{item.title}</b><small>{item.destination} · {item.duration}</small><Link href={`/experiences/${item.slug}`}>View experience →</Link></span></article>)}</div><Link className="experience-inline-link" href="/experiences">Explore all experiences <ArrowRight size={16}/></Link></section>}
      <section><div className="eyebrow dark">STAYS & LOCAL SUPPORT</div><h2>Where you stay and who looks after the journey</h2><p>[PLACEHOLDER: Confirm accommodation names or categories, guide arrangements, local operating partners and any included transfers before publishing these details.]</p></section>
      <section><div className="eyebrow dark">IMPORTANT TRIP NOTES</div><h2>Good to know</h2><ul className="editorial-check-list">{t.notes.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><div className="eyebrow dark">TRAVELLER FEEDBACK</div><h2>Reviews of this journey</h2><p>[PLACEHOLDER: Add verified reviews for this specific itinerary only, with traveller name, location and permission to publish.]</p></section>
      <section><div className="eyebrow dark">BOOKING & POLICIES</div><h2>Before you confirm</h2><p>An enquiry is not a booking. Availability, final price, payment schedule, cancellation terms and supplier services are confirmed in writing. No payment is required when you first enquire.</p><p>Ask us for the booking and cancellation terms that apply to your specific itinerary before making a payment.</p></section>
      <section className="editorial-final-cta"><h2>Make this journey your own</h2><p>Share your travel dates, number of travellers, hotel preference and any places you would like to add or skip. We’ll review the route and return with a tailored proposal.</p><a className="search-btn" href={`/?destination=${encodeURIComponent(t.region)}&package=${encodeURIComponent(t.name)}#enquiry`}>Get a personalised quote <span>→</span></a></section>
    </article><aside className="editorial-sidebar"><div><small>TRIP OVERVIEW</small><strong>{t.days} days / {t.days-1} nights</strong><p>{t.region}</p><small>PRICE ON REQUEST</small><strong>{money(t.priceFrom)}</strong><p>Per person, subject to group size, dates, accommodation and confirmed services.</p><a href={`/?destination=${encodeURIComponent(t.region)}&package=${encodeURIComponent(t.name)}#enquiry`}>Request availability →</a></div><div><small>PRICE & BOOKING CLARITY</small><p>No live inventory or instant booking is connected yet. An enquiry is not a reservation. Your trip is confirmed only after written supplier, price and payment confirmation.</p></div></aside></div>
    <div className="iu-trip-sticky"><a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a><Link href={enquiryHref}>Enquire about this trip</Link></div>
  </main></SiteChrome>;
}
