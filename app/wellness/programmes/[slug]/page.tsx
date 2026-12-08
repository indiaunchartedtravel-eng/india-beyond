import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Leaf, ShieldCheck } from "lucide-react";
import { wellnessPackages } from "@/lib/wellness-data";
import WellnessEnquiryForm from "./WellnessEnquiryForm";

const programmeImages: Record<string, string> = {
  yoga: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1800&q=88",
  ayurveda: "https://images.unsplash.com/photo-1540555700478-4be289fbeeef?auto=format&fit=crop&w=1800&q=88",
};
export function generateStaticParams() { return wellnessPackages.map((item) => ({ slug: item.slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = wellnessPackages.find((p) => p.slug === params.slug);
  if (!item) return { title: "Wellness Programme" };
  const title = `${item.name} in Goa | India Beyond Wellness`;
  const description = `${item.name} — ${item.duration}. Review programme details, suitability notes and inclusions, then enquire for current dates and a personalised quotation.`;
  return {
    title, description,
    alternates: { canonical: `/wellness/programmes/${item.slug}` },
    openGraph: { title, description: item.summary, type: "website", url: `/wellness/programmes/${item.slug}`, siteName: "India Beyond" },
    twitter: { card: "summary_large_image", title, description }
  };
}
export default function WellnessProgrammePage({ params }: { params: { slug: string } }) {
  const item = wellnessPackages.find((p) => p.slug === params.slug);
  if (!item) notFound();
  const subject = encodeURIComponent(`Enquiry: ${item.name} in Goa`);
  const body = encodeURIComponent(`Hello India Beyond,\n\nI am interested in the ${item.name} ( ${item.duration} ).\n\nPlease share available dates, room options, inclusions and the total price.\n\nName:\nPreferred dates:\nNumber of guests:\nRoom preference:\nQuestions:\n`);
  return <main className="wellness-detail">
    
    <section className="wellness-detail-hero" style={{backgroundImage: "linear-gradient(90deg,rgba(15,39,33,.9),rgba(15,39,33,.4)),url(" + (item.category.toLowerCase().includes("yoga") ? programmeImages.yoga : programmeImages.ayurveda) + ")", backgroundPosition:"center", backgroundSize:"cover"}}><div><Link href="/wellness#programmes" className="wellness-detail-back"><ArrowLeft size={15}/> All wellness programmes</Link><span className="wellness-overline">{item.category.toUpperCase()} · GOA, INDIA</span><h1>{item.name}</h1><p>{item.summary}</p><div className="wellness-detail-duration"><CalendarDays size={17}/>{item.duration}</div><a className="wellness-primary" href="#programme-enquiry">Enquire for dates & price <ArrowRight size={16}/></a></div></section>
    <section className="wellness-detail-content"><article><span className="wellness-overline">ABOUT THIS STAY</span><h2>A considered stay, planned around you.</h2><p>{item.summary}</p><h3>Who this programme may suit</h3><p>{item.idealFor}</p><h3>Programme highlights</h3><ul>{item.highlights.map(x=><li key={x}>{x}</li>)}</ul><h3>What is included</h3><ul>{item.includes.map(x=><li key={x}>{x}</li>)}</ul><h3>Not included unless stated in your quote</h3><ul>{item.notIncluded.map(x=><li key={x}>{x}</li>)}</ul><div className="wellness-detail-note"><ShieldCheck/><div><b>Before you book</b><p>{item.enquiryNote} Final availability, accommodation, programme, inclusions, price and booking terms are provided in writing before payment.</p></div></div></article>
      <aside><div className="wellness-detail-aside"><span className="wellness-overline">YOUR STAY</span><h3>{item.name}</h3><p><CalendarDays size={15}/> {item.duration}</p><p><Leaf size={15}/> {item.category}</p><p><b>Price:</b> On request</p><div id="programme-enquiry"><h4 style={{fontSize:14,margin:"14px 0"}}>Request dates & price</h4><WellnessEnquiryForm programme={item.name}/></div></div><div className="wellness-detail-aside secondary"><b>Planning a group retreat?</b><p>Bring your own students or community to Goa.</p><Link href="/wellness/host-a-retreat">Host a retreat <ArrowRight size={14}/></Link></div></aside>
    </section>
    
  </main>;
}
