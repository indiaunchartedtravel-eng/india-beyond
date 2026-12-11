import type { Metadata } from "next";
import Link from "next/link";
import SiteChrome from "../components/SiteChrome";
import ContactEnquiryForm from "../contact/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "India DMC & B2B Travel Partnerships | India Uncharted",
  description: "Discuss India ground handling, tailor-made itineraries, regional transport and local experiences with India Uncharted. Enquire about a travel trade partnership.",
  alternates: { canonical: "https://indiauncharted.com/travel-agents-b2b" },
  openGraph: { title: "India DMC & B2B Travel Partnerships | India Uncharted", description: "Explore ground handling and travel trade partnership opportunities across India.", url: "https://indiauncharted.com/travel-agents-b2b", type: "website" }
};

export default function TravelTradePage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Travel trade partnerships</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · TRAVEL TRADE</div>
      <h1>Plan India journeys with a local ground partner.</h1>
      <p>India Uncharted welcomes enquiries from overseas travel agents, tour operators, retreat organisers and travel professionals looking for India itinerary support, regional transport and locally coordinated experiences. Share the destinations and service scope you need; we will review the request and discuss whether we can support it.</p>
      <div className="editorial-hero-meta"><span>Pan-India requests reviewed</span><span>Custom itineraries</span><span>Partner-led operations</span></div>
      <Link className="search-btn editorial-cta" href="#partner-enquiry">Discuss a trade partnership</Link>
    </header>
    <section className="destination-directory-intro"><div><span className="eyebrow dark">PARTNERSHIP SCOPE</span><h2>What we can discuss</h2></div><p>Ground arrangements and itinerary coordination, private transport requests, destination experiences, selected wellness retreat packages in Goa, and tailor-made multi-region journeys. Every request is assessed by destination, dates, group size, supplier coverage and operational capacity.</p></section>
    <section className="tours-directory-grid">
      <article className="tour-directory-card"><div className="tour-directory-card-body"><h2>India ground arrangements</h2><p>Discuss multi-city itineraries, local coordination, transport and experiences for FIT and private groups.</p></div></article>
      <article className="tour-directory-card"><div className="tour-directory-card-body"><h2>Custom tours and group travel</h2><p>Share route ideas, traveller profiles, travel dates and service expectations for a tailored proposal.</p></div></article>
      <article className="tour-directory-card"><div className="tour-directory-card-body"><h2>Goa wellness packages</h2><p>Enquire about complete wellness holiday packages at Nalanda Retreat and Alpa Viram Retreat, subject to property confirmation.</p><Link className="tour-directory-link" href="/goa-wellness-retreats">Explore Goa wellness holidays</Link></div></article>
      <article className="tour-directory-card"><div className="tour-directory-card-body"><h2>Transport and local experiences</h2><p>Request route-specific transport, sightseeing and local experience arrangements where partner coverage is confirmed.</p><Link className="tour-directory-link" href="/taxi-services">Explore transport services</Link></div></article>
    </section>
    <section className="destination-directory-intro"><div><span className="eyebrow dark">HOW WE WORK</span><h2>Clear scope before commercial commitment</h2></div><p>For each opportunity, we discuss the requested services, operating responsibilities, supplier confirmation, net or commissionable rates where applicable, payment schedule, cancellation terms and guest support. No rate, allotment, service level or destination coverage is assumed until agreed in writing.</p></section>
    <section id="partner-enquiry" style={{maxWidth:1000,margin:"0 auto",padding:"36px 24px 80px"}}>
      <div className="eyebrow dark">PARTNER ENQUIRY</div><h2 style={{fontSize:"clamp(28px,4vw,42px)",margin:"12px 0"}}>Tell us about your travel business and requirements.</h2>
      <p style={{maxWidth:700,lineHeight:1.7,marginBottom:24}}>Please include your company name, website, source markets, destinations, expected travel dates, group sizes and the services you need. We will review your enquiry and respond with the appropriate next step.</p>
      <ContactEnquiryForm defaultService="Travel Agent / B2B Partnership" />
    </section>
  </main></SiteChrome>;
}
