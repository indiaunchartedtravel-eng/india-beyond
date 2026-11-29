import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../components/site-chrome";
import Link from "next/link";
import { ArrowRight, Compass, MapPin, CalendarDays, Sparkles } from "lucide-react";
import { destinations } from "../../lib/travel-data";

export const metadata: Metadata = {
 title: "Explore India Destinations | India Beyond",
 description: "Explore Rajasthan, Kerala, Goa, Kashmir, Ladakh and more with India Beyond. Read destination guides, discover highlights and plan a tailor-made India holiday.",
 alternates: { canonical: "https://india-beyond.vercel.app/destinations" },
 openGraph: { title: "Explore India Destinations | India Beyond", description: "Find your next India journey with destination guides, travel inspiration and practical planning notes.", url: "https://india-beyond.vercel.app/destinations", type: "website" }
};
const photos: Record<string,string> = {
 rajasthan:"https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1100&q=85",
 kerala:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1100&q=85",
 goa:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1100&q=85",
 kashmir:"https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1100&q=85",
 ladakh:"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1100&q=85",
 uttarakhand:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85",
 "himachal-pradesh":"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1100&q=85",
 "tamil-nadu":"https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1100&q=85",
 karnataka:"https://images.unsplash.com/photo-1600100397608-f0107d2c9e5c?auto=format&fit=crop&w=1100&q=85",
 "northeast-india":"https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85",
 "andaman-islands":"https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1100&q=85",
 varanasi:"https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1100&q=85"
};
export default function DestinationsIndexPage(){
 return <><SiteHeader /><main className="destinations-index">
  <section className="destinations-index-hero"><div className="destinations-index-shade"/><div className="destinations-index-hero-copy"><span>DISCOVER INDIA · YOUR WAY</span><h1>Find the place<br/>that <em>calls you.</em></h1><p>From royal cities and desert landscapes to Himalayan valleys, tropical coastlines and quiet backwaters. Start with a destination and shape a journey around your interests.</p><Link href="/#enquiry" className="search-btn">Plan a private journey <ArrowRight size={16}/></Link></div></section>
  <section className="destinations-index-intro"><div><span className="eyebrow dark">EXPLORE OUR DESTINATIONS</span><h2>One country. Many different journeys.</h2></div><p>Browse our destination guides for highlights, suggested travel time, seasonal notes and places to explore. Every route is a starting point; exact services, availability and pricing are confirmed in your written proposal.</p></section>
  <section className="destinations-index-grid">{destinations.map((d,i)=><article className="destination-index-card" key={d.slug}><Link href={`/destinations/${d.slug}`} className="destination-index-image" style={{backgroundImage:`url('${photos[d.slug]||photos.rajasthan}')`}}><span>{String(i+1).padStart(2,"0")}</span><b>Explore guide <ArrowRight size={15}/></b></Link><div className="destination-index-copy"><span className="destination-index-region"><MapPin size={13}/>{d.region}</span><h2><Link href={`/destinations/${d.slug}`}>{d.name}</Link></h2><p>{d.intro}</p><div className="destination-index-facts"><span><CalendarDays size={14}/>{d.suggestedDays}</span><span><Sparkles size={14}/>{d.idealFor.slice(0,2).join(" · ")}</span></div><Link className="destination-index-link" href={`/destinations/${d.slug}`}>Explore {d.name} <ArrowRight size={15}/></Link></div></article>)}</section>
  <section className="destinations-index-cta"><div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>Tell us what you want from your India trip.</h2><p>Share your travel dates, interests and pace. We can help compare destinations and build a practical route.</p></div><Link href="/#enquiry" className="search-btn">Talk to our travel team <ArrowRight size={16}/></Link></section>
  <p className="destinations-index-note">Destination information is general planning guidance. Seasonal conditions, access, permits, local services and travel advisories should be checked again for your dates.</p>
 </main><SiteFooter /></>;
}
