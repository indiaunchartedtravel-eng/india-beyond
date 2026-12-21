import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, MapPin, Users } from "lucide-react";

import SiteChrome from "../components/SiteChrome";
import { travelPhotoForRegion } from "../../lib/visual-assets";
export const metadata: Metadata = {
  title: "India Group Tours & Fixed Departures 2027 | India Uncharted",
  description: "Explore planned small-group India tours for 2027, including Rajasthan, the Golden Triangle, Kerala, Kashmir and wildlife journeys. Register your interest for dates and prices.",
  alternates: { canonical: "https://indiauncharted.com/group-departures", languages: { en: "https://indiauncharted.com/group-departures", fr: "https://indiauncharted.com/fr/circuits-en-groupe" } },
  openGraph: {
    title: "India Group Tours & Fixed Departures 2027 | India Uncharted",
    description: "Join a small-group journey through India in 2027. Register your interest in upcoming fixed departures.",
    url: "https://indiauncharted.com/group-departures",
    type: "website",
  },
};

const journeys = [
  { name: "Rajasthan Highlights Group Tour", route: "Jaipur · Jodhpur · Udaipur · Jaisalmer", days: "9 days / 8 nights", season: "Winter and spring 2027", note: "Forts, old cities, desert landscapes and regional food.", fit: "Culture & heritage" },
  { name: "Golden Triangle Discovery", route: "Delhi · Agra · Jaipur", days: "6 days / 5 nights", season: "Multiple 2027 dates planned", note: "A first journey through India's capital, the Taj Mahal and the Pink City.", fit: "First-time India" },
  { name: "Kerala Backwaters & Hill Country", route: "Kochi · Munnar · Alleppey", days: "8 days / 7 nights", season: "Autumn and winter 2027", note: "Tea-covered hills, local cuisine and a backwater experience.", fit: "Nature & slow travel" },
  { name: "Kashmir Valley Escape", route: "Srinagar · Gulmarg · Pahalgam", days: "7 days / 6 nights", season: "Seasonal 2027 departures", note: "Mountain scenery, gardens, lakes and time to explore the valley.", fit: "Nature & scenery" },
  { name: "Ranthambore Wildlife Journey", route: "Jaipur · Ranthambore · Jaipur", days: "5 days / 4 nights", season: "Subject to park safari availability", note: "A nature-led trip with safari drives subject to permits and park rules.", fit: "Wildlife" },
  { name: "Varanasi & Spiritual India", route: "Varanasi · Sarnath", days: "4 days / 3 nights", season: "Multiple 2027 dates planned", note: "Explore the riverfront, historic lanes and living spiritual traditions.", fit: "Culture & spirituality" },
];

const journeyPhotos = [
  travelPhotoForRegion("jaipur", 12),
  travelPhotoForRegion("agra", 13),
  travelPhotoForRegion("kerala", 14),
  travelPhotoForRegion("kashmir", 15),
  travelPhotoForRegion("ranthambore", 16),
  travelPhotoForRegion("varanasi", 17),
];

export default function GroupDeparturesPage() {
  return <SiteChrome><main className="group-page">
    <section className="group-hero">
      <div className="group-hero-inner">
        <div className="eyebrow">TRAVEL TOGETHER · INDIA 2027</div>
        <h1>Group journeys through India, made meaningful.</h1>
        <p>Discover India with a small group, a thoughtfully planned route and local experiences along the way. Tell us which journey interests you and we will share confirmed dates, inclusions and pricing as each departure is released.</p>
        <div className="group-hero-actions"><Link href="/contact?service=Group%20%2F%20Corporate%20Travel&destination=India%20group%20tours" className="search-btn">Register your interest <ArrowRight size={16}/></Link><span><Users size={16}/> Small-group format planned</span></div>
      </div>
    </section>
    <section className="group-intro">
      <div><div className="eyebrow dark">UPCOMING GROUP JOURNEYS</div><h2>Choose the journey you would love to join.</h2><p>These are proposed 2027 group-tour concepts. Each departure will have a shared itinerary and schedule. Dates, group size, hotels, per-person prices and seat availability will be published only after the operating arrangements are confirmed. Register your interest without payment or obligation.</p></div>
      <div className="group-notice"><CalendarDays size={21}/><div><b>2027 dates are being finalised</b><span>Join the interest list and we will contact you when the departure details are confirmed.</span></div></div>
    </section>
    <section className="group-grid">
      {journeys.map((j,i)=><article className="group-card" key={j.name}>
        <div className="group-card-top"><span>2027 · {j.fit}</span><span className="group-status">Register interest</span></div>
        <div className="group-card-image" role="img" aria-label={j.name} style={{ backgroundImage: `url(${journeyPhotos[i]})` }} /><div className="group-card-body"><div className="group-card-number">0{i+1}</div><h2>{j.name}</h2><p className="group-route"><MapPin size={15}/>{j.route}</p><p>{j.note}</p>
          <div className="group-facts"><span><Clock3 size={15}/>{j.days}</span><span><CalendarDays size={15}/>{j.season}</span></div>
          <div className="group-card-foot"><small>Per-person price and seats confirmed before booking</small><Link href={`/contact?service=${encodeURIComponent("Group / Corporate Travel")}&package=${encodeURIComponent(j.name)}&destination=${encodeURIComponent(j.route)}`}>Ask about this tour <ArrowRight size={15}/></Link></div>
        </div>
      </article>)}
    </section>
    <section className="group-how">
      <div><div className="eyebrow dark">HOW GROUP DEPARTURES WORK</div><h2>Clear details before you decide.</h2><p>We will publish each departure only after its operating arrangements are confirmed. You can ask questions and review the itinerary before making a booking.</p></div>
      <div className="group-steps">
        {["Choose a journey and register your interest","Receive the confirmed date, itinerary and price","Review inclusions, exclusions and booking conditions","Confirm your place after written confirmation and payment terms"].map((x,i)=><div key={x}><span>{i+1}</span><p>{x}</p></div>)}
      </div>
    </section>
    <section className="group-cta"><div><div className="eyebrow">YOUR INDIA, SHARED</div><h2>Prefer to travel on your own dates?</h2><p>We also arrange private journeys for couples, families, friends and special-interest groups.</p></div><Link href="/plan-your-trip" className="light-btn">Plan a private India trip <ArrowRight size={16}/></Link></section>
    <p className="group-disclaimer">Important: The journeys on this page are planned 2027 group-tour concepts, not confirmed departures. No seats are currently being sold through this page. Private tours are quoted separately around your dates and preferences. Final dates, minimum group size, price, hotels, transport, guides, permits and inclusions will be shared in a written quotation before any booking is accepted.</p>
  </main></SiteChrome>;
}
