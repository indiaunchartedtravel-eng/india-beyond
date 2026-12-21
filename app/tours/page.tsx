import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Compass } from "lucide-react";
import { tours } from "../../lib/travel-data";
import SiteChrome from "../components/SiteChrome";
import { travelPhotoForRegion } from "../../lib/visual-assets";
import { getPublishedCmsPages } from "../../lib/public-cms";

export const metadata: Metadata = {
  title: "India Tour Packages | Private & Tailor-Made Journeys",
  description: "Explore private India tour packages across Rajasthan, North and South India, the Himalayas, the North-East, wildlife regions and the coast. Request a tailor-made itinerary.",
  alternates: { canonical: "https://indiauncharted.com/tours", languages: { en: "https://indiauncharted.com/tours", fr: "https://indiauncharted.com/fr/circuits" } },
  openGraph: { title: "India Tours & Private Journeys | India Uncharted", description: "Discover journeys across India and combine regions in one tailor-made private holiday.", url: "https://indiauncharted.com/tours", type: "website" }
};

export default async function ToursDirectoryPage() {
  const cmsTourPages = await getPublishedCmsPages("tour_package");
  const featured = tours.find((tour) => tour.slug === "golden-triangle-tour");
  return <SiteChrome><main className="editorial-page tours-directory">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>India tours</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · PRIVATE & GROUP JOURNEYS</div>
      <h1>Discover India. One journey, many possibilities.</h1>
      <p>From royal cities and Himalayan landscapes to tropical coastlines, wildlife reserves and living cultural traditions, choose a private journey built around your dates or a planned group departure with a shared itinerary. Combine destinations across states in one tailor-made holiday.</p>
      <div className="editorial-hero-meta"><span>{tours.length} suggested itineraries</span><span>Journeys across India</span><span>Prices confirmed by quotation</span></div>
      <div className="editorial-hero-actions"><Link className="search-btn editorial-cta" href="/plan-your-trip">Plan a private journey <ArrowRight size={16}/></Link><Link className="search-btn" href="/group-departures">Explore 2027 group departures <ArrowRight size={16}/></Link></div>
    </header>
    {featured&&<section className="tours-featured">
      <img src={travelPhotoForRegion(featured.region,12)} alt="North India heritage journey" loading="lazy" />
      <div className="tours-featured-copy"><span className="eyebrow dark">A FIRST JOURNEY THROUGH INDIA</span><h2>{featured.name}</h2><p>{featured.summary}</p><div className="tours-featured-meta"><span><CalendarDays size={14}/>{featured.days} days / {featured.days-1} nights</span><span><MapPin size={14}/>{featured.region}</span></div><Link className="search-btn" href={"/tours/"+featured.slug}>Explore this itinerary <ArrowRight size={16}/></Link></div>
    </section>}
    <section className="tours-directory-heading"><div className="eyebrow dark">TWO WAYS TO TRAVEL</div><h2>Choose a private journey or a fixed-date group tour.</h2><p>Private journeys are quoted around your dates, interests and party size. Group departures follow a shared itinerary and schedule, with confirmed dates, per-person prices and seats published only when arrangements are ready.</p><p><Link href="/plan-your-trip">Request a private tour quote <ArrowRight size={14}/></Link> · <Link href="/group-departures">Explore group departures <ArrowRight size={14}/></Link></p><div><span className="eyebrow dark">EXPLORE INDIA</span><h2>Choose a journey, or create your own route.</h2></div><p>Browse suggested itineraries across India. Each route is a starting point: accommodation, transport, guides, activities, inclusions and final prices are checked for your requested dates before confirmation. You can also combine multiple states in one trip.</p></section>
    <section className="tours-directory-grid">
      {tours.map((t,index)=><article key={t.slug} className="tour-directory-card">
        <Link href={"/tours/"+t.slug} className="tour-directory-image-link" aria-label={`View ${t.name} itinerary`}><img className="tour-directory-image" src={travelPhotoForRegion(t.region,index)} alt={`${t.name} travel experience in India`} loading="lazy" /><span>{t.category}</span></Link>
        <div className="tour-directory-card-body">
          <div className="tour-directory-meta"><span><CalendarDays size={14}/>{t.days} days / {t.days-1} nights</span><span><MapPin size={14}/>{t.region}</span></div>
          <h2>{t.name}</h2><p>{t.summary}</p>
          <Link href={"/tours/"+t.slug} className="tour-directory-link">View itinerary <ArrowRight size={15}/></Link>
        </div>
      </article>)}
    </section>
    {cmsTourPages.length > 0 && <section className="tours-directory-grid"><div className="tours-directory-heading"><div className="eyebrow dark">MORE JOURNEYS</div><h2>Additional tour ideas</h2></div>{cmsTourPages.map(page=><article key={page.slug} className="tour-directory-card"><div className="tour-directory-card-body"><div className="tour-directory-meta"><span>INDIA UNCHARTED</span></div><h2>{page.title}</h2><p>{page.excerpt}</p><Link href={"/tours/"+page.slug} className="tour-directory-link">Explore this tour <ArrowRight size={15}/></Link></div></article>)}</section>}
    <section className="tours-directory-cta"><div><span className="eyebrow">YOUR INDIA, YOUR ROUTE</span><h2>Want to visit more than one region?</h2><p>Tell us the states or experiences you have in mind, your dates, group size and preferred pace. We can review the route and prepare one joined-up proposal when the arrangements can be confirmed.</p></div><Link className="search-btn" href="/plan-your-trip">Create a custom India itinerary <ArrowRight size={16}/></Link></section>
    <p className="tours-directory-note">These are suggested itineraries, not live departures or instant-booking offers. Availability, operating providers, final services, prices, permits and cancellation terms are confirmed in writing before payment.</p>
    <p className="tours-directory-note"><Link href="/destinations">Explore all India destination guides <ArrowRight size={14}/></Link></p>
  </main></SiteChrome>;
}
