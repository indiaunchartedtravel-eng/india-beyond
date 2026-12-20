import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Heart, MapPin, ShieldCheck } from "lucide-react";

import SiteChrome from "../components/SiteChrome";
export const metadata: Metadata = {
  title: "About India Uncharted | Travel Differently",
  description: "Learn about India Uncharted, an India-focused travel company creating private journeys, regional experiences and wellness holiday enquiries.",
  alternates: { canonical: "https://indiauncharted.com/about" },
  openGraph: { title: "About India Uncharted", description: "Thoughtful journeys shaped around India's regions, people and culture.", url: "https://indiauncharted.com/about", type: "website" }
};

export default function AboutPage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>About India Uncharted</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">TRAVEL DIFFERENTLY · INDIA UNCHARTED</div>
      <h1>India is best discovered one thoughtful journey at a time.</h1>
      <p>India Uncharted is an India-based travel operator arranging journeys, sightseeing, transport, adventure experiences and wellness holidays. We plan the trip with you and coordinate the services needed for your itinerary.</p>
      <div className="editorial-hero-meta"><span>Based in Jodhpur, Rajasthan</span><span>Serving travellers worldwide</span><span>Private and group enquiries</span></div>
    </header>
        <div className="editorial-photo-band" role="img" aria-label="India travel photography" style={{backgroundImage:"linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('https://commons.wikimedia.org/wiki/Special:FilePath/Mehrangarh%20Fort%20-%20Jodhpur.jpg?width=1800')"}} />
<section style={{maxWidth:980,margin:"0 auto",padding:"60px 24px",display:"grid",gap:28}}>
      <div><div className="eyebrow dark">OUR APPROACH</div><h2>Good travel planning starts with listening.</h2><p>India is not one single experience. A Rajasthan heritage route, a Kerala backwater holiday, a Himalayan journey and a week at a yoga retreat each need a different pace and a different kind of preparation. India Uncharted takes responsibility for planning and coordinating the travel arrangements we confirm with you. Depending on the service and destination, delivery may be by our own operation or a clearly identified specialist local provider.</p></div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:20}}>
        <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:22}}><Compass/><h3>Regional discovery</h3><p>Explore destinations through their history, landscapes, food and local traditions.</p></article>
        <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:22}}><Heart/><h3>Travel at your pace</h3><p>Discuss private journeys, small-group ideas, cultural experiences and wellness stays.</p></article>
        <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:22}}><ShieldCheck/><h3>Clear before confirmation</h3><p>We aim to make prices, inclusions, provider details and booking conditions clear in writing before payment.</p></article>
      </div>
      <div><div className="eyebrow dark">HOW IT WORKS</div><h2>From first idea to confirmed plan.</h2><ol><li>Share your dates, group size, budget range and interests.</li><li>We plan the route and coordinate the services required, using specialist local providers where needed.</li><li>You receive a written proposal with the services, price, inclusions and conditions stated.</li><li>Your booking is confirmed only after service availability, operating arrangements and payment terms are agreed in writing.</li></ol></div>
      <div style={{background:"#f6f5ef",padding:28,borderRadius:10}}><div className="eyebrow dark">FIND US</div><h2>India Uncharted</h2><p><MapPin size={15} style={{display:"inline",verticalAlign:"middle"}}/> Killi Khana, Jodhpur, Rajasthan, India</p><p><a href="mailto:indiaunchartedtravel@gmail.com">indiaunchartedtravel@gmail.com</a> · <a href="tel:+918005967178">+91 8005967178</a></p><Link className="search-btn" href="/contact">Contact our team <ArrowRight size={16}/></Link></div>
    </section>
  </main></SiteChrome>;
}
