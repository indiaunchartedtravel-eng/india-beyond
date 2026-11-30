import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, MapPin, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "India Group Tours & Fixed Departures 2027 | India Beyond",
  description: "Explore planned small-group India tours for 2027, including Rajasthan, the Golden Triangle, Kerala, Kashmir and wildlife journeys. Register your interest for dates and prices.",
  alternates: { canonical: "https://india-beyond.vercel.app/group-departures" },
  openGraph: {
    title: "India Group Tours & Fixed Departures 2027 | India Beyond",
    description: "Join a small-group journey through India in 2027. Register your interest in upcoming fixed departures.",
    url: "https://india-beyond.vercel.app/group-departures",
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

const groupFaqs = [
  { question: "Are the 2027 India group tour dates confirmed?", answer: "Not yet. The journeys shown are planned group-tour concepts. Dates, minimum group size, hotels, final route and prices will be shared in writing once operating arrangements are confirmed." },
  { question: "Can I register my interest without paying?", answer: "Yes. Registering your interest is not a booking and does not require payment. It helps us understand which journey and dates you would consider." },
  { question: "What is included in an India group tour?", answer: "Inclusions vary by journey. Your written proposal will set out accommodation, transport, guides, meals, activities, entry fees and any exclusions before you decide." },
  { question: "Can I join a group tour alone?", answer: "Solo travellers are welcome to enquire. Room-sharing options, single supplements and the final group arrangement depend on the departure and will be explained before booking." },
  { question: "Can you arrange a private trip instead?", answer: "Yes. India Beyond can discuss a private itinerary for couples, families, friends or a special-interest group, based on your dates, pace and budget." },
  { question: "When is my place confirmed?", answer: "An enquiry or interest registration does not reserve a place. A booking is confirmed only after you receive written confirmation of availability, price, inclusions and payment conditions." },
];

export default function GroupDeparturesPage() {
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: groupFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) };
  return <main className="group-page">\n    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <section className="group-hero">
      <div className="group-hero-inner">
        <div className="eyebrow">TRAVEL TOGETHER · INDIA 2027</div>
        <h1>Group journeys through India, made meaningful.</h1>
        <p>Discover India with a small group, a thoughtfully planned route and local experiences along the way. Tell us which journey interests you and we will share confirmed dates, inclusions and pricing as each departure is released.</p>
        <div className="group-hero-actions"><Link href="/#enquiry" className="search-btn">Register your interest <ArrowRight size={16}/></Link><span><Users size={16}/> Small-group format planned</span></div>
      </div>
    </section>
    <section className="group-intro">
      <div><div className="eyebrow dark">UPCOMING GROUP JOURNEYS</div><h2>Choose the journey you would love to join.</h2><p>These are the first group-tour concepts planned for 2027. Departure dates, group size, final route, hotels and prices are being confirmed. Register your interest without payment or obligation.</p></div>
      <div className="group-notice"><CalendarDays size={21}/><div><b>2027 dates are being finalised</b><span>Join the interest list and we will contact you when the departure details are confirmed.</span></div></div>
    </section>
    <section className="group-grid">
      {journeys.map((j,i)=><article className="group-card" key={j.name}>
        <div className="group-card-top"><span>2027 · {j.fit}</span><span className="group-status">Register interest</span></div>
        <div className="group-card-body"><div className="group-card-number">0{i+1}</div><h2>{j.name}</h2><p className="group-route"><MapPin size={15}/>{j.route}</p><p>{j.note}</p>
          <div className="group-facts"><span><Clock3 size={15}/>{j.days}</span><span><CalendarDays size={15}/>{j.season}</span></div>
          <div className="group-card-foot"><small>Price and final group size on confirmation</small><Link href="/#enquiry">Ask about this tour <ArrowRight size={15}/></Link></div>
        </div>
      </article>)}
    </section>
    <section className="group-how">
      <div><div className="eyebrow dark">HOW GROUP DEPARTURES WORK</div><h2>Clear details before you decide.</h2><p>We will publish each departure only after its operating arrangements are confirmed. You can ask questions and review the itinerary before making a booking.</p></div>
      <div className="group-steps">
        {["Choose a journey and register your interest","Receive the confirmed date, itinerary and price","Review inclusions, exclusions and booking conditions","Confirm your place after written confirmation and payment terms"].map((x,i)=><div key={x}><span>{i+1}</span><p>{x}</p></div>)}
      </div>
    </section>
    <section className="group-cta"><div><div className="eyebrow">YOUR INDIA, SHARED</div><h2>Prefer to travel on your own dates?</h2><p>We also arrange private journeys for couples, families, friends and special-interest groups.</p></div><Link href="/#enquiry" className="light-btn">Plan a private India trip <ArrowRight size={16}/></Link></section>
    <section className="group-how group-faq-section">
      <div><div className="eyebrow dark">COMMON QUESTIONS</div><h2>Planning an India group tour?</h2><p>Here are the practical details to know before registering your interest.</p></div>
      <div className="group-faq-list">
        {groupFaqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </div>
    </section>
    <section className="group-how group-related-links">
      <div><div className="eyebrow dark">KEEP EXPLORING</div><h2>Build the rest of your India plans.</h2><p>Explore destinations and private itineraries, or consider adding a slower wellness stay to your journey.</p></div>
      <div className="group-steps">
        <div><span>01</span><p><Link href="/destinations/rajasthan">Discover Rajasthan</Link> and its historic cities and desert landscapes.</p></div>
        <div><span>02</span><p><Link href="/experiences">Explore experiences in India</Link>, from village life to food and short breaks.</p></div>
        <div><span>03</span><p><Link href="/wellness">Add yoga and wellness</Link> to a longer India holiday.</p></div>
      </div>
    </section>
    <p className="group-disclaimer">Important: The journeys on this page are planned 2027 group-tour concepts, not confirmed departures. No seats are currently being sold through this page. Final dates, minimum group size, price, hotels, transport, guides, permits and inclusions will be shared in a written quotation before any booking is accepted.</p>
  </main>;
}
