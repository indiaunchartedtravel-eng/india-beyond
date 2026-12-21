import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3, MapPin, CheckCircle2, Info } from "lucide-react";
import SiteChrome from "../../components/SiteChrome";
import { experiences } from "../../../lib/experience-data";
import { cmsPlainText, getPublishedCmsPage, getPublishedCmsPages } from "../../../lib/public-cms";

const site = "https://indiauncharted.com";
export async function generateStaticParams(){ const cms = await getPublishedCmsPages("experience"); return [...experiences.map(item=>({slug:item.slug})), ...cms.filter(page=>!experiences.some(item=>item.slug===page.slug)).map(page=>({slug:page.slug}))]; }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params; const item=experiences.find(x=>x.slug===slug); const cmsPage=item?null:await getPublishedCmsPage("experience",slug); if(!item&&cmsPage)return {title:cmsPage.seo_title||cmsPage.title,description:cmsPage.seo_description||cmsPage.excerpt||undefined,alternates:{canonical:site+"/experiences/"+slug}}; if(!item)return {};
  const title=item.seoTitle ?? `${item.title} in ${item.destination} | India Uncharted`;
  const description=item.seoDescription ?? item.summary;
  return {title,description,keywords:item.keywords,alternates:{canonical:`${site}/experiences/${item.slug}`},openGraph:{title,description,url:`${site}/experiences/${item.slug}`,type:"article",images:[{url:item.image,alt:`${item.title} in ${item.destination}, Rajasthan`}]},twitter:{card:"summary_large_image",title,description,images:[item.image]}};
}
export default async function ExperienceDetailPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const item=experiences.find(x=>x.slug===slug); const cmsPage=item?null:await getPublishedCmsPage("experience",slug); if(!item&&cmsPage){const paragraphs=cmsPlainText(cmsPage.content).split(/\\n\\s*\\n/).filter(Boolean);return <SiteChrome><main className="experience-detail"><nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/experiences">Experiences</Link><span>/</span><span>{cmsPage.title}</span></nav><header className="experience-detail-hero"><div><span className="eyebrow">INDIA UNCHARTED · LOCAL EXPERIENCE</span><h1>{cmsPage.title}</h1><p>{cmsPage.excerpt}</p><Link className="search-btn" href={"/?interest="+encodeURIComponent(cmsPage.title)+"#enquiry"}>Enquire about this experience <ArrowRight size={16}/></Link></div></header><article className="experience-detail-main">{paragraphs.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</article></main></SiteChrome>;} if(!item)notFound();
  const enquiryHref=`/?destination=${encodeURIComponent(item.destination)}&package=${encodeURIComponent(item.title)}&interest=${encodeURIComponent("Individual experience enquiry: "+item.title)}#enquiry`;
  return <SiteChrome><main className="experience-detail">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/experiences">Experiences</Link><span>/</span><span>{item.title}</span></nav>
    <header className="experience-detail-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(14,35,30,.82),rgba(14,35,30,.18)),url('${item.image}')`}}><div><span className="eyebrow">{item.category.toUpperCase()} · INDIA UNCHARTED</span><h1>{item.title}</h1><p>{item.summary}</p><div className="experience-detail-meta"><span><MapPin size={15}/>{item.destination}, {item.region}</span><span><Clock3 size={15}/>{item.duration}</span></div><a className="search-btn" href={enquiryHref}>Enquire about this experience <ArrowRight size={16}/></a></div></header>
    <div className="experience-detail-layout"><article className="experience-detail-main">
      <section><span className="eyebrow dark">THE EXPERIENCE</span><h2>A local experience, planned around your visit.</h2><p>{item.summary} Tell us your preferred date, number of participants and any particular interests so we can check the right arrangement.</p></section>
      <section><span className="eyebrow dark">HIGHLIGHTS</span><h2>What you can look forward to</h2><ul className="experience-detail-list">{item.highlights.map(x=><li key={x}><CheckCircle2 size={17}/>{x}</li>)}</ul></section>
      <section><span className="eyebrow dark">INCLUSIONS</span><h2>What is included</h2><ul className="experience-detail-list">{item.includes.map(x=><li key={x}><CheckCircle2 size={17}/>{x}</li>)}</ul></section>
      <section className="experience-detail-good-to-know"><span className="eyebrow dark">GOOD TO KNOW</span><h2>Before you enquire</h2><ul>{item.notes.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><span className="eyebrow dark">MAKE IT PART OF YOUR TOUR</span><h2>Adding this experience to a bigger journey</h2><p>If you are planning a multi-day trip, tell us about this activity when you enquire. We can check whether it fits your route, travel dates and overall itinerary.</p><a className="experience-inline-link" href={`/?destination=${encodeURIComponent(item.region)}&package=${encodeURIComponent("Tour add-on: "+item.title)}&interest=${encodeURIComponent("Please include "+item.title+" in my tour enquiry.")}#enquiry`}>Add to my tour enquiry <ArrowRight size={16}/></a></section>
    </article><aside className="experience-detail-sidebar"><div><span className="eyebrow dark">REQUEST DETAILS</span><h3>{item.title}</h3><p><MapPin size={14}/>{item.destination}</p><p><Clock3 size={14}/>{item.duration}</p><strong>Price on request</strong><small>We confirm the supplier, availability, inclusions and final price for your date.</small><a className="search-btn" href={enquiryHref}>Request availability <ArrowRight size={15}/></a><div className="experience-sidebar-note"><Info size={16}/><span>An enquiry is not a confirmed booking. No payment is taken at this stage.</span></div></div></aside></div>
    <div className="experience-back-link"><Link href="/experiences"><ArrowLeft size={15}/> Back to all experiences</Link></div>
  </main></SiteChrome>;
}
