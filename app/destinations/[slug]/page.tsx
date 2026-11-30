import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, tours } from "../../../lib/travel-data";

const site = "https://india-beyond.vercel.app";
export function generateStaticParams() { return destinations.map((d) => ({ slug: d.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = destinations.find((item) => item.slug === params.slug);
  if (!d) return {};
  return {
    title: `${d.name} Tours & Travel Guide | India Beyond`,
    description: `Plan a ${d.suggestedDays} ${d.name} holiday. Explore highlights, best time to visit, travel tips and private tour ideas with India Beyond.`,
    alternates: { canonical: `${site}/destinations/${d.slug}` },
    openGraph: { title: `${d.name} Tours & Travel Guide | India Beyond`, description: d.intro, url: `${site}/destinations/${d.slug}`, type: "article" },
  };
}
export default function DestinationPage({ params }: { params: { slug: string } }) {
  const d = destinations.find((item) => item.slug === params.slug);
  if (!d) notFound();
  const related = tours.filter((t) => (d.slug === "rajasthan" && ["royal-rajasthan-discovery","ranthambore-wildlife-escape"].includes(t.slug)) || (d.slug === "kerala" && t.slug === "kerala-backwater-and-hills") || (d.slug === "goa" && t.slug === "goa-coast-and-culture") || (d.slug === "kashmir" && t.slug === "kashmir-valley-escape") || (d.slug === "ladakh" && t.slug === "ladakh-high-pass-adventure") || (d.slug === "uttarakhand" && t.slug === "rishikesh-yoga-and-ganges") || (d.slug === "varanasi" && t.slug === "varanasi-spiritual-experience"));
  const faqs = [
    { question: `How many days should I plan for ${d.name}?`, answer: `A useful starting point is ${d.suggestedDays}. The right length depends on your arrival city, the places you want to include, your pace and whether you would like time for rest or special experiences.` },
    { question: `When is the best time to visit ${d.name}?`, answer: d.bestTime },
    { question: `What can I include in a ${d.name} holiday?`, answer: `You can build your route around ${d.highlights.slice(0, 4).join(", ").toLowerCase()}. Tell us which interests matter most and we can suggest a practical itinerary.` },
    { question: `Can India Beyond customise a trip to ${d.name}?`, answer: `Yes. Share your travel dates, group size, preferred accommodation, budget and interests. We will review the request and send a tailored proposal for the services that can be confirmed.` },
    { question: "Is my trip confirmed when I send an enquiry?", answer: "No. An enquiry is a request for information, not a reservation. Availability, final price, inclusions and booking conditions are confirmed in writing before a booking is accepted." },
  ];
  const relatedWellness = d.slug === "goa" || d.slug === "kerala" || d.slug === "uttarakhand";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "TouristDestination", name: d.name, description: d.intro, touristType: d.idealFor, url: `${site}/destinations/${d.slug}` },
      { "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ],
  };
  return <main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#destinations">Destinations</Link><span>/</span><span>{d.name}</span></nav>
    <header className="editorial-hero"><div className="eyebrow">DESTINATION GUIDE · {d.region.toUpperCase()}</div><h1>Discover {d.name}</h1><p>{d.intro}</p><div className="editorial-hero-meta"><span>Suggested time: {d.suggestedDays}</span><span>Best time: {d.bestTime}</span></div><a className="search-btn editorial-cta" href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Plan a {d.name} trip <span>→</span></a></header>
    <div className="editorial-layout"><article className="editorial-content">
      <section><div className="eyebrow dark">WHY VISIT</div><h2>A region with many ways to travel</h2><p>{d.intro}</p><div className="editorial-chip-list">{d.idealFor.map(x=><span key={x}>{x}</span>)}</div></section>
      <section><div className="eyebrow dark">EXPERIENCES TO LOOK FOR</div><h2>Highlights of {d.name}</h2><ul className="editorial-check-list">{d.highlights.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><div className="eyebrow dark">PLACES TO EXPLORE</div><h2>Where to go in {d.name}</h2><div className="editorial-place-grid">{d.places.map(p=><div key={p.name}><h3>{p.name}</h3><p>{p.detail}</p></div>)}</div></section>
      <section><div className="eyebrow dark">WHEN TO TRAVEL</div><h2>Best time to visit</h2><p>{d.bestTime}</p></section>
      <section><div className="eyebrow dark">TRAVEL SMART</div><h2>Practical notes before you go</h2><ul className="editorial-check-list">{d.travelNotes.map(x=><li key={x}>{x}</li>)}</ul></section>
      {related.length>0&&<section><div className="eyebrow dark">SUGGESTED ITINERARIES</div><h2>Explore {d.name} tours</h2><div className="editorial-tour-grid">{related.map(t=><Link className="editorial-tour-card" href={`/tours/${t.slug}`} key={t.slug}><span>{t.days} days · {t.category}</span><h3>{t.name}</h3><p>{t.summary}</p><b>View itinerary →</b></Link>)}</div></section>}
      {relatedWellness&&<section><div className="eyebrow dark">TRAVEL & WELLNESS</div><h2>Explore wellness journeys in India</h2><p>{d.slug === "goa" ? "Goa combines coastal breaks with yoga and wellness stays. Explore retreat options and ask about current programmes and availability." : d.slug === "kerala" ? "Kerala is known for its wellness traditions and green landscapes. Explore Ayurveda and yoga retreat destinations, then confirm practitioner-led services directly before booking." : "Explore yoga and wellness stays in the Himalayan region, and check season, access and programme details before making plans."}</p><Link className="editorial-tour-card" href="/wellness/india"><h3>Browse the India wellness directory</h3><b>Explore retreats and destinations →</b></Link></section>}
      <section><div className="eyebrow dark">COMMON QUESTIONS</div><h2>Planning a trip to {d.name}</h2><div className="editorial-faq-list">{faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</div></section>
      <section className="editorial-final-cta"><h2>Let’s plan your {d.name} journey</h2><p>Tell us your dates, group size, travel pace and interests. We’ll help shape a route and share a written quote for the services that can be confirmed.</p><a className="search-btn" href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Enquire about {d.name} <span>→</span></a></section>
    </article><aside className="editorial-sidebar"><div><small>PLAN YOUR TRIP</small><strong>{d.suggestedDays}</strong><p>A useful starting point for exploring this region. Your final route depends on arrival city, interests and travel pace.</p><a href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Request a tailored quote →</a></div><div><small>EXPLORE MORE</small>{destinations.filter(x=>x.slug!==d.slug).slice(0,6).map(x=><Link key={x.slug} href={`/destinations/${x.slug}`}>{x.name} <span>→</span></Link>)}</div><div><small>MORE WAYS TO TRAVEL</small><Link href="/experiences">Local experiences <span>→</span></Link><Link href="/group-departures">Group departures <span>→</span></Link><Link href="/wellness/india">Yoga & wellness retreats <span>→</span></Link></div></aside></div>
  </main>;
}
