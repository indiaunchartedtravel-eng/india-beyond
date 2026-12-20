import type { Metadata } from "next";
import Link from "next/link";
import SiteChrome from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Alpa Viram Retreat Goa | Yoga, Ayurveda & Wellness Holidays",
  description: "Discover Alpa Viram Retreat in Goa and enquire about boutique yoga, Ayurveda and wellness holiday options. Share your dates and preferred programme so current room availability and retreat services can be confirmed.",
  alternates: { canonical: "https://indiauncharted.com/alpa-viram-retreat-goa" },
  openGraph: { title: "Alpa Viram Retreat Goa | India Uncharted", description: "Discover Alpa Viram Retreat in Goa and enquire about boutique yoga, Ayurveda and wellness holiday options. Share your dates and preferred programme so current room availability and retreat services can be confirmed.", url: "https://indiauncharted.com/alpa-viram-retreat-goa", type: "website" }
};

export default function RetreatPropertyPage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/goa-wellness-retreats">Goa wellness retreats</Link><span>/</span><span>Alpa Viram Retreat</span></nav>
    <header className="editorial-hero"><div className="eyebrow">GOA WELLNESS HOLIDAYS · MANDREM</div><h1>Alpa Viram Retreat – Yoga, Ayurveda & Wellness Retreat in Goa</h1><p>Discover Alpa Viram Retreat in Goa and enquire about boutique yoga, Ayurveda and wellness holiday options. Share your dates and preferred programme so current room availability and retreat services can be confirmed.</p><div className="editorial-hero-meta"><span>Mandrem, North Goa</span><span>Enquiry-led stays</span></div><Link className="search-btn editorial-cta" href="/contact?destination=Goa&centre=Alpa%20Viram%20Retreat">Enquire about this retreat</Link></header>
    <div className="editorial-photo-band" role="img" aria-label="Wellness retreat setting in Goa" style={{backgroundImage:"linear-gradient(90deg,rgba(18,35,29,.12),rgba(18,35,29,.02)),url('https://commons.wikimedia.org/wiki/Special:FilePath/Ayurveda%20kerala%20healthcare.jpg?width=1800')"}} />
    <section className="destination-directory-intro"><div><span className="eyebrow dark">RETREAT INFORMATION</span><h2>Explore the retreat and its programmes</h2></div><p>Alpa Viram Retreat has 16 rooms across Deluxe Room and Family Room categories, a swimming pool, three yoga shalas, daily yoga and Ayurveda treatments. Breakfast, lunch and dinner are available. Confirm the exact package inclusions, class charges, treatment plan and room availability for your dates before booking.</p></section>
    <section className="tours-directory-cta"><div><span className="eyebrow">PROGRAMMES & AVAILABILITY</span><h2>Ask about yoga and Ayurveda packages</h2><p>Tell us your dates, group size and preferred programme. The retreat will confirm current room availability, yoga arrangements, meals, therapies and final inclusions before a booking is accepted.</p></div><Link className="search-btn" href="/goa-wellness-retreats">Browse Goa wellness packages</Link></section>
    <p className="tours-directory-note">Property information and package inclusions are confirmed against your requested dates. Treatment suitability and any Panchakarma plan must be assessed by the retreat's qualified Ayurveda practitioner.</p>
  </main></SiteChrome>;
}
