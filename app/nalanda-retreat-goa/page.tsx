import type { Metadata } from "next";
import Link from "next/link";
import SiteChrome from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Nalanda Retreat Goa | Yoga, Ayurveda & Wellness Holidays",
  description: "Discover Nalanda Retreat in Goa and enquire about yoga, Ayurveda and wellness holiday options. Share your dates and preferred programme so the current room availability, facilities, meals and retreat services can be confirmed.",
  alternates: { canonical: "https://indiauncharted.com/nalanda-retreat-goa" },
  openGraph: { title: "Nalanda Retreat Goa | India Uncharted", description: "Discover Nalanda Retreat in Goa and enquire about yoga, Ayurveda and wellness holiday options. Share your dates and preferred programme so the current room availability, facilities, meals and retreat services can be confirmed.", url: "https://indiauncharted.com/nalanda-retreat-goa", type: "website" }
};

export default function RetreatPropertyPage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/goa-wellness-retreats">Goa wellness retreats</Link><span>/</span><span>Nalanda Retreat</span></nav>
    <header className="editorial-hero"><div className="eyebrow">GOA WELLNESS HOLIDAYS · MANDREM</div><h1>Nalanda Retreat – Yoga, Ayurveda & Wellness Retreat in Goa</h1><p>Discover Nalanda Retreat in Goa and enquire about yoga, Ayurveda and wellness holiday options. Share your dates and preferred programme so the current room availability, facilities, meals and retreat services can be confirmed.</p><div className="editorial-hero-meta"><span>Mandrem, North Goa</span><span>Enquiry-led stays</span></div><Link className="search-btn editorial-cta" href="/contact?destination=Goa&centre=Nalanda%20Retreat">Enquire about this retreat</Link></header>
    <div className="editorial-photo-band" role="img" aria-label="Goa coastal retreat setting" style={{backgroundImage:"linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1800&q=85')"}} />
    <section className="destination-directory-intro"><div><span className="eyebrow dark">RETREAT INFORMATION</span><h2>Explore the retreat and its programmes</h2></div><p>Ask about the current room categories, yoga schedule, Ayurveda services, meal plan, group arrangements and package options available at Nalanda Retreat. Nalanda is in Mandrem, North Goa. We confirm the room type, meal plan, yoga timetable, treatment availability and total package price for your requested dates before you decide.</p></section>
    <section className="tours-directory-cta"><div><span className="eyebrow">PROGRAMMES & AVAILABILITY</span><h2>Ask about yoga and Ayurveda packages</h2><p>Tell us your dates, group size and preferred programme. The retreat will confirm current room availability, yoga arrangements, meals, therapies and final inclusions before a booking is accepted.</p></div><Link className="search-btn" href="/goa-wellness-retreats">Browse Goa wellness packages</Link></section>
    <p className="tours-directory-note">Property information and package inclusions are confirmed against your requested dates. Treatment suitability and any Panchakarma plan must be assessed by the retreat's qualified Ayurveda practitioner.</p>
  </main></SiteChrome>;
}
