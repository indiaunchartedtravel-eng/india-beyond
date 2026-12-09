import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import SiteChrome from "../components/SiteChrome";
export const metadata: Metadata = {
  title: "Contact India Uncharted | Plan Your India Trip",
  description: "Contact India Uncharted in Jodhpur to discuss private India tours, group departures, local experiences and wellness retreat enquiries.",
  alternates: { canonical: "https://www.indiauncharted.com/contact" },
  openGraph: { title: "Contact India Uncharted", description: "Tell us what kind of India journey you have in mind.", url: "https://www.indiauncharted.com/contact", type: "website" }
};

export default function ContactPage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">LET’S PLAN YOUR INDIA JOURNEY</div>
      <h1>Tell us where you would like to begin.</h1>
      <p>Share your travel dates, destinations, number of travellers and the experiences that interest you. Our team can review your enquiry and discuss the next steps.</p>
    </header>
    <section style={{maxWidth:1000,margin:"0 auto",padding:"55px 24px 90px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:20}}>
      <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:24}}><Mail/><h2>Email</h2><p>For itinerary and partnership enquiries.</p><a href="mailto:indiaunchartedtravel@gmail.com">indiaunchartedtravel@gmail.com</a></article>
      <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:24}}><Phone/><h2>Call</h2><p>Speak with the India Uncharted team.</p><a href="tel:+918005967178">+91 8005967178</a></article>
      <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:24}}><MapPin/><h2>Office</h2><p>Killi Khana, Jodhpur, Rajasthan, India.</p><p>Contact us before visiting so we can confirm availability.</p></article>
    </section>
    <section className="editorial-final-cta" style={{maxWidth:900,margin:"0 auto 70px",padding:"38px 24px",textAlign:"center"}}><h2>Ready to share your travel idea?</h2><p>Use the website enquiry form to tell us about your destination, dates and group size.</p><Link className="search-btn" href="/#enquiry">Send a trip enquiry <ArrowRight size={16}/></Link></section>
  </main></SiteChrome>;
}
