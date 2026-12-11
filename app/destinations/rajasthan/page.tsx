import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Car, Clock3, MapPin } from 'lucide-react';
import SiteChrome from '../../components/SiteChrome';
import HomeEnquiryForm from '../../components/HomeEnquiryForm';
import { destinations, tours } from '../../../lib/travel-data';

const site = 'https://indiauncharted.com';
const region = destinations.find((item) => item.slug === 'rajasthan')!;
const cities = [
  { name: 'Jaipur', slug: 'jaipur', image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=85', note: 'Forts, palace architecture, craft markets and regional food.' },
  { name: 'Jodhpur', slug: 'jodhpur', image: 'https://images.unsplash.com/photo-1598434192043-71111c1c7c48?auto=format&fit=crop&w=900&q=85', note: 'Mehrangarh Fort, blue lanes and Marwari culture.' },
  { name: 'Udaipur', slug: 'udaipur', image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85', note: 'Lake Pichola, historic havelis and lakeside streets.' },
  { name: 'Jaisalmer', slug: 'jaisalmer', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85', note: 'Golden sandstone architecture and the Thar Desert.' },
  { name: 'Pushkar', slug: 'pushkar', image: 'https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=900&q=85', note: 'A lakeside pilgrimage town and distinctive bazaar culture.' },
  { name: 'Bikaner', slug: 'bikaner', image: 'https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=900&q=85', note: 'Desert-edge architecture, forts and regional food.' },
  { name: 'Ranthambore', slug: 'ranthambore', image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=85', note: 'A wildlife extension subject to park permits and safari availability.' },
];
const journeySlugs = ['royal-rajasthan-discovery','jaisalmer-desert-discovery-3-days','rajasthan-wildlife-trail-6-days','ranthambore-wildlife-escape'];
const journeys = journeySlugs.map((slug) => tours.find((tour) => tour.slug === slug)).filter((tour): tour is (typeof tours)[number] => Boolean(tour));
const faqs = [
  { q: 'How many days should I plan for Rajasthan?', a: 'Seven to twelve days is a useful starting point for a route through several major cities. The right duration depends on your arrival and departure points, interests and how much time you want in each place.' },
  { q: 'When is the best time to visit Rajasthan?', a: 'October to March is generally the most comfortable season for sightseeing. April to June is very hot in many areas; monsoon conditions vary by district.' },
  { q: 'Can I combine Jaipur, Jodhpur, Jaisalmer and Udaipur?', a: 'Yes. These cities can be linked in a private road itinerary. Distances are significant, so allow realistic driving time and consider an extra night if you prefer a slower pace.' },
  { q: 'Can I add a wildlife safari?', a: 'Ranthambore can be considered as an extension. Safari permits and park operations are subject to availability, and wildlife sightings are never guaranteed.' },
  { q: 'Are hotels, guides and monument tickets included?', a: 'Only the services itemised in your written quotation are included. Accommodation category, guide arrangements, entry tickets, meals and transport are confirmed for your dates.' },
];

export const metadata: Metadata = {
  title: 'Rajasthan Private Tours & Travel Guide | India Uncharted',
  description: 'Plan a private Rajasthan journey through Jaipur, Jodhpur, Udaipur and Jaisalmer. Explore the best season, route ideas, city guides and tailor-made tours.',
  alternates: { canonical: site + '/destinations/rajasthan' },
  openGraph: {
    title: 'Discover Rajasthan | India Uncharted',
    description: region.intro,
    url: site + '/destinations/rajasthan',
    type: 'article',
    images: [{ url: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1800&q=85', alt: 'Rajasthan fort architecture' }],
  },
};

export default function RajasthanRegionPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'TouristDestination', name: 'Rajasthan', description: region.intro, touristType: region.idealFor, url: site + '/destinations/rajasthan' };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) };

  return <SiteChrome>
    <main className="iu-home iu-region-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}/>
      <nav className="iu-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/destinations">Destinations</Link><span>/</span><span>Rajasthan</span></nav>
      <section className="iu-region-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgba(18,28,47,.82), rgba(18,28,47,.38)), url("https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=2000&q=88")' }}>
        <div className="iu-container">
          <span className="iu-eyebrow iu-eyebrow-light">NORTH-WEST INDIA · DESTINATION GUIDE</span>
          <h1>Rajasthan, at your own pace.</h1>
          <p>Royal cities, desert landscapes and living craft traditions. Link Jaipur’s lively bazaars with Jodhpur’s blue lanes, Udaipur’s lakes and the dunes around Jaisalmer.</p>
          <div className="iu-actions"><Link className="iu-button iu-button-primary" href="/contact?destination=Rajasthan&service=India%20Tours">Plan a Rajasthan trip <ArrowRight size={16}/></Link><Link className="iu-button iu-button-outline-light" href="/tours">Explore Rajasthan tours</Link></div>
        </div>
      </section>

      <section className="iu-region-facts"><div className="iu-container iu-region-facts-grid">
        <div><CalendarDays/><span><small>BEST TIME</small><strong>October to March</strong></span></div>
        <div><Clock3/><span><small>SUGGESTED DURATION</small><strong>7–12 days</strong></span></div>
        <div><Car/><span><small>GETTING AROUND</small><strong>Private car / train</strong></span></div>
        <div><MapPin/><span><small>TRAVEL STYLE</small><strong>Private & tailor-made</strong></span></div>
      </div></section>

      <section className="iu-section"><div className="iu-container iu-region-intro">
        <div><span className="iu-eyebrow">A REGION OF CONTRASTS</span><h2>More than a checklist of forts.</h2></div>
        <div><p>{region.intro}</p><p>Rajasthan works best when you give the distances and the places themselves enough time. Choose a few cities that interest you, then build the route around arrival points, season and the pace you prefer.</p></div>
      </div></section>

      <section className="iu-section iu-section-sand"><div className="iu-container">
        <div className="iu-section-heading"><div><span className="iu-eyebrow">EXPLORE THE REGION</span><h2>Seven places to start with.</h2><p>Each city has its own character. You do not need to fit them all into one trip.</p></div></div>
        <div className="iu-city-grid">{cities.map((city) => <Link href={['jaipur','jodhpur','jaisalmer'].includes(city.slug) ? '/destinations/' + city.slug : '/contact?destination=' + encodeURIComponent(city.name)} className="iu-city-card" key={city.slug} style={{ backgroundImage: 'linear-gradient(0deg,rgba(19,31,49,.82),rgba(19,31,49,.03) 75%),url("' + city.image + '")' }}><span>{city.name}</span><small>{city.note}</small><b>Explore place <ArrowRight size={14}/></b></Link>)}</div>
      </div></section>

      <section className="iu-section"><div className="iu-container">
        <div className="iu-section-heading"><div><span className="iu-eyebrow">SUGGESTED PRIVATE JOURNEYS</span><h2>Routes through Rajasthan.</h2><p>These existing itinerary pages are starting points. Final route, services and price are checked for your dates.</p></div><Link className="iu-text-link" href="/tours">View all tours <ArrowRight size={16}/></Link></div>
        <div className="iu-journey-grid">{journeys.map((tour, index) => {
          const photos = [
            'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=85',
            'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85',
            'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=85',
            'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=85',
          ];
          return <article className="iu-journey-card" key={tour.slug}><Link href={'/tours/' + tour.slug} className="iu-card-image" style={{ backgroundImage: 'url("' + photos[index] + '")' }} aria-label={'View ' + tour.name}/><div className="iu-card-copy"><div className="iu-card-meta"><span><Clock3 size={14}/>{tour.days} days / {tour.days - 1} nights</span><span><MapPin size={14}/>{tour.region}</span></div><h3><Link href={'/tours/' + tour.slug}>{tour.name}</Link></h3><p>{tour.summary}</p><div className="iu-card-bottom"><span><small>PRICE</small><strong>Tailored quote</strong></span><Link href={'/tours/' + tour.slug}>View itinerary <ArrowRight size={15}/></Link></div></div></article>;
        })}</div>
        <p className="iu-pricing-note">No live prices or departures are implied. The written quote will state the accommodation basis, transport, guide services, inclusions, exclusions and applicable taxes.</p>
      </div></section>

      <section className="iu-section iu-section-indigo"><div className="iu-container iu-region-practical">
        <div><span className="iu-eyebrow iu-eyebrow-light">PLAN WITH THE DETAILS IN MIND</span><h2>Good to know before you go.</h2><p>Rajasthan is a large state. A comfortable itinerary needs realistic road times and seasonal planning.</p></div>
        <div className="iu-region-tip-grid">
          <article><h3>Best season</h3><p>October to March is generally more comfortable for sightseeing. Summer heat can be intense, particularly inland.</p></article>
          <article><h3>Getting around</h3><p>Private road travel offers flexibility between cities. Train connections may suit selected routes; check schedules before fixing the itinerary.</p></article>
          <article><h3>Desert and wildlife</h3><p>Desert camp standards and safari access vary. Confirm operator, facilities, permits and seasonal conditions before booking.</p></article>
          <article><h3>Monuments and guides</h3><p>Opening hours, ticketing, guide availability and special closures should be reconfirmed close to travel.</p></article>
        </div>
      </div></section>

      <section className="iu-section iu-section-sand"><div className="iu-container iu-faq-layout">
        <div><span className="iu-eyebrow">RAJASTHAN QUESTIONS</span><h2>Before you plan.</h2><p>Tell us what you want to see and we can help work out a realistic route.</p><Link className="iu-text-link" href="/contact?destination=Rajasthan">Ask about Rajasthan <ArrowRight size={15}/></Link></div>
        <div className="iu-faq-list">{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}<ArrowRight size={15}/></summary><p>{faq.a}</p></details>)}</div>
      </div></section>

      <section className="iu-section iu-enquiry-section"><div className="iu-container iu-enquiry-layout">
        <div className="iu-enquiry-copy"><span className="iu-eyebrow iu-eyebrow-light">MAKE IT YOUR RAJASTHAN</span><h2>Start with the places you want to see.</h2><p>Share your travel window, group size and the cities that interest you. We’ll review the route and send a written proposal.</p><a className="iu-whatsapp-link" href="https://wa.me/918005967178?text=Hello%20India%20Uncharted%2C%20I%20would%20like%20to%20plan%20a%20Rajasthan%20trip." target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></div>
        <div className="iu-enquiry-panel"><HomeEnquiryForm defaultDestination="Rajasthan"/></div>
      </div></section>
    </main>
  </SiteChrome>;
}
