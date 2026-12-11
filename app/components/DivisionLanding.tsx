import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, CheckCircle2, Compass, MapPin, ShieldCheck } from "lucide-react";
import SiteChrome from "./SiteChrome";

type DivisionCard = { title: string; description: string; href: string; label?: string };
type DivisionLandingProps = {
  eyebrow: string; title: string; intro: string; note: string;
  highlights: string[]; cards: DivisionCard[]; ctaLabel: string; ctaHref: string;
  steps: { title: string; body: string }[];
};

const shell: CSSProperties = { maxWidth: 1180, margin: "0 auto", padding: "0 24px" };
const card: CSSProperties = { border: "1px solid #e3e8e3", borderRadius: 12, padding: 24, background: "#fff" };
const photoFor = (text: string) => {
  const value = text.toLowerCase();
  if (/taxi|transport|transfer|outstation|one-way|sightseeing/.test(value)) return "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85";
  if (/bike|motorcycle|cycling/.test(value)) return "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=2000&q=85";
  if (/wellness|yoga|ayurveda|retreat/.test(value)) return "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=2000&q=85";
  if (/experience|culture|food|heritage|walk/.test(value)) return "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2000&q=85";
  return "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=2000&q=85";
};

export default function DivisionLanding(props: DivisionLandingProps) {
  const heroImage = photoFor(props.eyebrow + " " + props.title);
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>{props.eyebrow}</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">{props.eyebrow} · INDIA UNCHARTED</div>
      <h1>{props.title}</h1>
      <p>{props.intro}</p>
      <div className="editorial-hero-meta"><span><MapPin size={14} style={{display:"inline",verticalAlign:"middle"}}/> India Uncharted · Travel operator</span><span><Compass size={14} style={{display:"inline",verticalAlign:"middle"}}/> Tailored planning</span><span><ShieldCheck size={14} style={{display:"inline",verticalAlign:"middle"}}/> Enquiry first</span></div>
      <Link className="search-btn editorial-cta" href={props.ctaHref}>{props.ctaLabel} <ArrowRight size={16}/></Link>
    </header>
    <div className="editorial-photo-band" role="img" aria-label={props.eyebrow + " in India"} style={{backgroundImage:`linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('${heroImage}')`}} />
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
        {props.cards.map((item,i)=><article key={item.title} style={{...card,padding:0,overflow:"hidden"}}>
          <div role="img" aria-label={item.title} style={{height:145,backgroundImage:`linear-gradient(0deg,rgba(17,37,30,.08),rgba(17,37,30,.02)),url('${photoFor(item.title+" "+item.label)}')`,backgroundSize:"cover",backgroundPosition:"center"}}/>
          <div style={{padding:24}}><div className="eyebrow dark">{item.label || "INDIA UNCHARTED"}</div><h3 style={{fontSize:22,margin:"12px 0"}}>{item.title}</h3>
          <p style={{fontSize:14,lineHeight:1.75,color:"#64736b"}}>{item.description}</p>
          <Link className="deals-view-all" href={item.href}>Explore <ArrowRight size={15}/></Link></div>
        </article>)}
      </div>
    </section>
    <section style={{...shell,paddingTop:18,paddingBottom:56}}>
      <div className="eyebrow dark">HOW IT WORKS</div><h2 style={{fontSize:"clamp(27px,4vw,40px)",margin:"12px 0 24px"}}>From enquiry to confirmed arrangements</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:18}}>
        {props.steps.map((step,i)=><article key={step.title} style={card}><div className="eyebrow dark">0{i+1}</div><h3 style={{fontSize:19,margin:"10px 0"}}>{step.title}</h3><p style={{fontSize:14,lineHeight:1.75,color:"#64736b"}}>{step.body}</p></article>)}
      </div>
    </section>
    <section style={{...shell,paddingTop:12,paddingBottom:54}}>
      <div className="eyebrow dark">COMMON QUESTIONS</div>
      <h2 style={{fontSize:"clamp(27px,4vw,40px)",margin:"12px 0 24px"}}>Before you send an enquiry</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:18}}>
        <article style={card}><h3 style={{fontSize:18,marginTop:0}}>Are dates and services guaranteed?</h3><p style={{fontSize:14,lineHeight:1.75,color:"#64736b"}}>No. An enquiry helps us check the request. Dates, operating partners, services and availability are confirmed in writing before a booking is accepted.</p></article>
        <article style={card}><h3 style={{fontSize:18,marginTop:0}}>How is the price calculated?</h3><p style={{fontSize:14,lineHeight:1.75,color:"#64736b"}}>The quote depends on your dates, group size, requested service, inclusions and provider costs. We share the total and what it covers before you decide.</p></article>
        <article style={card}><h3 style={{fontSize:18,marginTop:0}}>What should I include in my enquiry?</h3><p style={{fontSize:14,lineHeight:1.75,color:"#64736b"}}>Share your preferred dates, destination, number of people, budget range and any important requirements. More detail helps us check suitable options.</p></article>
        <article style={card}><h3 style={{fontSize:18,marginTop:0}}>When is my booking confirmed?</h3><p style={{fontSize:14,lineHeight:1.75,color:"#64736b"}}>Only after the service details, provider, availability, price, payment schedule and cancellation terms have been agreed and confirmation has been issued.</p></article>
      </div>
    </section>
    <section className="editorial-final-cta" style={{maxWidth:930,margin:"0 auto 76px",padding:"42px 24px",textAlign:"center"}}>
      <h2>Tell us what you have in mind.</h2><p>Share your dates, destination, group size and requirements. India Uncharted reviews and coordinates your request, confirms the operating arrangements and shares the details before payment.</p>
      <Link className="search-btn" href={props.ctaHref}>{props.ctaLabel} <ArrowRight size={16}/></Link>
      <p style={{fontSize:12,color:"#758078",marginTop:18}}>An enquiry is not a confirmed booking. India Uncharted is your booking contact. Where a specialist local provider delivers a service, the provider and service details are disclosed and confirmed in writing.</p>
    </section>
  </main></SiteChrome>;
}
