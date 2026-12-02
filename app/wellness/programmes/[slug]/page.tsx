import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Leaf, ShieldCheck } from "lucide-react";
import { wellnessPackages } from "@/lib/wellness-data";
import WellnessEnquiryForm from "./WellnessEnquiryForm";

type ProgrammePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return wellnessPackages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ProgrammePageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = wellnessPackages.find((p) => p.slug === slug);
  if (!item) return { title: "Wellness Programme" };
  return {
    title: `${item.name} in Goa | India Beyond Wellness`,
    description: `${item.name} — ${item.duration}. Explore this Goa wellness stay, programme details and request a personalised quotation from India Beyond.`,
    alternates: { canonical: `/wellness/programmes/${item.slug}` },
    openGraph: { title: `${item.name} in Goa | India Beyond Wellness`, description: item.summary, type: "website" },
  };
}

export default async function WellnessProgrammePage({ params }: ProgrammePageProps) {
  const { slug } = await params;
  const item = wellnessPackages.find((p) => p.slug === slug);
  if (!item) notFound();

  return (
    <main className="wellness-detail">
      <header className="wellness-header">
        <Link href="/wellness" className="wellness-brand">INDIA BEYOND <span>WELLNESS</span></Link>
        <nav>
          <Link href="/wellness#programmes">Programmes</Link>
          <Link href="/wellness#experiences">Experiences</Link>
          <Link href="/wellness#faqs">FAQs</Link>
        </nav>
        <Link className="wellness-header-cta" href="/wellness/host-a-retreat">Host a retreat <ArrowRight size={15} /></Link>
      </header>
      <section className="wellness-detail-hero">
        <div>
          <Link href="/wellness#programmes" className="wellness-detail-back"><ArrowLeft size={15} /> All wellness programmes</Link>
          <span className="wellness-overline">{item.category.toUpperCase()} · GOA, INDIA</span>
          <h1>{item.name}</h1>
          <p>{item.summary}</p>
          <div className="wellness-detail-duration"><CalendarDays size={17} />{item.duration}</div>
          <a className="wellness-primary" href="#programme-enquiry">Enquire for dates & price <ArrowRight size={16} /></a>
        </div>
      </section>
      <section className="wellness-detail-content">
        <article>
          <span className="wellness-overline">ABOUT THIS STAY</span>
          <h2>A considered stay, planned around you.</h2>
          <p>{item.summary}</p>
          <h3>Who this programme may suit</h3><p>{item.idealFor}</p>
          <h3>Programme highlights</h3><ul>{item.highlights.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>What is included</h3><ul>{item.includes.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>Not included unless stated in your quote</h3><ul>{item.notIncluded.map(x => <li key={x}>{x}</li>)}</ul>
          <div className="wellness-detail-note"><ShieldCheck /><div><b>Before you book</b><p>{item.enquiryNote} Final availability, accommodation, programme, inclusions, price and booking terms are provided in writing before payment.</p></div></div>
        </article>
        <aside>
          <div className="wellness-detail-aside">
            <span className="wellness-overline">YOUR STAY</span>
            <h3>{item.name}</h3>
            <p><CalendarDays size={15} /> {item.duration}</p>
            <p><Leaf size={15} /> {item.category}</p>
            <p><b>Price:</b> On request</p>
            <div id="programme-enquiry"><h4 style={{ fontSize: 14, margin: "14px 0" }}>Request dates & price</h4><WellnessEnquiryForm programme={item.name} /></div>
          </div>
          <div className="wellness-detail-aside secondary"><b>Planning a group retreat?</b><p>Bring your own students or community to Goa.</p><Link href="/wellness/host-a-retreat">Host a retreat <ArrowRight size={14} /></Link></div>
        </aside>
      </section>
    </main>
  );
}
