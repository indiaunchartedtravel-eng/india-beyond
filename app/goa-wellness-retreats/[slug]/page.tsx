import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteChrome from "../../components/SiteChrome";
import { goaWellnessPackages } from "../../../lib/goa-wellness-data";
import { uniqueTravelPhoto } from "../../../lib/visual-assets";

const wellnessPhotoFor = (slug: string) => {
  const photos: Record<string, string> = {
    "yoga-ayurveda-holiday-goa": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1800&q=85",
    "ayurveda-rejuvenation-goa": "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1800&q=85",
    "7-day-panchakarma-goa": "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1800&q=85",
    "14-day-panchakarma-goa": "https://images.unsplash.com/photo-1540555700478-4be289fbeeef?auto=format&fit=crop&w=1800&q=85",
    "beach-yoga-holiday-goa": "https://images.unsplash.com/photo-1599447292180-45fd84092ef4?auto=format&fit=crop&w=1800&q=85",
  };
  return photos[slug] ?? uniqueTravelPhoto(28);
};
export function generateStaticParams() {
  return goaWellnessPackages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = goaWellnessPackages.find((entry) => entry.slug === slug);
  if (!item) return { title: "Goa Wellness Package | India Uncharted" };
  return {
    title: item.seoTitle,
    description: item.metaDescription,
    keywords: [item.primaryKeyword, ...item.secondaryKeywords],
    alternates: { canonical: "https://indiauncharted.com/goa-wellness-retreats/" + item.slug },
    openGraph: { title: item.seoTitle, description: item.metaDescription, url: "https://indiauncharted.com/goa-wellness-retreats/" + item.slug, type: "website" }
  };
}

export default async function GoaWellnessPackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = goaWellnessPackages.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/goa-wellness-retreats">Goa wellness retreats</Link><span>/</span><span>{item.name}</span></nav>
    <header className="editorial-hero"><div className="eyebrow">GOA WELLNESS HOLIDAYS · {item.duration.toUpperCase()}</div><h1>{item.name} in Goa</h1><p>{item.summary}</p><div className="editorial-hero-meta"><span>{item.duration}</span><span>Price on request</span><span>Availability on enquiry</span></div><Link className="search-btn editorial-cta" href={"/contact?destination=Goa&package="+encodeURIComponent(item.name)}>Enquire about this package</Link></header>
    <div className="editorial-photo-band" role="img" aria-label="Yoga and wellness programme in Goa" style={{backgroundImage: `linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('${wellnessPhotoFor(item.slug)}')`}} />
    <section className="destination-directory-intro"><div><span className="eyebrow dark">ABOUT THIS PROGRAMME</span><h2>{item.name} in Goa</h2></div><p>{item.summary} {item.programmeNote}</p></section>
    <section className="destination-directory-intro"><div><span className="eyebrow dark">WHERE TO STAY</span><h2>Nalanda Retreat or Alpa Viram Retreat</h2></div><p>{item.propertyNote} The selected property, room category, meals, yoga schedule, treatment inclusions and price are confirmed in writing for your dates.</p></section>
    <section className="tours-directory-cta"><div><span className="eyebrow">PLAN YOUR WELLNESS HOLIDAY</span><h2>Request dates and availability</h2><p>Share your preferred dates, number of guests and any programme questions. For Ayurveda and Panchakarma, the retreat's qualified practitioner must confirm suitability and treatment details.</p></div><Link className="search-btn" href={"/contact?destination=Goa&package="+encodeURIComponent(item.name)}>Request a quotation</Link></section>
    <p className="tours-directory-note">This is an enquiry-led programme description, not a medical recommendation or instant-booking confirmation. Final programme, services, price, availability, payment and cancellation terms are confirmed in writing.</p>
  </main></SiteChrome>;
}
