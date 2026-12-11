import type { Metadata } from "next";
import Link from "next/link";
import SiteChrome from "../components/SiteChrome";
import { goaWellnessPackages } from "../../lib/goa-wellness-data";

export const metadata: Metadata = {
  title: "Wellness Retreats in Goa | Yoga & Ayurveda Holidays",
  description: "Explore yoga, Ayurveda and wellness holidays in Goa at Nalanda Retreat and Alpa Viram Retreat. Compare retreat options and enquire about dates and availability.",
  alternates: { canonical: "https://indiauncharted.com/goa-wellness-retreats" },
  openGraph: { title: "Wellness Retreats in Goa | India Uncharted", description: "Explore yoga, Ayurveda and wellness holidays at Nalanda Retreat and Alpa Viram Retreat.", url: "https://indiauncharted.com/goa-wellness-retreats", type: "website" }
};

export default function GoaWellnessPage() {
  return <SiteChrome><main className="editorial-page">
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Goa wellness retreats</span></nav>
    <header className="editorial-hero">
      <div className="eyebrow">INDIA UNCHARTED · GOA WELLNESS HOLIDAYS</div>
      <h1>Wellness Retreats in Goa – Yoga, Ayurveda & Rejuvenation Holidays</h1>
      <p>Explore wellness holidays in Goa with a choice of yoga, Ayurveda and retreat experiences at Nalanda Retreat and Alpa Viram Retreat. Tell us your preferred dates, programme and length of stay, and our team will check the available options with the property.</p>
      <div className="editorial-hero-meta"><span>Two retreat properties</span><span>Enquiry-led packages</span><span>North Goa</span></div>
      <Link className="search-btn editorial-cta" href="/contact?destination=Goa&interests=Goa%20wellness%20holiday">Enquire about a Goa wellness holiday</Link>
    </header>
    <section className="destination-directory-intro"><div><span className="eyebrow dark">CHOOSE YOUR RETREAT</span><h2>Two Goa retreats, one point of contact</h2></div><p>India Uncharted helps you compare retreat options and submit one enquiry. Each property has its own facilities and programme arrangements; availability and inclusions are confirmed individually before payment.</p></section>
    <section className="tours-directory-grid">
      <article className="tour-directory-card"><div className="tour-directory-card-body"><span className="eyebrow dark">MANDREM · GOA</span><h2>Nalanda Retreat</h2><p>Explore retreat stays with yoga and Ayurveda experiences. Ask about room options, group arrangements, meals and the programmes available for your dates.</p><Link className="tour-directory-link" href="/nalanda-retreat-goa">Explore Nalanda Retreat</Link></div></article>
      <article className="tour-directory-card"><div className="tour-directory-card-body"><span className="eyebrow dark">MANDREM · GOA</span><h2>Alpa Viram Retreat</h2><p>A boutique retreat setting for guests considering a yoga, Ayurveda or rejuvenation holiday. Ask us to confirm the current programme and room availability.</p><Link className="tour-directory-link" href="/alpa-viram-retreat-goa">Explore Alpa Viram Retreat</Link></div></article>
    </section>
    <section className="destination-directory-intro"><div><span className="eyebrow dark">EXPLORE PROGRAMMES</span><h2>Goa wellness packages</h2></div><p>Browse the initial programme options. These are enquiry-led products, not instant-booking offers. Treatment schedules, yoga arrangements, meals, room category and final prices are confirmed in the quotation.</p></section>
    <section className="tours-directory-grid">{goaWellnessPackages.map((item)=><article className="tour-directory-card" key={item.slug}><div className="tour-directory-card-body"><div className="tour-directory-meta"><span>{item.duration}</span><span>Price on request</span></div><h2>{item.name}</h2><p>{item.summary}</p><Link className="tour-directory-link" href={"/goa-wellness-retreats/"+item.slug}>View programme details</Link></div></article>)}</section>
    <section className="tours-directory-cta"><div><span className="eyebrow">PLAN YOUR STAY</span><h2>Not sure which retreat is right for you?</h2><p>Share your dates, preferred programme, number of guests and approximate length of stay. We will check the options with the retreats before sending a quotation.</p></div><Link className="search-btn" href="/contact?destination=Goa&interests=Goa%20wellness%20holiday">Send a wellness enquiry</Link></section>
    <p className="tours-directory-note">Programme descriptions are indicative. Ayurveda treatments and Panchakarma require assessment by a qualified practitioner. No treatment outcome is guaranteed. Final services, prices, availability, payment terms and cancellation terms are confirmed in writing.</p>
  </main></SiteChrome>;
}
