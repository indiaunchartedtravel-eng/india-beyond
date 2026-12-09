import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { destinations, destinationBusinessInsights } from "../../lib/travel-data";

import SiteChrome from "../components/SiteChrome";
export const metadata: Metadata = {
  title: "India Destinations & Travel Guides",
  description: "Explore India destination guides from Delhi, Agra and Rajasthan to Hampi, Varanasi, Kerala, Himachal Pradesh, Sikkim and more. Find highlights, seasons and trip ideas.",
  alternates: { canonical: "https://indiauncharted.com/destinations" },
  openGraph: { title: "Explore India Destinations | India Uncharted", description: "Browse destination guides and plan a thoughtful India holiday.", url: "https://indiauncharted.com/destinations", type: "website" }
};

export default function DestinationsDirectoryPage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Destinations</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · DESTINATION GUIDES</div>
      <h1>Find the India that speaks to you.</h1>
      <p>From the Golden Triangle and Rajasthan to Hampi, Odisha, the Himalayas and Kerala, explore India’s major regions and cultural destinations. Plan your route, season and pace with India Uncharted.</p>
      <div className="editorial-hero-meta"><span>{destinations.length} destination guides</span><span>Across India</span><span>Private trips and group ideas</span></div>
    </header>
    <section style={{maxWidth:1180,margin:"0 auto",padding:"56px 22px 90px",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:20}}>
      {destinations.map(d=><article key={d.slug} style={{border:"1px solid #e3e8e3",borderRadius:12,padding:24,background:"#fff"}}>
        <div className="eyebrow dark">{d.region}</div>{destinationBusinessInsights[d.slug]&&<div style={{fontSize:11,fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:"#54715f",marginTop:8}}>BUSINESS PRIORITY · {destinationBusinessInsights[d.slug].priority}</div>}<h2 style={{fontSize:25,margin:"12px 0"}}>{d.name}</h2>
        <p style={{fontSize:14,lineHeight:1.8,color:"#64736b"}}>{d.intro}</p>{destinationBusinessInsights[d.slug]&&<p style={{fontSize:13,lineHeight:1.7,color:"#52665a"}}>{destinationBusinessInsights[d.slug].opportunity.split(". ")[0]}.</p>}
        <p style={{fontSize:12,color:"#64736b",margin:"16px 0"}}><MapPin size={14} style={{display:"inline",verticalAlign:"middle"}}/> Suggested time: {d.suggestedDays}</p>
        <Link className="deals-view-all" href={"/destinations/"+d.slug}>Explore {d.name} <ArrowRight size={15}/></Link>
      </article>)}
    </section>
  </main></SiteChrome>;
}
