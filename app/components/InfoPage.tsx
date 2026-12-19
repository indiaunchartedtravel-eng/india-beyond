import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SiteChrome from "./SiteChrome";
import { travelPhotoForRegion, uniqueTravelPhoto } from "../../lib/visual-assets";

type InfoPageProps = { eyebrow: string; title: string; intro: string; sections: { title: string; body: string }[] };
const infoPhotoFor = (eyebrow: string, title: string) => {
 const value = (eyebrow + " " + title).toLowerCase();
 if (/rajasthan|jaipur|jodhpur|jaisalmer|udaipur/.test(value)) return travelPhotoForRegion(value);
 if (/goa|wellness|retreat|yoga|ayurveda/.test(value)) return travelPhotoForRegion("goa");
 if (/taxi|transport|transfer|driver/.test(value)) return uniqueTravelPhoto(31);
 if (/privacy|booking|cancellation|terms|policy/.test(value)) return uniqueTravelPhoto(39);
 return uniqueTravelPhoto(25);
};

export default function InfoPage({eyebrow,title,intro,sections}:InfoPageProps){
 return <SiteChrome><main className="editorial-page info-page">
  <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>{title}</span></nav>
  <header className="editorial-hero"><div className="eyebrow">{eyebrow} · INDIA UNCHARTED</div><h1>{title}</h1><p>{intro}</p><div className="editorial-hero-meta"><span><CheckCircle2 size={14}/> Clear information before you decide</span><span>India Uncharted customer support</span></div></header>
  <div className="editorial-photo-band editorial-photo-band-short" role="img" aria-label="India travel landscape" style={{backgroundImage:`linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('${infoPhotoFor(eyebrow,title)}')`}} />
  <div className="info-page-layout">
   <aside className="info-page-aside"><span className="eyebrow dark">HERE TO HELP</span><h2>Good decisions start with clear details.</h2><p>Read the information below and contact our team if anything about your proposed trip or booking is unclear.</p><Link href="/contact">Contact India Uncharted <ArrowRight size={15}/></Link></aside>
   <article className="info-page-sections">
    {sections.map((s,i)=><section className="info-page-section" key={s.title}><span className="info-page-number">{String(i+1).padStart(2,"0")}</span><div><h2>{s.title}</h2><p>{s.body}</p></div></section>)}
    <div className="info-page-final"><span className="eyebrow">NEED A PERSON TO HELP?</span><h2>Talk through the details with us.</h2><p>We can clarify your enquiry, quotation or the conditions that apply to a proposed service.</p><Link className="search-btn" href="/contact">Contact our team <ArrowRight size={16}/></Link></div>
   </article>
  </div>
 </main></SiteChrome>;
}
