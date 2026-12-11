import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, ShieldCheck } from "lucide-react";
import { destinations, tours } from "../../lib/travel-data";
import SiteChrome from "./SiteChrome";

const region = destinations.find((item) => item.slug === "rajasthan")!;
const cityRoutes: Record<string, string> = {
  Jaipur: "/destinations/jaipur",
  Jodhpur: "/destinations/jodhpur",
  Jaisalmer: "/destinations/jaisalmer",
};
const cityImages: Record<string, string> = {
  Jaipur: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=82",
  Jodhpur: "https://images.unsplash.com/photo-1598434192043-71111c1c7c48?auto=format&fit=crop&w=900&q=82",
  Udaipur: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=82",
  Jaisalmer: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=82",
  Pushkar: "https://images.unsplash.com/photo-1606293926075-69a00db073a3?auto=format&fit=crop&w=900&q=82",
  Bikaner: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=82",
  Ranthambore: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=82",
};
const cityCards = [
  { name: "Jaipur", detail: "Forts, palace architecture, craft markets and a strong food scene." },
  { name: "Jodhpur", detail: "Mehrangarh Fort, blue-painted old streets and Marwari culture." },
  { name: "Udaipur", detail: "Lake Pichola, historic havelis and relaxed lakeside evenings." },
  { name: "Jaisalmer", detail: "Golden sandstone architecture and Thar Desert landscapes." },
  { name: "Pushkar", detail: "A pilgrimage town known for its lake, temples and annual fair." },
  { name: "Bikaner", detail: "A historic desert city with forts, havelis and local food traditions." },
  { name: "Ranthambore", detail: "A national-park safari extension, subject to permits and seasonal operation." },
];
const regionTours = tours.filter((tour) => [
  "royal-rajasthan-discovery",
  "jaisalmer-desert-discovery-3-days",
  "rajasthan-wildlife-trail-6-days",
  "ranthambore-wildlife-escape",
].includes(tour.slug));

export default function RajasthanRegionPage() {
  return <SiteChrome><main className="iu-region">
    <nav className="iu-region-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/destinations">Destinations</Link><span>/</span><span>Rajasthan</span></nav>
    <header className="iu-region-hero">
      <div><p className="iu-eyebrow iu-eyebrow-light">NORTH-WEST INDIA · DESTINATION GUIDE</p><h1>Discover Rajasthan.</h1><p>{region.intro}</p><div className="iu-region-hero-actions"><Link href="/contact?destination=Rajasthan" className="iu-button iu-button-primary">Plan a Rajasthan journey <ArrowRight size={16}/></Link><span><CalendarDays size={16}/> Suggested time: {region.suggestedDays}</span></div></div>
    </header>
    <section className="iu-region-facts">
      <article><span>BEST TIME TO VISIT</span><p>{region.bestTime}</p></article>
      <article><span>IDEAL DURATION</span><p>{region.suggestedDays}</p></article>
      <article><span>HOW TO GET AROUND</span><p>Private car for multi-city routes; trains and flights may suit selected legs. Final connections depend on your itinerary.</p></article>
    </section>
    <section className="iu-region-section">
      <div className="iu-region-heading"><p className="iu-eyebrow">EXPLORE THE REGION</p><h2>Seven places to shape your route.</h2><p>Choose a city or combine several stops. The right route depends on how much time you have and how you prefer to travel.</p></div>
      <div className="iu-region-cities">{cityCards.map((place) => {
        const href = cityRoutes[place.name];
        return <article className="iu-region-city" key={place.name}>
          <div className="iu-region-city-image" style={{backgroundImage:"linear-gradient(0deg,rgba(20,29,43,.2),transparent 55%),url(" + (cityImages[place.name] || cityImages.Jaipur) + ")"}}/>
          <div><h3>{place.name}</h3><p>{place.detail}</p>{href ? <Link href={href}>Explore city guide <ArrowRight size={14}/></Link> : <span className="iu-coming-soon">City guide coming in the next content release</span>}</div>
        </article>;
      })}</div>
    </section>
    <section className="iu-region-section iu-region-tours">
      <div className="iu-region-heading"><p className="iu-eyebrow">PRIVATE RAJASTHAN JOURNEYS</p><h2>Start with a route. Make it yours.</h2><p>These are existing itinerary pages. Final travel dates, accommodation, inclusions and price are confirmed in your written quote.</p></div>
      <div className="iu-region-tour-grid">{regionTours.map((tour) => <article key={tour.slug}><span>{tour.days} days · {tour.category}</span><h3>{tour.name}</h3><p>{tour.summary}</p><strong>{tour.priceFrom > 0 ? "From ₹" + tour.priceFrom.toLocaleString("en-IN") : "[PRICE TO CONFIRM]"}</strong><Link href={"/tours/" + tour.slug}>View itinerary <ArrowRight size={15}/></Link></article>)}</div>
    </section>
    <section className="iu-region-section">
      <div className="iu-region-heading"><p className="iu-eyebrow">EXPERIENCES</p><h2>What makes a Rajasthan journey memorable.</h2></div>
      <div className="iu-region-highlights">{region.highlights.map((item) => <article key={item}><MapPin size={19}/><p>{item}</p></article>)}</div>
    </section>
    <section className="iu-region-practical">
      <div><p className="iu-eyebrow">PLAN WITH THE DETAILS IN MIND</p><h2>Practical travel notes.</h2><p>Rajasthan is a large state. Avoid trying to fit every city into a short visit; allow realistic road time and room for changes.</p></div>
      <div>{region.travelNotes.map((item) => <article key={item}><ShieldCheck size={18}/><p>{item}</p></article>)}</div>
    </section>
    <section className="iu-region-section iu-region-faq">
      <div className="iu-region-heading"><p className="iu-eyebrow">GOOD TO KNOW</p><h2>Rajasthan travel questions.</h2></div>
      <details><summary>How many days do I need in Rajasthan?</summary><p>{region.suggestedDays} is a useful starting point. The ideal duration depends on the cities you want to include and how much time you want in each place.</p></details>
      <details><summary>What is the best time to visit Rajasthan?</summary><p>{region.bestTime}</p></details>
      <details><summary>Can I combine Jaipur, Jodhpur, Udaipur and Jaisalmer?</summary><p>Yes. These cities can be combined in a private route, but distances are significant. We recommend allowing enough days for travel between cities rather than rushing the itinerary.</p></details>
      <details><summary>Can I include a wildlife safari?</summary><p>Ranthambore can be considered as an extension. Safari permits and operating conditions must be checked for your dates, and wildlife sightings are never guaranteed.</p></details>
      <details><summary>Are prices fixed online?</summary><p>Final prices depend on dates, number of travellers, accommodation category and confirmed services. We provide a written quotation before you decide.</p></details>
    </section>
    <section className="iu-region-cta"><div><p className="iu-eyebrow iu-eyebrow-light">YOUR RAJASTHAN, YOUR ROUTE</p><h2>Let's plan the right journey for your time in India.</h2><p>Tell us which cities interest you, when you want to travel and how many people are coming.</p></div><Link href="/contact?destination=Rajasthan" className="iu-button iu-button-primary">Plan my Rajasthan trip <ArrowRight size={16}/></Link></section>
  </main></SiteChrome>;
}
