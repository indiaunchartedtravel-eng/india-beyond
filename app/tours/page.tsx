import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Compass } from "lucide-react";
import { tours } from "../../lib/travel-data";
import SiteChrome from "../components/SiteChrome";
import { travelPhotoForRegion, travelPhotoSources } from "../../lib/visual-assets";

export const metadata: Metadata = {
  title: "India Tour Packages | Private & Tailor-Made Journeys",
  description: "Explore private India tour packages across Rajasthan, North and South India, the Himalayas, the North-East, wildlife regions and the coast. Request a tailor-made itinerary.",
  alternates: { canonical: "https://indiauncharted.com/tours" },
  openGraph: { title: "India Tours & Private Journeys | India Uncharted", description: "Discover journeys across India and combine regions in one tailor-made private holiday.", url: "https://indiauncharted.com/tours", type: "website" }
};

export default function ToursDirectoryPage() {
  const featured = tours.find((tour) => tour.slug === "golden-triangle-tour");
  return <SiteChrome><main className="editorial-page tours-directory">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>India tours</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · PRIVATE & TAILOR-MADE TRAVEL</div>
      <h1>Discover India. One journey, many possibilities.</h1>
      <p>From royal cities and Himalayan landscapes to tropical coastlines, wildlife reserves and living cultural traditions, explore India through private journeys shaped around your dates, interests and pace. Combine destinations across states in one tailor-made holiday.</p>
      <div className="editorial-hero-meta"><span>{tours.length} suggested itineraries</span><span>Journeys across India</span><span>Prices confirmed by quotation</span></div>
      <Link className="search-btn editorial-cta" href="/#enquiry">Plan my India journey <ArrowRight size={16}/></Link>
    </header>
    {featured&&<section className="tours-featured">
      <img src={travelPhotoForRegion(featured.region,12)} alt="North India heritage journey" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = travelPhotoSources.jaipur.url; }} />
      <div className="tours-featured-copy"><span className="eyebrow dark">A FIRST JOURNEY THROUGH INDIA</span><h2>{featured.name}</h2><p>{featured.summary}</p><div className="tours-featured-meta"><span><CalendarDays size={14}/>{featured.days} days / {featured.days-1} nights</span><span><MapPin size={14}/>{featured.region}</span></div><Link className="search-btn" href={"/tours/"+featured.slug}>Explore this itinerary <ArrowRight size={16}/></Link></div>
    </section>}
    <section className="tours-directory-heading"><div><span className="eyebrow dark">EXPLORE INDIA</span><h2>Choose a journey, or create your own route.</h2></div><p>Browse suggested itineraries across India. Each route is a starting point: accommodation, transport, guides, activities, inclusions and final prices are checked for your requested dates before confirmation. You can also combine multiple states in one trip.</p></section>
    <section className="tours-directory-grid">
      {tours.map((t,index)=><article key={t.slug} className="tour-directory-card">
        <Link href={"/tours/"+t.slug} className="tour-directory-image-link" aria-label={`View ${t.name} itinerary`}><img className="tour-directory-image" src={travelPhotoForRegion(t.region,index)} alt={`${t.name} travel experience in India`} loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = travelPhotoSources.jaipur.url; }} /><span>{t.category}</span></Link>
        <div className="tour-directory-card-body">
          <div className="tour-directory-meta"><span><CalendarDays size={14}/>{t.days} days / {t.days-1} nights</span><span><MapPin size={14}/>{t.region}</span></div>
          <h2>{t.name}</h2><p>{t.summary}</p>
          <Link href={"/tours/"+t.slug} className="tour-directory-link">View itinerary <ArrowRight size={15}/></Link>
        </div>
      </article>)}
    </section>
    <section className="tours-directory-cta"><div><span className="eyebrow">YOUR INDIA, YOUR ROUTE</span><h2>Want to visit more than one region?</h2><p>Tell us the states or experiences you have in mind, your dates, group size and preferred pace. We can review the route and prepare one joined-up proposal when the arrangements can be confirmed.</p></div><Link className="search-btn" href="/#enquiry">Create a custom India itinerary <ArrowRight size={16}/></Link></section>
    <p className="tours-directory-note">These are suggested itineraries, not live departures or instant-booking offers. Availability, operating providers, final services, prices, permits and cancellation terms are confirmed in writing before payment.</p>
    <p className="tours-directory-note"><Link href="/destinations">Explore all India destination guides <ArrowRight size={14}/></Link></p>
  </main></SiteChrome>;
}
