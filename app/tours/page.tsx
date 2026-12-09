import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { tours } from "../../lib/travel-data";
import SiteChrome from "../components/SiteChrome";

const tourImages: Record<string,string> = {
  "golden-triangle-tour":"https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85",
  "royal-rajasthan-discovery":"https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
  "kerala-backwaters":"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
  "goa-coast-culture":"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85"
};
const fallbackTourImage = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85";

export const metadata: Metadata = {
  title: "India Tour Packages & Private Journeys",
  description: "Explore Rajasthan, Golden Triangle, wildlife, heritage and regional India tour itineraries. Request a personalised quote with confirmed dates, hotels and services.",
  alternates: { canonical: "https://www.indiauncharted.com/tours" },
  openGraph: { title: "India Tours & Private Journeys | India Uncharted", description: "Browse thoughtfully planned India tours and request a personalised itinerary.", url: "https://www.indiauncharted.com/tours", type: "website" }
};

export default function ToursDirectoryPage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>India tours</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · PRIVATE & SMALL-GROUP TRAVEL</div>
      <h1>Journeys across India, planned around you.</h1>
      <p>Explore a starting collection of cultural routes, wildlife extensions, desert journeys and regional holidays. Every itinerary can be adjusted to your dates, pace and interests.</p>
      <div className="editorial-hero-meta"><span>{tours.length} suggested itineraries</span><span>Prices on request</span><span>Enquiry-first planning</span></div>
    </header>
    <section className="tours-directory-grid" style={{maxWidth:1180,margin:"0 auto",padding:"56px 22px 90px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:20}}>
      {tours.map(t=><article key={t.slug} className="tour-directory-card">
        <img className="tour-directory-image" src={tourImages[t.slug] || fallbackTourImage} alt={`${t.name} travel experience`} loading="lazy"/>
        <div className="tour-directory-card-body"><div className="eyebrow dark">{t.category}</div><h2 style={{fontSize:23,lineHeight:1.2,margin:"12px 0"}}>{t.name}</h2>
        <p style={{fontSize:14,lineHeight:1.7,color:"#64736b"}}>{t.summary}</p>
        <div style={{display:"flex",gap:16,flexWrap:"wrap",fontSize:12,color:"#637269",margin:"18px 0"}}><span><CalendarDays size={14} style={{display:"inline",verticalAlign:"middle"}}/> {t.days} days / {t.days-1} nights</span><span><MapPin size={14} style={{display:"inline",verticalAlign:"middle"}}/> {t.region}</span></div>
        <Link href={"/tours/"+t.slug} className="deals-view-all">View itinerary <ArrowRight size={15}/></Link></div>
      </article>)}
    </section>
    <section className="editorial-final-cta" style={{maxWidth:900,margin:"0 auto 70px",padding:"38px 24px",textAlign:"center"}}><h2>Have a different route in mind?</h2><p>Tell us your travel dates, group size and interests. We can shape a private India journey around the places you want to see.</p><Link className="search-btn" href="/#enquiry">Plan a private India trip <ArrowRight size={16}/></Link></section>
  </main></SiteChrome>;
}
