import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Clock3 } from "lucide-react";
import SiteChrome from "../components/SiteChrome";
import { experienceCategories, experiences } from "../../lib/experience-data";

export const metadata: Metadata = {
  title: "India Experiences | Local Activities, Culture & Adventure",
  keywords: ["India travel experiences", "local experiences in India", "Rajasthan cultural experiences", "Goa activities", "India food and heritage tours"],
  description: "Discover individual travel experiences across India, from Rajasthan desert and heritage outings to Goa food and yoga experiences. Enquire individually or add an experience to a tour.",
  alternates: { canonical: "https://indiauncharted.com/experiences" },
  openGraph: { title: "Experiences Across India | India Uncharted", description: "Book an individual local experience or add meaningful activities to your India tour. Availability is confirmed before booking.", url: "https://indiauncharted.com/experiences", type: "website" },
};

export default function ExperiencesPage() {
  return <SiteChrome><main className="experience-hub">
    <header className="experience-hub-hero">
      <div className="experience-hub-hero-copy">
        <span className="eyebrow">INDIA UNCHARTED · LOCAL EXPERIENCES</span>
        <h1>Make room for the moments that make a journey.</h1>
        <p>Discover local activities, culture, food, nature and wellness across India. Book an experience on its own or add it to a private India tour.</p>
        <div className="experience-hub-actions"><a className="search-btn" href="#experience-list">Explore experiences <ArrowRight size={16}/></a><Link className="experience-hub-textlink" href="/tours">Explore tour packages</Link></div>
      </div>
    </header>
    <section className="experience-hub-intro">
      <div><span className="eyebrow dark">TWO WAYS TO EXPERIENCE INDIA</span><h2>One activity or part of a bigger journey.</h2></div>
      <div className="experience-models"><article><b>Book individually</b><p>Choose one activity, share your preferred date and group size, and request availability.</p></article><article><b>Add to a tour</b><p>Tell us which activities interest you and we can include suitable options in your personalised itinerary.</p></article></div>
    </section>
    <section className="experience-category-section"><div className="experience-section-heading"><span className="eyebrow dark">BROWSE BY INTEREST</span><h2>Find an experience that feels like you.</h2></div><div className="experience-category-grid">{experienceCategories.map((category,i)=><a href={`#category-${i}`} key={category.title}><span className="experience-category-image" style={{backgroundImage:`url(${category.image})`}} aria-hidden="true"/><span className="experience-category-number">0{i+1}</span><b>{category.title}</b><p>{category.description}</p><ArrowRight size={16}/></a>)}</div></section>
    <section className="experience-list-section" id="experience-list">
      <div className="experience-section-heading"><span className="eyebrow dark">START EXPLORING</span><h2>Experiences to add to your India story.</h2><p>These are enquiry-led experience ideas. We confirm the provider, date, inclusions, price and availability with you before accepting a booking.</p></div>
      {experienceCategories.map((category,i)=>{const items=experiences.filter(item=>item.category===category.title);return items.length?<section className="experience-category-block" id={`category-${i}`} key={category.title}><div className="experience-category-title"><h3>{category.title}</h3><span>{items.length} {items.length===1?"experience":"experiences"}</span></div><div className="experience-product-grid">{items.map(item=><article className="experience-product-card" key={item.slug}><Link href={`/experiences/${item.slug}`} className="experience-product-image" style={{backgroundImage:`url('${item.image}')`}} aria-label={`View ${item.title}`}/><div className="experience-product-content"><span className="experience-product-category">{item.category}</span><h3><Link href={`/experiences/${item.slug}`}>{item.title}</Link></h3><div className="experience-product-meta"><span><MapPin size={14}/>{item.destination}</span><span><Clock3 size={14}/>{item.duration}</span></div><p>{item.summary}</p><Link className="experience-product-link" href={`/experiences/${item.slug}`}>View experience <ArrowRight size={15}/></Link></div></article>)}</div></section>:null})}
    </section>
    <section className="experience-hub-cta"><div><span className="eyebrow">PLAN IT YOUR WAY</span><h2>Want to combine a few experiences?</h2><p>Tell us where you are travelling, what interests you and how much time you have. We can discuss suitable activities for your private tour.</p></div><Link className="search-btn" href="/?interest=Experiences#enquiry">Plan my experience-led trip <ArrowRight size={16}/></Link></section>
    <p className="experience-hub-note">Availability and pricing are not live on this website. Every experience is subject to supplier confirmation, operating conditions, permits where applicable, and written agreement before booking. An enquiry does not confirm a reservation.</p>
  </main></SiteChrome>;
}
