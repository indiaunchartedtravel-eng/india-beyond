import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Clock3 } from "lucide-react";
import SiteChrome from "../components/SiteChrome";
import { experiences, featuredExperienceDestinations } from "../../lib/experience-data";
import { getPublishedCmsPages } from "../../lib/public-cms";

export const metadata: Metadata = {
  title: "Things to Do in Jodhpur, Jaisalmer, Jaipur & More | India Uncharted",
  keywords: ["things to do in Jodhpur", "Jaisalmer experiences", "Jaipur local experiences", "Udaipur activities", "Agra experiences", "Delhi local tours", "Pushkar experiences", "Rajasthan guided experiences"],
  description: "Explore 42 local experiences across Jodhpur, Jaisalmer, Jaipur, Udaipur, Agra, Delhi and Pushkar. Discover heritage walks, food trails, desert outings, crafts and local culture.",
  alternates: { canonical: "https://indiauncharted.com/experiences" },
  openGraph: { title: "Local Experiences in Seven Indian Cities | India Uncharted", description: "Choose from heritage, food, desert, craft and nature experiences across Rajasthan, Agra and Delhi. Enquire individually or add them to a private tour.", url: "https://indiauncharted.com/experiences", type: "website" },
};

export default async function ExperiencesPage() {
  const cmsExperiences = await getPublishedCmsPages("experience");
  return <SiteChrome><main className="experience-hub">
    <header className="experience-hub-hero">
      <div className="experience-hub-hero-copy">
        <span className="eyebrow">INDIA UNCHARTED · LOCAL EXPERIENCES</span>
        <h1>Go beyond the usual sights. Meet the real character of each city.</h1>
        <p>Choose from handpicked experience ideas across Jodhpur, Jaisalmer, Jaipur, Udaipur, Agra, Delhi and Pushkar. Explore heritage, food, desert landscapes, crafts and local traditions.</p>
        <div className="experience-hub-actions"><a className="search-btn" href="#destination-experiences">Explore by destination <ArrowRight size={16}/></a><Link className="experience-hub-textlink" href="/tours">Explore tour packages</Link></div>
      </div>
    </header>
    <section className="experience-hub-intro">
      <div><span className="eyebrow dark">MAKE THE CITY YOURS</span><h2>Choose one experience or build a day around several.</h2></div>
      <div className="experience-models"><article><b>Book individually</b><p>Choose an activity, share your preferred date and group size, and ask us to confirm the local arrangement.</p></article><article><b>Add to a private tour</b><p>Tell us which experiences interest you and we can check how they fit your route, pace and travel dates.</p></article></div>
    </section>
    <section className="experience-category-section" id="destination-experiences">
      <div className="experience-section-heading"><span className="eyebrow dark">BROWSE SEVEN DESTINATIONS</span><h2>Where would you like to explore?</h2><p>Each destination has six different experience ideas to help you plan a more personal visit.</p></div>
      <div className="experience-category-grid">{featuredExperienceDestinations.map((city,i)=>{const first=experiences.find(item=>item.destination===city);const count=experiences.filter(item=>item.destination===city).length;return <a href={`#city-${city.toLowerCase()}`} key={city}><span className="experience-category-image" style={{backgroundImage:`url(${first?.image ?? ""})`}} aria-hidden="true"/><span className="experience-category-number">0{i+1}</span><b>{city}</b><p>{count} local experiences</p><ArrowRight size={16}/></a>})}</div>
    </section>
    <section className="experience-list-section" id="experience-list">
      <div className="experience-section-heading"><span className="eyebrow dark">THE COLLECTION</span><h2>Local experiences, city by city.</h2><p>These are enquiry-led experiences. We confirm the provider, date, inclusions, price and availability with you before accepting a booking.</p></div>
      {featuredExperienceDestinations.map(city=>{const items=experiences.filter(item=>item.destination===city);return <section className="experience-category-block" id={`city-${city.toLowerCase()}`} key={city}><div className="experience-category-title"><div><h3>{city}</h3><p>Discover {city} through local stories, places and experiences.</p></div><span>{items.length} experiences</span></div><div className="experience-product-grid">{items.map(item=><article className="experience-product-card" key={item.slug}><Link href={`/experiences/${item.slug}`} className="experience-product-image" style={{backgroundImage:`url('${item.image}')`}} aria-label={`View ${item.title}`}/><div className="experience-product-content"><span className="experience-product-category">{item.category}</span><h3><Link href={`/experiences/${item.slug}`}>{item.title}</Link></h3><div className="experience-product-meta"><span><MapPin size={14}/>{item.destination}</span><span><Clock3 size={14}/>{item.duration}</span></div><p>{item.summary}</p><Link className="experience-product-link" href={`/experiences/${item.slug}`}>View experience <ArrowRight size={15}/></Link></div></article>)}</div></section>})}
    </section>
    {cmsExperiences.length > 0 && <section className="experience-list-section"><div className="experience-section-heading"><span className="eyebrow dark">MORE LOCAL EXPERIENCES</span><h2>New experiences from our team</h2></div><div className="experience-product-grid">{cmsExperiences.map(item=><article className="experience-product-card" key={item.slug}><div className="experience-product-content"><span className="experience-product-category">INDIA UNCHARTED</span><h3><Link href={"/experiences/"+item.slug}>{item.title}</Link></h3><p>{item.excerpt}</p><Link className="experience-product-link" href={"/experiences/"+item.slug}>View experience <ArrowRight size={15}/></Link></div></article>)}</div></section>}
    <section className="experience-hub-cta"><div><span className="eyebrow">PLAN IT YOUR WAY</span><h2>Want to combine a few experiences?</h2><p>Tell us where you are travelling, what interests you and how much time you have. We can discuss suitable activities for your private tour.</p></div><Link className="search-btn" href="/?interest=Experiences#enquiry">Plan my experience-led trip <ArrowRight size={16}/></Link></section>
    <p className="experience-hub-note">Availability and pricing are not live on this website. Every experience is subject to supplier confirmation, operating conditions, permits where applicable, and written agreement before booking. An enquiry does not confirm a reservation.</p>
  </main></SiteChrome>;
}
