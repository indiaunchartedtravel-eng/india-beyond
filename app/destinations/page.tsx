import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Compass } from "lucide-react";
import { destinations } from "../../lib/travel-data";
import SiteChrome from "../components/SiteChrome";
import { uniqueTravelPhoto } from "../../lib/visual-assets";

export const metadata: Metadata = {
  title: "Rajasthan & India Travel Destinations | India Uncharted",
  description: "Explore Rajasthan first, from Jaipur and Jodhpur to Jaisalmer and Udaipur, then discover destination guides for private holidays across India.",
  alternates: { canonical: "https://indiauncharted.com/destinations" },
  openGraph: { title: "Explore India Destinations | India Uncharted", description: "Find the region that fits your interests, then shape a journey around your dates and pace.", url: "https://indiauncharted.com/destinations", type: "website" }
};

export default function DestinationsDirectoryPage() {
  return <SiteChrome><main className="editorial-page destination-directory">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Destinations</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · DESTINATION GUIDE</div>
      <h1>Every region has its own story. Find yours.</h1>
      <p>Begin with Rajasthan’s forts, desert towns and heritage cities, or explore other regions of India. We help shape private journeys around your dates, interests and pace.</p>
      <div className="editorial-hero-meta"><span><MapPin size={14}/> {destinations.length} destination guides</span><span><Compass size={14}/> Ideas across India</span><span>Private trip enquiries</span></div>
      <Link className="search-btn editorial-cta" href="/#enquiry">Plan a trip around my interests <ArrowRight size={16}/></Link>
    </header>
    <section className="destination-directory-intro">
      <div><span className="eyebrow dark">CHOOSE YOUR REGION</span><h2>Where would you like to go?</h2></div>
      <p>Browse a destination for inspiration, then open its guide for highlights, suggested time and related journey ideas. Travel dates, routes and local services are checked individually before a quotation is confirmed.</p>
    </section>
    <section className="destination-directory-grid">
      {[...destinations].sort((a,b)=>{const priority=["rajasthan","jaipur","jodhpur","jaisalmer","udaipur","ranthambore"];const ai=priority.indexOf(a.slug);const bi=priority.indexOf(b.slug);return (ai<0?999:ai)-(bi<0?999:bi);}).map((d,index)=><article className="destination-directory-card" key={d.slug}>
        <Link href={"/destinations/"+d.slug} className="destination-directory-image-link" aria-label={`Explore ${d.name}`}>
          <img src={uniqueTravelPhoto(index+16)} alt={`${d.name} travel destination in India`} loading="lazy"/>
          <span className="destination-directory-image-label">{d.region}</span>
        </Link>
        <div className="destination-directory-copy">
          <div className="destination-directory-meta"><span>DESTINATION GUIDE</span><span><MapPin size={13}/> {d.suggestedDays}</span></div>
          <h2><Link href={"/destinations/"+d.slug}>{d.name}</Link></h2>
          <p>{d.intro}</p>
          <Link className="destination-directory-link" href={"/destinations/"+d.slug}>Explore destination <ArrowRight size={15}/></Link>
        </div>
      </article>)}
    </section>
    <section className="destination-directory-cta">
      <div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>Tell us what you want from your India trip.</h2><p>Share your dates, interests, group size and preferred pace. We can suggest a practical route for you to consider.</p></div>
      <Link className="search-btn" href="/#enquiry">Help me choose a destination <ArrowRight size={16}/></Link>
    </section>
  </main></SiteChrome>;
}
