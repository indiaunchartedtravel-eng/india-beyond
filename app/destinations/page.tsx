import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { destinations, destinationBusinessInsights } from "../../lib/travel-data";

import SiteChrome from "../components/SiteChrome";
import { uniqueTravelPhoto } from "../../lib/visual-assets";
export const metadata: Metadata = {
  title: "India Destinations & Travel Guides",
  description: "Explore India destination guides from Delhi, Agra and Rajasthan to Hampi, Varanasi, Kerala, Himachal Pradesh, Sikkim and more. Find highlights, seasons and trip ideas.",
  alternates: { canonical: "https://indiauncharted.com/destinations" },
  openGraph: { title: "Explore India Destinations | India Uncharted", description: "Browse destination guides and plan a thoughtful India holiday.", url: "https://indiauncharted.com/destinations", type: "website" }
};

const destinationPhotos: Record<string,string> = {
  rajasthan:"https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
  kerala:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85",
  goa:"https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
  kashmir:"https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85",
  himachal:"https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
  ladakh:"https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
  default:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85"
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
      {destinations.map((d,index)=><article key={d.slug} style={{border:"1px solid #e3e8e3",borderRadius:12,padding:24,background:"#fff"}}>
        <img src={uniqueTravelPhoto(index+16)} alt={`${d.name} destination in India`} loading="lazy" style={{width:"100%",height:190,objectFit:"cover",borderRadius:8,marginBottom:18}}/>
        <div className="eyebrow dark">{d.region}</div>{destinationBusinessInsights[d.slug]&&<div style={{fontSize:11,fontWeight:700,letterSpacing:".08em",textTransform:"uppercase",color:"#54715f",marginTop:8}}>BUSINESS PRIORITY · {destinationBusinessInsights[d.slug].priority}</div>}<h2 style={{fontSize:25,margin:"12px 0"}}>{d.name}</h2>
        <p style={{fontSize:14,lineHeight:1.8,color:"#64736b"}}>{d.intro}</p>{destinationBusinessInsights[d.slug]&&<p style={{fontSize:13,lineHeight:1.7,color:"#52665a"}}>{destinationBusinessInsights[d.slug].opportunity.split(". ")[0]}.</p>}
        <p style={{fontSize:12,color:"#64736b",margin:"16px 0"}}><MapPin size={14} style={{display:"inline",verticalAlign:"middle"}}/> Suggested time: {d.suggestedDays}</p>
        <Link className="deals-view-all" href={"/destinations/"+d.slug}>Explore {d.name} <ArrowRight size={15}/></Link>
      </article>)}
    </section>
  </main></SiteChrome>;
}
