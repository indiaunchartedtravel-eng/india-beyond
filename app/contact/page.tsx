import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import SiteChrome from "../components/SiteChrome";
import ContactEnquiryForm from "./ContactEnquiryForm";
export const metadata: Metadata = {
  title: "Contact India Uncharted | Plan Your India Trip",
  description: "Contact India Uncharted in Jodhpur to discuss private India tours, group departures, local experiences and wellness retreat enquiries.",
  alternates: { canonical: "https://indiauncharted.com/contact" },
  openGraph: { title: "Contact India Uncharted", description: "Tell us what kind of India journey you have in mind.", url: "https://indiauncharted.com/contact", type: "website" }
};

export default function ContactPage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">LET’S PLAN YOUR INDIA JOURNEY</div>
      <h1>Tell us where you would like to begin.</h1>
      <p>Share your travel dates, destinations, number of travellers and the experiences that interest you. Our team can review your enquiry and discuss the next steps.</p>
    </header>
        <div className="editorial-photo-band" role="img" aria-label="India travel photography" style={{backgroundImage:"linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1800&q=85')"}} />
<section style={{maxWidth:1000,margin:"0 auto",padding:"55px 24px 90px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:20}}>
      <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:24}}><Mail/><h2>Email</h2><p>For itinerary and partnership enquiries.</p><a href="mailto:indiaunchartedtravel@gmail.com">indiaunchartedtravel@gmail.com</a></article>
      <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:24}}><Phone/><h2>Call</h2><p>Speak with the India Uncharted team.</p><a href="tel:+918005967178">+91 8005967178</a></article>
      <article style={{border:"1px solid #e3e8e3",borderRadius:10,padding:24}}><MapPin/><h2>Office</h2><p>Killi Khana, Jodhpur, Rajasthan, India.</p><p>Contact us before visiting so we can confirm availability.</p></article>
    </section>
    <section style={{maxWidth:900,margin:"0 auto 28px",padding:"0 24px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:16}}>
      <a href="https://wa.me/918005967178?text=Hello%20India%20Uncharted%2C%20I%20would%20like%20to%20plan%20a%20trip%20in%20India." target="_blank" rel="noopener noreferrer" style={{border:"1px solid #d8e4dc",borderRadius:10,padding:24,textDecoration:"none",color:"inherit"}}>
        <h2 style={{marginTop:0}}>WhatsApp</h2><p>Message us with your travel dates, destinations and group size.</p><b>Start a WhatsApp conversation →</b>
      </a>
      <article style={{border:"1px solid #d8e4dc",borderRadius:10,padding:24}}><h2 style={{marginTop:0}}>What to share</h2><p>Tell us your arrival and departure dates, number of travellers, destinations, interests and approximate budget. We will review the request before preparing a proposal.</p></article>
    </section>
    <section style={{maxWidth:900,margin:"0 auto 80px",padding:"0 24px"}}><div className="eyebrow dark">TRAVEL ENQUIRY</div><h2 style={{fontSize:"clamp(28px,4vw,42px)",margin:"12px 0"}}>Tell us about the journey you have in mind.</h2><p style={{maxWidth:650,lineHeight:1.7,marginBottom:24}}>Share your dates, destination and group details. We will review your request and contact you with the next steps.</p><ContactEnquiryForm /></section>
  </main></SiteChrome>;
}
