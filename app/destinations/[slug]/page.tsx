import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, destinationBusinessInsights, tours } from "../../../lib/travel-data";

import SiteChrome from "../../components/SiteChrome";
import { travelPhotoSources, travelPhotoForRegion } from "../../../lib/visual-assets";
import { cmsPlainText, getPublishedCmsPage, getPublishedCmsPages } from "../../../lib/public-cms";
const site = "https://indiauncharted.com";

const rajasthanPhotoStory = [
  { name: "Jaipur", caption: "Palaces, forts & the Pink City", image: travelPhotoSources.jaipur.url, href: "/destinations/jaipur" },
  { name: "Jodhpur", caption: "The Blue City beneath Mehrangarh", image: travelPhotoSources.jodhpur.url, href: "/destinations/jodhpur" },
  { name: "Jaisalmer", caption: "Golden sandstone & the Thar", image: travelPhotoSources.jaisalmer.url, href: "/destinations/jaisalmer" },
  { name: "Udaipur", caption: "Lakeside palaces & old lanes", image: travelPhotoSources.udaipur.url, href: "/destinations/udaipur" },
  { name: "Ranthambore", caption: "A wild Rajasthan extension", image: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20tiger%20at%20Ranthambore%20National%20Park.jpg?width=1400", href: "/tours/ranthambore-wildlife-escape" },
];
const tourImages: Record<string, string> = {
  "royal-rajasthan-discovery": travelPhotoSources.jaipur.url,
  "jaisalmer-desert-discovery-3-days": travelPhotoSources.thar.url,
  "rajasthan-wildlife-trail-6-days": travelPhotoSources.ranthambore.url,
  "ranthambore-wildlife-escape": travelPhotoSources.ranthambore.url,
  "golden-triangle-wildlife-tour-8-days": travelPhotoSources.agra.url,
  "golden-triangle-tour": travelPhotoSources.agra.url,
};

const jodhpurPlaceImages: Record<string, { image: string; alt: string }> = {
  "Mehrangarh Fort": { image: travelPhotoSources.jodhpur.url, alt: travelPhotoSources.jodhpur.alt },
  "Jaswant Thada": { image: travelPhotoSources.jaswantThada.url, alt: travelPhotoSources.jaswantThada.alt },
  "Clock Tower and Sardar Market": { image: travelPhotoSources.jodhpurMarket.url, alt: travelPhotoSources.jodhpurMarket.alt },
  "Blue City lanes": { image: travelPhotoSources.blueCity.url, alt: travelPhotoSources.blueCity.alt },
  "Mandore Gardens": { image: travelPhotoSources.mandore.url, alt: travelPhotoSources.mandore.alt },
};

const destinationImageFor = (slug: string) => travelPhotoForRegion(slug);
const serviceImageFor = (title: string, slug: string) => {
  const value = title.toLowerCase();
  if (value.includes("wellness") || value.includes("yoga") || value.includes("ayurveda") || value.includes("retreat")) return travelPhotoSources.yogaGoa.url;
  if (value.includes("transport") || value.includes("transfer") || value.includes("taxi")) return travelPhotoSources.indiaTaxi.url;
  return destinationImageFor(slug);
};


export async function generateStaticParams() { const cms = await getPublishedCmsPages("destination"); return [...destinations.map((d) => ({ slug: d.slug })), ...cms.filter((page) => !destinations.some((d) => d.slug === page.slug)).map((page) => ({ slug: page.slug }))]; }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = destinations.find((item) => item.slug === slug);
  const cmsPage = d ? null : await getPublishedCmsPage("destination", slug);
  if (!d && cmsPage) return { title: cmsPage.seo_title || cmsPage.title, description: cmsPage.seo_description || cmsPage.excerpt || undefined, alternates: { canonical: site + "/destinations/" + slug }, openGraph: { title: cmsPage.seo_title || cmsPage.title, description: cmsPage.seo_description || cmsPage.excerpt || "", url: site + "/destinations/" + slug, type: "article" } };
  if (!d) return {};
  return {
    title: { absolute: d.slug === "jodhpur" ? "Jodhpur Travel Guide: Forts, Blue City & Local Experiences | India Uncharted" : `${d.name} Tours & Travel Guide | India Uncharted` },
    description: d.slug === "jodhpur" ? "Explore Jodhpur with Mehrangarh Fort, Jaswant Thada, blue city lanes and Sardar Market. Plan a private Jodhpur and Rajasthan journey with India Uncharted." : `${d.name} travel guide: ${d.intro} Explore ${d.highlights.slice(0, 2).join(" and ")} with India Uncharted.`.slice(0, 160),
    alternates: { canonical: `${site}/destinations/${d.slug}`, ...(["jaipur", "jodhpur", "jaisalmer", "udaipur"].includes(d.slug) ? { languages: { en: `${site}/destinations/${d.slug}`, fr: `${site}/fr/${d.slug}` } } : {}) },
    openGraph: {
      title: d.slug === "jodhpur" ? "Jodhpur Travel Guide: Mehrangarh Fort, Blue City & More" : `${d.name} Travel Guide | India Uncharted`,
      description: d.slug === "jodhpur" ? "Explore Mehrangarh Fort, Jaswant Thada, Jodhpur’s blue lanes, Sardar Market and Mandore Gardens. Discover local experiences and plan a private Rajasthan journey." : d.intro,
      url: `${site}/destinations/${d.slug}`,
      type: "article",
      ...(destinationImageFor(d.slug) ? { images: [{ url: destinationImageFor(d.slug), alt: `${d.name} travel destination in India` }] } : {}),
    },
    twitter: { card: "summary_large_image", title: `${d.name} Travel Guide | India Uncharted`, description: `${d.name} travel guide: ${d.intro} Explore ${d.highlights.slice(0, 2).join(" and ")} with India Uncharted.`.slice(0, 160), ...(destinationImageFor(d.slug) ? { images: [destinationImageFor(d.slug)] } : {}) },
  };
}
export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = destinations.find((item) => item.slug === slug);
  const cmsPage = d ? null : await getPublishedCmsPage("destination", slug);
  if (!d && cmsPage) {
    const paragraphs = cmsPlainText(cmsPage.content).split(/\\n\\s*\\n/).filter(Boolean);
    return <SiteChrome><main className="editorial-page"><nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/destinations">Destinations</Link><span>/</span><span>{cmsPage.title}</span></nav><header className="editorial-hero"><div className="eyebrow">INDIA UNCHARTED · DESTINATION GUIDE</div><h1>{cmsPage.title}</h1><p>{cmsPage.excerpt}</p></header><section className="destination-directory-intro"><div><span className="eyebrow dark">EXPLORE THE DESTINATION</span><h2>Plan your visit</h2></div><div>{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></section><section className="destination-directory-cta"><div><h2>Plan a journey with India Uncharted</h2><p>Tell us your dates, interests and preferred pace.</p></div><Link className="search-btn" href="/plan-your-trip">Plan your trip</Link></section></main></SiteChrome>;
  }
  if (!d) notFound();
  const relatedTourSlugs: Record<string, string[]> = {
    rajasthan: ["royal-rajasthan-discovery","jaisalmer-desert-discovery-3-days","rajasthan-wildlife-trail-6-days","ranthambore-wildlife-escape","golden-triangle-wildlife-tour-8-days","golden-triangle-tour"],
    jaipur: ["royal-rajasthan-discovery","golden-triangle-tour","golden-triangle-wildlife-tour-8-days","rajasthan-wildlife-trail-6-days"],
    jodhpur: ["royal-rajasthan-discovery"],
    udaipur: ["royal-rajasthan-discovery"],
    jaisalmer: ["royal-rajasthan-discovery","jaisalmer-desert-discovery-3-days"],
    kerala: ["kerala-backwater-and-hills","kollam-backwaters-birding-4-days","varkala-surf-yoga-coast-5-days"],
    goa: ["goa-coast-and-culture"],
    kashmir: ["kashmir-valley-escape"],
    ladakh: ["ladakh-high-pass-adventure"],
    uttarakhand: ["rishikesh-yoga-and-ganges"],
    "himachal-pradesh": [],
    "tamil-nadu": [],
    karnataka: ["hampi-heritage-trail-5-days"],
    "northeast-india": [],
    "andaman-islands": [],
    delhi: ["golden-triangle-tour","golden-triangle-wildlife-tour-8-days","golden-triangle-khajuraho-varanasi-10-days"],
    agra: ["golden-triangle-tour","golden-triangle-wildlife-tour-8-days","golden-triangle-khajuraho-varanasi-10-days"],
    hampi: ["hampi-heritage-trail-5-days"],
    varanasi: ["varanasi-spiritual-experience","golden-triangle-khajuraho-varanasi-10-days"],
    "khajuraho": ["golden-triangle-khajuraho-varanasi-10-days"],
    "bodh-gaya": [],
    sanchi: [],
    konark: [],
    puri: [],
    amritsar: [],
    mumbai: [],
    kolkata: [],
    ahmedabad: [],
    darjeeling: [],
    sikkim: [],
    kollam: ["kollam-backwaters-birding-4-days"],
    varkala: ["varkala-surf-yoga-coast-5-days","kollam-backwaters-birding-4-days"]
  };
  const related = tours.filter((t) => (relatedTourSlugs[d.slug] || []).includes(t.slug));
  const jsonLd = { "@context": "https://schema.org", "@type": "TouristDestination", name: d.name, description: d.intro, touristType: d.idealFor, url: `${site}/destinations/${d.slug}` };
  const breadcrumbJsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site }, { "@type": "ListItem", position: 2, name: "Destinations", item: `${site}/destinations` }, { "@type": "ListItem", position: 3, name: d.name, item: `${site}/destinations/${d.slug}` }] };
  const serviceLinks: Record<string, { title: string; description: string; href: string }[]> = {
    ladakh: [{title:"Tours & Holidays",description:"Plan a high-altitude Ladakh route with acclimatisation and permits checked before confirmation.",href:"/tours"},{title:"Bike Tours India",description:"Ask about a supported Ladakh motorcycle journey with verified vehicles, permits and road support.",href:"/bike-tours"},{title:"Airport Transfers & Transport",description:"Enquire about pre-arranged Leh airport and local transport for your confirmed route.",href:"/transfers"}],
    uttarakhand: [{title:"Tours & Holidays",description:"Explore Rishikesh, Haridwar and Himalayan routes with a practical travel plan.",href:"/tours"},{title:"Wellness Holidays",description:"Explore yoga-led stays and complete wellness programmes with schedules confirmed in writing.",href:"/goa-wellness-retreats"},{title:"Sightseeing & Local Experiences",description:"Ask about guided heritage, riverfront and nature experiences with local arrangements checked in advance.",href:"/sightseeing"}],
    "himachal-pradesh": [{title:"Tours & Holidays",description:"Plan a Himachal road journey with realistic hill-road travel times and seasonal checks.",href:"/tours"},{title:"Bike Tours India",description:"Enquire about motorcycle routes only after vehicle, guide, support and road conditions are verified.",href:"/bike-tours"},{title:"Airport Transfers & Transport",description:"Ask about pre-arranged transfers from practical regional gateways.",href:"/transfers"}],
    "tamil-nadu": [{title:"Tours & Holidays",description:"Connect Chennai, Mahabalipuram, Thanjavur and Madurai in a heritage-focused itinerary.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about temple, architecture, food and cultural visits with local providers checked before confirmation.",href:"/sightseeing"},{title:"Airport Transfers & Transport",description:"Enquire about pre-arranged airport, station and intercity transport.",href:"/transfers"}],
    karnataka: [{title:"Tours & Holidays",description:"Explore Karnataka heritage routes including Hampi, Badami, Aihole and Pattadakal.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about local heritage guiding and cultural experiences.",href:"/sightseeing"},{title:"Airport Transfers & Transport",description:"Enquire about pre-arranged transfers from regional gateways.",href:"/transfers"}],
    "northeast-india": [{title:"Tours & Holidays",description:"Plan a slower Northeast India circuit with permits, road times and local partners checked route by route.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Enquire about community-hosted, nature and cultural experiences with local permissions confirmed.",href:"/sightseeing"},{title:"Airport Transfers & Transport",description:"Ask about pre-arranged regional airport and road transfers.",href:"/transfers"}],
    "andaman-islands": [{title:"Tours & Holidays",description:"Plan an island stay with ferry segments and weather contingencies clearly confirmed.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about certified marine and island experiences, subject to operator and sea conditions.",href:"/sightseeing"},{title:"Airport Transfers & Transport",description:"Enquire about pre-arranged airport, port and hotel transfers.",href:"/transfers"}],
    rajasthan: [{title:"Tours & Holidays",description:"Explore private Rajasthan routes linking historic cities and desert landscapes.",href:"/tours"}],
    jaipur: [{title:"Tours & Holidays",description:"Include Jaipur in a wider Rajasthan or Golden Triangle itinerary.",href:"/tours"},{title:"Sightseeing & local experiences",description:"Explore Amber Fort, Hawa Mahal, City Palace and Jaipur’s historic markets. Local guide arrangements are confirmed on enquiry.",href:"/sightseeing"}],
    jodhpur: [{title:"Tours & Holidays",description:"Add Jodhpur to a private Rajasthan route.",href:"/tours"},{title:"Airport Transfers & Transport",description:"Ask about airport, railway station and hotel pickup or drop-off in Jodhpur.",href:"/transfers"}],
    udaipur: [{title:"Rajasthan tours",description:"Add Udaipur to a private Mewar and Rajasthan journey, or combine it with Jaipur, Jodhpur and Jaisalmer at a comfortable pace.",href:"/tours"},{title:"Udaipur local transport",description:"Enquire about airport, railway station, hotel and sightseeing transfers in Udaipur.",href:"/udaipur-taxi-service"},{title:"Udaipur to Jodhpur",description:"Plan the road journey between Udaipur and Jodhpur with a private transfer and optional stops discussed in advance.",href:"/udaipur-to-jodhpur-taxi"}],
    jaisalmer: [{title:"Tours & Holidays",description:"Include Jaisalmer and the Thar Desert in a private Rajasthan itinerary.",href:"/tours"},{title:"Airport Transfers & Transport",description:"Ask about planned arrival and departure transfers in Jaisalmer.",href:"/transfers"}],
    goa: [{title:"Tours & Holidays",description:"Explore coastal holidays and Goa as part of a wider India itinerary.",href:"/tours"},{title:"Wellness Holidays",description:"Explore complete yoga and wellness programmes with accommodation included where specified.",href:"/goa-wellness-retreats"},{title:"Host a Retreat",description:"Discuss retreat venue and group arrangements in Goa.",href:"/host-a-retreat"}],
    kerala: [{title:"Tours & Holidays",description:"Explore backwaters, hill country, heritage and nature journeys.",href:"/tours"}],
    kashmir: [{title:"Tours & Holidays",description:"Plan a valley journey with dates and local arrangements checked in advance.",href:"/tours"},{title:"Airport Transfers & Transport",description:"Ask about airport pickup and drop-off arrangements in Srinagar for a confirmed itinerary.",href:"/transfers"}],
    delhi: [{title:"Tours & Holidays",description:"Connect Delhi with Agra and Jaipur on a private North India route.",href:"/tours"},{title:"Airport Transfers & Transport",description:"Ask about a pre-arranged Delhi airport pickup or city transfer.",href:"/transfers"}],
    agra: [{title:"Tours & Holidays",description:"Include Agra and the Taj Mahal in a Delhi–Agra–Jaipur journey.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about a planned Taj Mahal and Agra Fort visit.",href:"/sightseeing"}],
    hampi: [{title:"Tours & Holidays",description:"Explore Hampi and consider a wider Karnataka heritage route.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about local heritage guiding and transport arrangements.",href:"/sightseeing"}],
    varanasi: [{title:"Tours & Holidays",description:"Connect Varanasi with Agra, Khajuraho, Bodh Gaya or the Golden Triangle.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about a respectful old-city and riverfront visit.",href:"/sightseeing"}],
    amritsar: [{title:"Tours & Holidays",description:"Add Amritsar to a Punjab and North India cultural itinerary.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about heritage and food experiences.",href:"/sightseeing"}],
    mumbai: [{title:"India tours",description:"Start or finish a western India itinerary in Mumbai.",href:"/tours"},{title:"Airport Transfers & Transport",description:"Ask about pre-arranged airport and city transport.",href:"/transfers"}],
    kolkata: [{title:"Tours & Holidays",description:"Connect Kolkata with Darjeeling and Northeast India.",href:"/tours"},{title:"Sightseeing & Local Experiences",description:"Ask about city heritage and food experiences.",href:"/sightseeing"}],
    ahmedabad: [{title:"Tours & Holidays",description:"Plan Ahmedabad with Kutch and Gujarat heritage destinations.",href:"/tours"}],
    khajuraho: [{title:"Tours & Holidays",description:"Connect Khajuraho with Orchha and Varanasi where transport schedules allow.",href:"/tours"}],
    "bodh-gaya": [{title:"Tours & Holidays",description:"Plan Bodh Gaya, Rajgir, Nalanda, Sarnath and Varanasi.",href:"/tours"}],
    sanchi: [{title:"Tours & Holidays",description:"Add Sanchi to a Bhopal and Bhimbetka itinerary.",href:"/tours"}],
    konark: [{title:"Tours & Holidays",description:"Connect Konark with Puri and Bhubaneswar.",href:"/tours"}],
    puri: [{title:"Tours & Holidays",description:"Combine Puri, Konark and Bhubaneswar in one route.",href:"/tours"}],
    darjeeling: [{title:"Tours & Holidays",description:"Connect Darjeeling with Kalimpong and Sikkim.",href:"/tours"}],
    sikkim: [{title:"Tours & Holidays",description:"Plan a permit-aware Sikkim itinerary with realistic road and acclimatisation time.",href:"/tours"}],
    kollam: [{title:"Tours & Holidays",description:"Ask India Uncharted to arrange birdwatching, Munroe Island canoeing, Ashtamudi cruises and local nature experiences.",href:"/tours"},{title:"Mangrove kayaking and water experiences",description:"Explore guided paddling and backwater activities with a confirmed local provider.",href:"/experiences"},{title:"Airport Transfers & Transport",description:"Arrange a private transfer for a Kollam and South Kerala itinerary.",href:"/transfers"}],
    varkala: [{title:"Varkala beach and surf holidays",description:"Plan a coastal break with surf lessons arranged through a vetted, accredited surf provider.",href:"/tours"},{title:"Yoga and wellness holidays",description:"Explore complete wellness stays and retreat arrangements in Kerala.",href:"/goa-wellness-retreats"},{title:"Kollam backwater extensions",description:"Add Munroe Island, birdwatching and mangrove kayaking to a Varkala stay.",href:"/destinations/kollam"}]
  };
  const availableServices = serviceLinks[d.slug] || [];
  const businessInsight = destinationBusinessInsights[d.slug];
  const heroImage = destinationImageFor(d.slug);
  const getPlaceImage = (name: string) => {
    if (d.slug === "jodhpur") return jodhpurPlaceImages[name];
    const image = destinationImageFor(d.slug);
    return image ? { image, alt: `Destination overview photograph for ${d.name}, India` } : undefined;
  };
  const placeListJsonLd = d.slug === "jodhpur" ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Places to explore in Jodhpur",
    itemListElement: d.places.map((place, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: place.name,
      description: place.detail,
      item: {
        "@type": "TouristAttraction",
        name: place.name,
        address: { "@type": "PostalAddress", addressLocality: "Jodhpur", addressRegion: "Rajasthan", addressCountry: "IN" }
      }
    }))
  } : null;
  return <SiteChrome><main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    {placeListJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeListJsonLd) }} />}
    <nav className="editorial-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#destinations">Destinations</Link><span>/</span><span>{d.name}</span></nav>
    <header
      className={heroImage ? "editorial-hero destination-visual-hero" : "editorial-hero"}
      
      role={heroImage ? "group" : undefined}
      aria-label={heroImage ? `${d.name} destination photography` : undefined}
    >
      {heroImage && <img className="destination-hero-image" src={heroImage} alt={`${d.name} landscape and travel destination in India`} loading="eager" />}
      <div className="destination-hero-copy">
        <div className="eyebrow">DESTINATION GUIDE · {d.region.toUpperCase()}</div>
        <h1>{d.slug === "rajasthan" ? "Rajasthan, beyond the ordinary." : `Discover ${d.name}`}</h1>
        <p>{d.intro}</p>
        <div className="editorial-hero-meta"><span>Suggested time: {d.suggestedDays}</span><span>Best time: {d.bestTime}</span></div>
        <a className="search-btn editorial-cta" href={`/?destination=${encodeURIComponent(d.name)}#enquiry`}>{d.slug === "rajasthan" ? "Design your Rajasthan journey" : `Plan a ${d.name} trip`} <span>→</span></a>
      </div>
    </header>
    {d.slug === "rajasthan" && <section className="rajasthan-photo-story" aria-label="Explore Rajasthan destinations">
      <div className="rajasthan-photo-story-heading"><div><span className="eyebrow dark">FIVE DISTINCT PLACES · ONE REMARKABLE STATE</span><h2>Find your Rajasthan</h2></div><p>Choose the cities, desert landscapes and wildlife experiences that speak to you. We’ll help connect them into one well-paced journey.</p></div>
      <div className="rajasthan-photo-grid">{rajasthanPhotoStory.map((place, index) => <Link href={place.href} className={index === 0 ? "rajasthan-photo-card rajasthan-photo-card-large" : "rajasthan-photo-card"} key={place.name}>
        <img src={place.image} alt={`${place.name} Rajasthan travel experience`} loading={index < 2 ? "eager" : "lazy"}  />
        <span className="rajasthan-photo-card-shade" />
        <span className="rajasthan-photo-card-copy"><small>{place.caption}</small><strong>{place.name}</strong><b>Explore place <span>↗</span></b></span>
      </Link>)}</div>
    </section>}
    <div className="editorial-layout"><article className="editorial-content">
      <section><div className="eyebrow dark">WHY VISIT</div><h2>A region with many ways to travel</h2><p>{d.intro}</p><div className="editorial-chip-list">{d.idealFor.map(x=><span key={x}>{x}</span>)}</div></section>
      <section><div className="eyebrow dark">EXPERIENCES TO LOOK FOR</div><h2>Highlights of {d.name}</h2><ul className="editorial-check-list">{d.highlights.map(x=><li key={x}>{x}</li>)}</ul></section>
      <section><div className="eyebrow dark">PLACES TO EXPLORE</div><h2>Where to go in {d.name}</h2><div className="editorial-place-grid">{d.places.map((p) => { const photo = getPlaceImage(p.name); return <div className={photo ? "editorial-place-card has-image" : "editorial-place-card"} key={p.name}>{photo && <img src={photo.image} alt={photo.alt} loading="lazy" decoding="async"  />}<div><h3>{p.name}</h3><p>{p.detail}</p></div></div>; })}</div></section>
      {availableServices.length>0&&<section><div className="eyebrow dark">SERVICES IN THIS DESTINATION</div><h2>Ways to explore {d.name} with India Uncharted</h2><p>These are the service areas currently associated with this destination. Exact operating arrangements, providers, prices and dates are confirmed individually before booking.</p><div className="editorial-tour-grid">{availableServices.map(service=><Link className="editorial-tour-card editorial-tour-card-visual" href={service.href} key={service.title}><img src={serviceImageFor(service.title, d.slug)} alt={`${service.title} in ${d.name}`} loading="lazy" /><div className="editorial-tour-card-copy"><span>AVAILABLE SERVICE AREA</span><h3>{service.title}</h3><p>{service.description}</p><b>Explore service →</b></div></Link>)}</div></section>}
      {businessInsight&&<section><div className="eyebrow dark">INDIA UNCHARTED · TRIP IDEAS</div><h2>How we can arrange a {d.name} holiday</h2><p>{businessInsight.opportunity}</p><h3>Trip ideas to enquire about</h3><ul className="editorial-check-list">{businessInsight.products.map(x=><li key={x}>{x}</li>)}</ul><h3>Who this destination suits</h3><p>{businessInsight.customers}</p><h3>What we check before confirming</h3><p>{businessInsight.operatingFocus}</p><p>India Uncharted plans and coordinates the booking. The exact itinerary, local delivery partners where used, inclusions, operating dates and price are confirmed in writing before booking.</p></section>}
      <section><div className="eyebrow dark">WHEN TO TRAVEL</div><h2>Best time to visit</h2><p>{d.bestTime}</p></section>
      <section><div className="eyebrow dark">TRAVEL SMART</div><h2>Practical notes before you go</h2><ul className="editorial-check-list">{d.travelNotes.map(x=><li key={x}>{x}</li>)}</ul></section>
      {related.length>0&&<section><div className="eyebrow dark">SUGGESTED ITINERARIES</div><h2>Explore {d.name} tours</h2><div className="editorial-tour-grid">{related.map(t=><Link className="editorial-tour-card editorial-tour-card-visual" href={`/tours/${t.slug}`} key={t.slug}><img src={tourImages[t.slug] || destinationImageFor(d.slug)} alt={`${t.name} travel experience in ${d.name}`} loading="lazy"  /><div className="editorial-tour-card-copy"><span>{t.days} days · {t.category}</span><h3>{t.name}</h3><p>{t.summary}</p><b>View itinerary →</b></div></Link>)}</div></section>}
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
  </main></SiteChrome>;
}
