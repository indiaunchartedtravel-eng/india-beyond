import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Compass } from "lucide-react";
import { tours } from "../../lib/travel-data";
import SiteChrome from "../components/SiteChrome";
import { uniqueTravelPhoto } from "../../lib/visual-assets";

export const metadata: Metadata = {
  title: "India Tour Packages | Private & Tailor-Made Journeys",
  description: "Explore India tour ideas across Rajasthan, the Golden Triangle, wildlife, heritage and regional journeys. Request a date-specific itinerary and quotation.",
  alternates: { canonical: "https://indiauncharted.com/tours" },
  openGraph: { title: "India Tours & Private Journeys | India Uncharted", description: "Explore suggested India itineraries and shape a private journey around your travel dates and interests.", url: "https://indiauncharted.com/tours", type: "website" }
};

export default function ToursDirectoryPage() {
  const featured = tours.find((tour) => tour.slug === "royal-rajasthan-discovery");
  return <SiteChrome><main className="editorial-page tours-directory">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>India tours</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · PRIVATE & TAILOR-MADE TRAVEL</div>
      <h1>See more of India, at a pace that feels right.</h1>
      <p>Explore suggested routes for culture, heritage, wildlife, coastlines and regional discovery. Use an itinerary as a starting point; we can discuss changes to suit your dates, interests and travel style.</p>
      <div className="editorial-hero-meta"><span>{tours.length} suggested itineraries</span><span>Private trip enquiries</span><span>Prices confirmed by quotation</span></div>
      <Link className="search-btn editorial-cta" href="/#enquiry">Plan my India journey <ArrowRight size={16}/></Link>
    </header>
    {featured&&<section className="tours-featured">
      <img src={uniqueTravelPhoto(8,1400)} alt="Rajasthan heritage architecture and landscape" loading="lazy"/>
      <div className="tours-featured-copy"><span className="eyebrow dark">A GOOD PLACE TO BEGIN · RAJASTHAN</span><h2>{featured.name}</h2><p>{featured.summary}</p><div className="tours-featured-meta"><span><CalendarDays size={14}/>{featured.days} days / {featured.days-1} nights</span><span><MapPin size={14}/>{featured.region}</span></div><Link className="search-btn" href={"/tours/"+featured.slug}>Explore this itinerary <ArrowRight size={16}/></Link></div>
    </section>}
    <section className="tours-directory-heading"><div><span className="eyebrow dark">EXPLORE THE COLLECTION</span><h2>Find a journey to match your interests.</h2></div><p>Each page explains the suggested route, highlights and planning notes. Hotels, transport, guides, activities, inclusions and final prices are confirmed for your requested dates.</p></section>
    <section className="tours-directory-grid">
      {tours.map((t,index)=><article key={t.slug} className="tour-directory-card">
        <Link href={"/tours/"+t.slug} className="tour-directory-image-link" aria-label={`View ${t.name} itinerary`}><img className="tour-directory-image" src={uniqueTravelPhoto(index+8)} alt={`${t.name} travel experience in India`} loading="lazy"/><span>{t.category}</span></Link>
        <div className="tour-directory-card-body">
          <div className="tour-directory-meta"><span><CalendarDays size={14}/>{t.days} days / {t.days-1} nights</span><span><MapPin size={14}/>{t.region}</span></div>
          <h2>{t.name}</h2><p>{t.summary}</p>
          <Link href={"/tours/"+t.slug} className="tour-directory-link">View itinerary <ArrowRight size={15}/></Link>
        </div>
      </article>)}
    </section>
    <section className="tours-directory-cta"><div><span className="eyebrow">YOUR ROUTE, YOUR WAY</span><h2>Have a different journey in mind?</h2><p>Tell us where you want to go, when you plan to travel and who is coming. We’ll review the request and share a tailored proposal if the arrangements can be confirmed.</p></div><Link className="search-btn" href="/#enquiry">Request a custom itinerary <ArrowRight size={16}/></Link></section>
    <p className="tours-directory-note">These are suggested itineraries, not live departures or instant-booking offers. Availability, operating providers, final services, prices and cancellation terms are confirmed in writing before payment.</p>
  </main></SiteChrome>;
}
