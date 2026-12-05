import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, destinationBusinessInsights, tours } from "../../../lib/travel-data";

const site = "https://indiauncharted.com";
export function generateStaticParams() { return destinations.map((d) => ({ slug: d.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = destinations.find((item) => item.slug === slug);
  if (!d) return {};
  return {
    title: `${d.name} Tours & Travel Guide | India Uncharted`,
    description: `Plan a ${d.suggestedDays} ${d.name} holiday. Explore highlights, best time to visit, travel tips and private tour ideas with India Uncharted.`,
    alternates: { canonical: `${site}/destinations/${d.slug}` },
    openGraph: { title: `${d.name} Tours & Travel Guide | India Uncharted`, description: d.intro, url: `${site}/destinations/${d.slug}`, type: "article" },
  };
}
export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = destinations.find((item) => item.slug === slug);
  if (!d) notFound();
  const related = tours.filter((t) => (["rajasthan","jaipur","jaisalmer","jodhpur"].includes(d.slug) && ["royal-rajasthan-discovery","golden-triangle-tour"].includes(t.slug)) || (d.slug === "kerala" && t.slug === "kerala-backwater-and-hills") || (d.slug === "goa" && t.slug === "goa-coast-and-culture") || (d.slug === "kashmir" && t.slug === "kashmir-valley-escape") || (d.slug === "ladakh" && t.slug === "ladakh-high-pass-adventure") || (d.slug === "uttarakhand" && t.slug === "rishikesh-yoga-and-ganges") || (d.slug === "varanasi" && t.slug === "varanasi-spiritual-experience") || (d.slug === "hampi" && t.slug === "hampi-heritage-trail-5-days") || (d.slug === "kollam" && t.slug === "kollam-backwaters-birding-4-days") || (d.slug === "varkala" && t.slug === "varkala-surf-yoga-coast-5-days"));
  const jsonLd = { "@context": "https://schema.org", "@type": "TouristDestination", name: d.name, description: d.intro, touristType: d.idealFor, url: `${site}/destinations/${d.slug}` };
  const serviceLinks: Record<string, { title: string; description: string; href: string }[]> = {
    rajasthan: [{title:"Rajasthan tours & holidays",description:"Explore private Rajasthan routes linking historic cities and desert landscapes.",href:"/tours"}],
    jaipur: [{title:"Rajasthan tours & holidays",description:"Include Jaipur in a wider Rajasthan or Golden Triangle itinerary.",href:"/tours"},{title:"Sightseeing & local experiences",description:"Explore Amber Fort, Hawa Mahal, City Palace and Jaipur’s historic markets. Local guide arrangements are confirmed on enquiry.",href:"/sightseeing"}],
    jodhpur: [{title:"Rajasthan tours & holidays",description:"Add Jodhpur to a private Rajasthan route.",href:"/tours"},{title:"Airport Transfers & Transport",description:"Ask about airport, railway station and hotel pickup or drop-off in Jodhpur.",href:"/transfers"}],
    jaisalmer: [{title:"Rajasthan tours & holidays",description:"Include Jaisalmer and the Thar Desert in a private Rajasthan itinerary.",href:"/tours"},{title:"Pre-arranged transfers",description:"Ask about planned arrival and departure transfers in Jaisalmer.",href:"/transfers"}],
    goa: [{title:"Goa tours & holidays",description:"Explore coastal holidays and Goa as part of a wider India itinerary.",href:"/tours"},{title:"Wellness holidays in Goa",description:"Explore complete yoga and wellness programmes with accommodation included where specified.",href:"/wellness"},{title:"Host a retreat in Goa",description:"Discuss retreat venue and group arrangements in Goa.",href:"/wellness/host-a-retreat"}],
    kerala: [{title:"Kerala tours & holidays",description:"Explore backwaters, hill country, heritage and nature journeys.",href:"/tours"}],
    kashmir: [{title:"Kashmir tours & holidays",description:"Plan a valley journey with dates and local arrangements checked in advance.",href:"/tours"},{title:"Pre-arranged transfers",description:"Ask about airport pickup and drop-off arrangements in Srinagar for a confirmed itinerary.",href:"/transfers"}],
    delhi: [{title:"Golden Triangle and India tours",description:"Connect Delhi with Agra and Jaipur on a private North India route.",href:"/tours"},{title:"Airport Transfers & Transport",description:"Ask about a pre-arranged Delhi airport pickup or city transfer.",href:"/transfers"}],
    agra: [{title:"Golden Triangle and India tours",description:"Include Agra and the Taj Mahal in a Delhi–Agra–Jaipur journey.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about a planned Taj Mahal and Agra Fort visit.",href:"/sightseeing"}],
    hampi: [{title:"South India heritage tours",description:"Explore Hampi and consider a wider Karnataka heritage route.",href:"/tours"},{title:"Guided sightseeing",description:"Ask about local heritage guiding and transport arrangements.",href:"/sightseeing"}],
    varanasi: [{title:"North India and spiritual tours",description:"Connect Varanasi with Agra, Khajuraho, Bodh Gaya or the Golden Triangle.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about a respectful old-city and riverfront visit.",href:"/sightseeing"}],
    amritsar: [{title:"North India tours",description:"Add Amritsar to a Punjab and North India cultural itinerary.",href:"/tours"},{title:"Guided sightseeing",description:"Ask about heritage and food experiences.",href:"/sightseeing"}],
    mumbai: [{title:"India tours",description:"Start or finish a western India itinerary in Mumbai.",href:"/tours"},{title:"Airport and city transfers",description:"Ask about pre-arranged airport and city transport.",href:"/transfers"}],
    kolkata: [{title:"East India tours",description:"Connect Kolkata with Darjeeling and Northeast India.",href:"/tours"},{title:"Guided sightseeing",description:"Ask about city heritage and food experiences.",href:"/sightseeing"}],
    ahmedabad: [{title:"Gujarat tours",description:"Plan Ahmedabad with Kutch and Gujarat heritage destinations.",href:"/tours"}],
    khajuraho: [{title:"Central and North India tours",description:"Connect Khajuraho with Orchha and Varanasi where transport schedules allow.",href:"/tours"}],
    "bodh-gaya": [{title:"Buddhist circuit tours",description:"Plan Bodh Gaya, Rajgir, Nalanda, Sarnath and Varanasi.",href:"/tours"}],
    sanchi: [{title:"Central India heritage tours",description:"Add Sanchi to a Bhopal and Bhimbetka itinerary.",href:"/tours"}],
    konark: [{title:"Odisha heritage tours",description:"Connect Konark with Puri and Bhubaneswar.",href:"/tours"}],
    puri: [{title:"Odisha coastal and heritage tours",description:"Combine Puri, Konark and Bhubaneswar in one route.",href:"/tours"}],
    darjeeling: [{title:"Eastern Himalayan tours",description:"Connect Darjeeling with Kalimpong and Sikkim.",href:"/tours"}],
    sikkim: [{title:"Eastern Himalayan tours",description:"Plan a permit-aware Sikkim itinerary with realistic road and acclimatisation time.",href:"/tours"}],
    kollam: [{title:"Kollam nature and backwater holidays",description:"Ask India Uncharted to arrange birdwatching, Munroe Island canoeing, Ashtamudi cruises and local nature experiences.",href:"/tours"},{title:"Mangrove kayaking and water experiences",description:"Explore guided paddling and backwater activities with a confirmed local provider.",href:"/experiences"},{title:"Airport Transfers & Transport",description:"Arrange a private transfer for a Kollam and South Kerala itinerary.",href:"/transfers"}],
    varkala: [{title:"Varkala beach and surf holidays",description:"Plan a coastal break with surf lessons arranged through a vetted, accredited surf provider.",href:"/tours"},{title:"Yoga and wellness holidays",description:"Explore complete wellness stays and retreat arrangements in Kerala.",href:"/wellness"},{title:"Kollam backwater extensions",description:"Add Munroe Island, birdwatching and mangrove kayaking to a Varkala stay.",href:"/destinations/kollam"}]
  };
  const availableServices = serviceLinks[d.slug] || [];
  const businessInsight = destinationBusinessInsights[d.slug];
  return <main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#destinations">Destinations</Link><span>/</span><span>{d.name}</span></nav>
    <header className="editorial-hero"><div className="eyebrow">DESTINATION GUIDE · {d.region.toUpperCase()}</div><h1>Discover {d.name}</h1><p>{d.intro}</p><div className="editorial-hero-meta"><span>Suggested time: {d.suggestedDays}</span><span>Best time: {d.bestTime}</span></div><a className="search-btn editorial-cta" href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Plan a {d.name} trip <span>→</span></a></header>
    <div className="editorial-layout"><article className="editorial-content">
      <section><div className="eyebrow dark">WHY VISIT</div><h2>A region with many ways to travel</h2><p>{d.intro}</p><div className="editorial-chip-list">{d.idealFor.map(x=><span key={x}>{x}</span>)}</div></section>
      <section><div className="eyebrow dark">EXPERIENCES TO LOOK FOR</div><h2>Highlights of {d.name}</h2><ul className="editorial-check-list">{d.highlights.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><div className="eyebrow dark">PLACES TO EXPLORE</div><h2>Where to go in {d.name}</h2><div className="editorial-place-grid">{d.places.map(p=><div key={p.name}><h3>{p.name}</h3><p>{p.detail}</p></div>)}</div></section>
      {availableServices.length>0&&<section><div className="eyebrow dark">SERVICES IN THIS DESTINATION</div><h2>Ways to explore {d.name} with India Uncharted</h2><p>These are the service areas currently associated with this destination. Exact operating arrangements, providers, prices and dates are confirmed individually before booking.</p><div className="editorial-tour-grid">{availableServices.map(service=><Link className="editorial-tour-card" href={service.href} key={service.title}><span>AVAILABLE SERVICE AREA</span><h3>{service.title}</h3><p>{service.description}</p><b>Explore service →</b></Link>)}</div></section>}
      {businessInsight&&<section><div className="eyebrow dark">INDIA UNCHARTED · TRIP IDEAS</div><h2>How we can arrange a {d.name} holiday</h2><p>{businessInsight.opportunity}</p><h3>Trip ideas to enquire about</h3><ul className="editorial-check-list">{businessInsight.products.map(x=><li key={x}>{x}</li>)}</ul><h3>Who this destination suits</h3><p>{businessInsight.customers}</p><h3>What we check before confirming</h3><p>{businessInsight.operatingFocus}</p><p>India Uncharted plans and coordinates the booking. The exact itinerary, local delivery partners where used, inclusions, operating dates and price are confirmed in writing before booking.</p></section>}
      <section><div className="eyebrow dark">WHEN TO TRAVEL</div><h2>Best time to visit</h2><p>{d.bestTime}</p></section>
      <section><div className="eyebrow dark">TRAVEL SMART</div><h2>Practical notes before you go</h2><ul className="editorial-check-list">{d.travelNotes.map(x=><li key={x}>{x}</li>)}</ul></section>
      {related.length>0&&<section><div className="eyebrow dark">SUGGESTED ITINERARIES</div><h2>Explore {d.name} tours</h2><div className="editorial-tour-grid">{related.map(t=><Link className="editorial-tour-card" href={`/tours/${t.slug}`} key={t.slug}><span>{t.days} days · {t.category}</span><h3>{t.name}</h3><p>{t.summary}</p><b>View itinerary →</b></Link>)}</div></section>}
      <section><div className="eyebrow dark">FREQUENTLY ASKED QUESTIONS</div><h2>Planning a trip to {d.name}</h2>
        <div className="editorial-faq-list">
          <details><summary>How many days should I spend in {d.name}?</summary><p>{d.suggestedDays} is a useful starting point, but the right duration depends on your arrival point, travel pace and the places you want to include.</p></details>
          <details><summary>When should I book my {d.name} holiday?</summary><p>For peak travel periods, it is sensible to enquire early. Specific hotels, guides, transport and activities remain subject to availability when your dates are checked.</p></details>
          <details><summary>Can India Uncharted arrange a private itinerary?</summary><p>You can request a tailored itinerary. We review the route and check which services can be arranged for your dates before sending a written proposal.</p></details>
          <details><summary>Are the activities and prices on this guide confirmed?</summary><p>No. This guide is for trip planning. Activity operators, permits, opening times, accommodation, transport, inclusions and prices must be confirmed individually before booking.</p></details>
        </div>
      </section>
      <section className="editorial-final-cta"><h2>Let’s plan your {d.name} journey</h2><p>Tell us your dates, group size, travel pace and interests. We’ll help shape a route and share a written quote for the services that can be confirmed.</p><a className="search-btn" href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Enquire about {d.name} <span>→</span></a></section>
    </article><aside className="editorial-sidebar"><div><small>PLAN YOUR TRIP</small><strong>{d.suggestedDays}</strong><p>A useful starting point for exploring this region. Your final route depends on arrival city, interests and travel pace.</p><a href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>Request a tailored quote →</a></div><div><small>EXPLORE MORE</small>{destinations.filter(x=>x.slug!==d.slug).slice(0,6).map(x=><Link key={x.slug} href={`/destinations/${x.slug}`}>{x.name} <span>→</span></Link>)}</div></aside></div>
  </main>;
}
