import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Compass } from "lucide-react";
import { destinations } from "../../lib/travel-data";
import SiteChrome from "../components/SiteChrome";
import { travelPhotoForRegion } from "../../lib/visual-assets";
import { getPublishedCmsPages } from "../../lib/public-cms";

export const metadata: Metadata = {
  title: "Explore India Destinations | India Uncharted",
  description: "Discover destinations across India, from Rajasthan and the Golden Triangle to Kerala, Goa, the Himalayas, North-East India, wildlife regions and islands.",
  alternates: { canonical: "https://indiauncharted.com/destinations" },
  openGraph: { title: "Explore India Destinations | India Uncharted", description: "Discover regions and destinations across India, then shape a private journey around your dates and interests.", url: "https://indiauncharted.com/destinations", type: "website" }
};

export default async function DestinationsDirectoryPage() {
  const cmsDestinations = await getPublishedCmsPages("destination");
  const directoryDestinations = [...cmsDestinations.map((page) => ({ slug: page.slug, name: page.title, region: "India", intro: page.excerpt || "Explore this destination with India Uncharted.", suggestedDays: "Tailor-made journey" })), ...destinations.filter((destination) => !cmsDestinations.some((page) => page.slug === destination.slug))];
  const destinationOrder = ["rajasthan","kerala","goa","kashmir","ladakh","uttarakhand","himachal-pradesh","tamil-nadu","karnataka","northeast-india","andaman-islands","varanasi","delhi","agra","amritsar","mumbai","kolkata","ahmedabad","khajuraho","bodh-gaya","nalanda","sanchi","bhopal","konark","puri","darjeeling","sikkim","kollam","varkala"];
  return <SiteChrome><main className="editorial-page destination-directory">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Destinations</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · DESTINATION GUIDE</div>
      <h1>Every region of India has a story. Find yours.</h1>
      <p>Discover India from the desert cities of Rajasthan to Kerala’s backwaters, Goa’s coast, Himalayan valleys, North-East landscapes, historic cities and island escapes. Build a journey around the places and experiences that matter to you.</p>
      <div className="editorial-hero-meta"><span><MapPin size={14}/> {directoryDestinations.length} destination guides</span><span><Compass size={14}/> Destinations across India</span><span>Private trip enquiries</span></div>
      <Link className="search-btn editorial-cta" href="/plan-your-trip">Plan a trip around my interests <ArrowRight size={16}/></Link>
    </header>
    <section className="destination-directory-intro">
      <div><span className="eyebrow dark">EXPLORE THE COUNTRY</span><h2>Where would you like to go?</h2></div>
      <p>Start with a region or destination guide, then explore suggested travel time, highlights and planning notes. Routes, seasonal access and local services are checked individually before a quotation is confirmed.</p>
    </section>
    <section className="destination-directory-grid">
      {[...directoryDestinations].sort((a,b)=>{const ai=destinationOrder.indexOf(a.slug);const bi=destinationOrder.indexOf(b.slug);return (ai<0?999:ai)-(bi<0?999:bi);}).map((d,index)=><article className="destination-directory-card" key={d.slug}>
        <Link href={"/destinations/"+d.slug} className="destination-directory-image-link" aria-label={`Explore ${d.name}`}>
          <img src={travelPhotoForRegion(d.slug, index)} alt={`${d.name} travel destination in India`} loading="lazy"/>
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
      <div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>Tell us what you want from your India trip.</h2><p>Share your dates, interests, group size and preferred pace. We can suggest a practical route that may combine several regions.</p></div>
      <Link className="search-btn" href="/plan-your-trip">Plan a tailor-made India journey <ArrowRight size={16}/></Link>
    </section>
  </main></SiteChrome>;
}
