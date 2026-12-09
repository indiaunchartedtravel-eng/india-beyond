import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteChrome from "./SiteChrome";
type InfoPageProps = { eyebrow: string; title: string; intro: string; sections: { title: string; body: string }[] };
export default function InfoPage({eyebrow,title,intro,sections}:InfoPageProps){
 return <SiteChrome><main className="editorial-page"><nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>{title}</span></nav>
 <header className="editorial-hero"><div className="eyebrow">{eyebrow} · INDIA UNCHARTED</div><h1>{title}</h1><p>{intro}</p></header>
 <article style={{maxWidth:920,margin:"0 auto",padding:"52px 24px 90px"}}>
 {sections.map((s,i)=><section key={s.title} style={{padding:"0 0 26px",marginBottom:26,borderBottom:"1px solid #e6e9e3"}}><div className="eyebrow dark">SECTION 0{i+1}</div><h2 style={{fontSize:25,margin:"10px 0"}}>{s.title}</h2><p style={{fontSize:15,lineHeight:1.9,color:"#5f6d66",whiteSpace:"pre-line"}}>{s.body}</p></section>)}
 <div className="editorial-final-cta"><h2>Need clarification?</h2><p>Contact India Uncharted before submitting personal information or making a booking decision.</p><Link className="search-btn" href="/contact">Contact our team <ArrowRight size={16}/></Link></div>
 </article></main></SiteChrome>;
}
