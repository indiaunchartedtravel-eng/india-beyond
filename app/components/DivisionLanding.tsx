import Link from "next/link";\nimport type { CSSProperties } from "react";
import { ArrowRight, CheckCircle2, Compass, MapPin, ShieldCheck } from "lucide-react";

type DivisionCard = { title: string; description: string; href: string; label?: string };
type DivisionLandingProps = {
  eyebrow: string; title: string; intro: string; note: string;
  highlights: string[]; cards: DivisionCard[]; ctaLabel: string; ctaHref: string;
  steps: { title: string; body: string }[];
};

const shell: CSSProperties = { maxWidth: 1180, margin: "0 auto", padding: "0 24px" };
const card: React.CSSProperties = { border: "1px solid #e3e8e3", borderRadius: 12, padding: 24, background: "#fff" };

export default function DivisionLanding(props: DivisionLandingProps) {
  return <main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>{props.eyebrow}</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">{props.eyebrow} · INDIA UNCHARTED</div>
      <h1>{props.title}</h1>
      <p>{props.intro}</p>
      <div className="editorial-hero-meta"><span><MapPin size={14} style={{display:"inline",verticalAlign:"middle"}}/> Across India, where services are confirmed</span><span><Compass size={14} style={{display:"inline",verticalAlign:"middle"}}/> Tailored planning</span><span><ShieldCheck size={14} style={{display:"inline",verticalAlign:"middle"}}/> Enquiry first</span></div>
      <Link className="search-btn editorial-cta" href={props.ctaHref}>{props.ctaLabel} <ArrowRight size={16}/></Link>
    </header>
    <section style={{...shell,paddingTop:56,paddingBottom:28}}>
      <div className="eyebrow dark">WHAT WE CAN HELP WITH</div>
      <h2 style={{fontSize:"clamp(27px,4vw,40px)",margin:"12px 0 14px"}}>A clearer way to plan</h2>
      <p style={{maxWidth:820,lineHeight:1.85,color:"#64736b"}}>{props.note}</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16,marginTop:28}}>
        {props.highlights.map((item)=><div key={item} style={{display:"flex",gap:12,alignItems:"flex-start",padding:"16px 18px",border:"1px solid #e3e8e3",borderRadius:10,background:"#fff"}}><CheckCircle2 size={18} style={{flex:"0 0 auto",color:"#315e52",marginTop:2}}/><span style={{fontSize:14,lineHeight:1.65}}>{item}</span></div>)}
      </div>
    </section>
    <section style={{...shell,paddingTop:38,paddingBottom:56}}>
      <div className="eyebrow dark">EXPLORE YOUR OPTIONS</div>
      <h2 style={{fontSize:"clamp(27px,4vw,40px)",margin:"12px 0 24px"}}>Choose the next step</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:18}}>
        {props.cards.map((item)=><article key={item.title} style={card}>
          <div className="eyebrow dark">{item.label || "INDIA UNCHARTED"}</div><h3 style={{fontSize:22,margin:"12px 0"}}>{item.title}</h3>
          <p style={{fontSize:14,lineHeight:1.75,color:"#64736b"}}>{item.description}</p>
          <Link className="deals-view-all" href={item.href}>Explore <ArrowRight size={15}/></Link>
        </article>)}
      </div>
    </section>
    <section style={{...shell,paddingTop:18,paddingBottom:56}}>
      <div className="eyebrow dark">HOW IT WORKS</div><h2 style={{fontSize:"clamp(27px,4vw,40px)",margin:"12px 0 24px"}}>From enquiry to confirmed arrangements</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:18}}>
        {props.steps.map((step,i)=><article key={step.title} style={card}><div className="eyebrow dark">0{i+1}</div><h3 style={{fontSize:19,margin:"10px 0"}}>{step.title}</h3><p style={{fontSize:14,lineHeight:1.75,color:"#64736b"}}>{step.body}</p></article>)}
      </div>
    </section>
    <section className="editorial-final-cta" style={{maxWidth:930,margin:"0 auto 76px",padding:"42px 24px",textAlign:"center"}}>
      <h2>Tell us what you have in mind.</h2><p>Share your dates, destination, group size and requirements. We will review the request and confirm what can be arranged before you make a payment.</p>
      <Link className="search-btn" href={props.ctaHref}>{props.ctaLabel} <ArrowRight size={16}/></Link>
      <p style={{fontSize:12,color:"#758078",marginTop:18}}>An enquiry is not a confirmed booking. Services, providers, prices and availability are confirmed in writing.</p>
    </section>
  </main>;
}
