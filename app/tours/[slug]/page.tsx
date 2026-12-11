import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, MapPin, Users } from 'lucide-react';
import { tours } from '../../../lib/travel-data';
import { experiences } from '../../../lib/experience-data';
import SiteChrome from '../../components/SiteChrome';
import HomeEnquiryForm from '../../components/HomeEnquiryForm';
import TourRouteMap from '../../components/tour-route-map';

const site = 'https://indiauncharted.com';
const tourHeroImages: Record<string, string> = {
  rajasthan: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1800&q=85',
  jaipur: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1800&q=85',
  jodhpur: 'https://images.unsplash.com/photo-1598434192043-71111c1c7c48?auto=format&fit=crop&w=1800&q=85',
  jaisalmer: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1800&q=85',
  udaipur: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1800&q=85',
  goa: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1800&q=85',
  kerala: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=85',
  kashmir: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1800&q=85',
  ladakh: 'https://images.unsplash.com/photo-1566837497312-7be7830ae9b1?auto=format&fit=crop&w=1800&q=85',
  varanasi: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1800&q=85',
};
function getHeroImage(region: string) {
  const text = region.toLowerCase();
  if (text.includes('ranthambore') || text.includes('sawai madhopur')) return undefined;
  const key = Object.keys(tourHeroImages).find((place) => text.includes(place));
  return key ? tourHeroImages[key] : undefined;
}

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = tours.find((item) => item.slug === slug);
  if (!tour) return {};
  const image = getHeroImage(tour.region);
  return {
    title: tour.name + ' – ' + tour.days + '-Day Private Journey',
    description: (tour.summary + ' Explore the route, itinerary, inclusions and practical notes, then request a tailored written quote.').slice(0, 160),
    alternates: { canonical: site + '/tours/' + tour.slug },
    openGraph: {
      title: tour.name + ' | India Uncharted',
      description: tour.summary,
      url: site + '/tours/' + tour.slug,
      type: 'article',
      ...(image ? { images: [{ url: image, alt: tour.name + ' in ' + tour.region }] } : {}),
    },
  };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find((item) => item.slug === slug);
  if (!tour) notFound();
  const heroImage = getHeroImage(tour.region);
  const relatedExperiences = experiences.filter((item) => tour.region.toLowerCase().includes(item.region.toLowerCase()) || item.region.toLowerCase().includes(tour.region.toLowerCase())).slice(0, 3);
  const contactHref = '/contact?destination=' + encodeURIComponent(tour.region) + '&package=' + encodeURIComponent(tour.name) + '&service=India%20Tours';
  const touristTripSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.name,
    description: tour.summary,
    touristType: tour.bestFor,
    itinerary: tour.itinerary.map((day) => ({ '@type': 'TouristAttraction', name: day.title, description: day.description })),
    url: site + '/tours/' + tour.slug,
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site },
      { '@type': 'ListItem', position: 2, name: 'Tours', item: site + '/tours' },
      { '@type': 'ListItem', position: 3, name: tour.name, item: site + '/tours/' + tour.slug },
    ],
  };
  const faq = [
    { q: 'Can I customise this journey?', a: 'Yes. Share your travel dates, group size, accommodation preference and interests. We will review the route and confirm what can be adjusted in a written proposal.' },
    { q: 'What is included in the price?', a: 'The final written quotation itemises accommodation, transport, guides, meals, entry tickets and activities where applicable. Only the services listed in that quotation are included.' },
    { q: 'Is the displayed price fixed?', a: 'There is no live price on this page. The quote is prepared after checking your dates, group size, accommodation category, supplier availability, taxes and selected services.' },
    { q: 'Are flights included?', a: 'International and domestic flights are excluded unless they are specifically listed in your written quotation.' },
    { q: 'When is the trip confirmed?', a: 'An enquiry is not a booking. The trip is confirmed only after the itinerary, supplier availability, final price, payment terms and cancellation conditions are agreed in writing.' },
  ];

  return <SiteChrome>
    <main className="iu-home iu-trip-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(touristTripSchema) }}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}/>
      <nav className="iu-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/tours">Tours</Link><span>/</span><span>{tour.name}</span></nav>

      <section className="iu-trip-hero" style={heroImage ? { backgroundImage: 'linear-gradient(90deg,rgba(18,28,47,.86),rgba(18,28,47,.36)),url("' + heroImage + '")' } : undefined}>
        <div className="iu-container">
          <span className="iu-eyebrow iu-eyebrow-light">{tour.category.toUpperCase()} · PRIVATE JOURNEY</span>
          <h1>{tour.name}</h1>
          <p>{tour.summary}</p>
          <div className="iu-trip-hero-facts"><span><Clock3 size={15}/>{tour.days} days / {tour.days - 1} nights</span><span><MapPin size={15}/>{tour.region}</span><span><Users size={15}/>Private / group size by confirmation</span></div>
          <div className="iu-trip-hero-actions"><Link className="iu-button iu-button-primary" href="#trip-enquiry">Enquire about this journey <ArrowRight size={16}/></Link><span>Tailored quote · no payment at enquiry</span></div>
        </div>
      </section>

      <section className="iu-trip-facts"><div className="iu-container iu-trip-facts-grid">
        <div><Clock3/><span><small>DURATION</small><strong>{tour.days} days / {tour.days - 1} nights</strong></span></div>
        <div><CalendarDays/><span><small>BEST SEASON</small><strong>Confirm for your travel dates</strong></span></div>
        <div><MapPin/><span><small>TRAVEL PACE</small><strong>Discussed in your itinerary</strong></span></div>
        <div><Users/><span><small>GROUP SIZE</small><strong>Private / by enquiry</strong></span></div>
      </div></section>

      <div className="iu-container iu-trip-layout">
        <article className="iu-trip-main">
          <section className="iu-trip-content-section"><span className="iu-eyebrow">ABOUT THE JOURNEY</span><h2>What this trip is about.</h2><p>{tour.summary}</p><p>The route below is a planning outline. The final order, timings, overnight stays, guides, transport and activities are checked for your travel dates and set out in your written proposal.</p></section>

          <section className="iu-trip-content-section"><span className="iu-eyebrow">WHO IT SUITS</span><h2>Made for travellers who enjoy…</h2><div className="iu-trip-tags">{tour.bestFor.map((item) => <span key={item}>{item}</span>)}</div><h3>Highlights</h3><ul className="iu-trip-checklist">{tour.highlights.map((item) => <li key={item}><CheckCircle2 size={17}/>{item}</li>)}</ul></section>

          <section className="iu-trip-content-section"><span className="iu-eyebrow">THE ROUTE</span><h2>Your journey, day by day.</h2><div className="iu-trip-itinerary">{tour.itinerary.map((day, index) => <details key={day.day} open={index === 0}><summary><span>{String(index + 1).padStart(2, '0')}</span><strong>{day.day} · {day.title}</strong><ArrowRight size={16}/></summary><p>{day.description}</p></details>)}</div></section>

          <section className="iu-trip-content-section"><span className="iu-eyebrow">SEE HOW THE ROUTE CONNECTS</span><h2>Route overview.</h2><TourRouteMap stops={tour.region.split('·').map((stop) => stop.trim()).filter(Boolean)}/><p className="iu-trip-note">This is an indicative route overview. Final stop order, overnight stays and road connections are confirmed in your personalised itinerary.</p></section>

          <section className="iu-trip-content-section"><span className="iu-eyebrow">CLEAR BEFORE YOU CONFIRM</span><h2>What is included.</h2><div className="iu-inclusions-grid"><div><h3>Included where itemised</h3><ul className="iu-trip-checklist">{tour.included.map((item) => <li key={item}><CheckCircle2 size={16}/>{item}</li>)}</ul></div><div><h3>Not included unless stated</h3><ul className="iu-trip-exclusions">{tour.excluded.map((item) => <li key={item}>{item}</li>)}</ul></div></div></section>

          <section className="iu-trip-content-section"><span className="iu-eyebrow">STAYS AND LOCAL SUPPORT</span><h2>Accommodation and guides.</h2><p>Specific hotel names, room categories, guide arrangements and local activity providers are confirmed against availability and included in your written quote. We do not promise a particular property or guide until it has been checked for your dates.</p></section>

          <section className="iu-trip-content-section"><span className="iu-eyebrow">PRACTICAL NOTES</span><h2>Good to know.</h2><ul className="iu-trip-checklist">{tour.notes.map((item) => <li key={item}><CheckCircle2 size={16}/>{item}</li>)}</ul></section>

          {relatedExperiences.length > 0 && <section className="iu-trip-content-section"><span className="iu-eyebrow">ADD A LOCAL EXPERIENCE</span><h2>Make more of your route.</h2><div className="iu-related-experiences">{relatedExperiences.map((item) => <Link href={'/experiences/' + item.slug} key={item.slug}><img src={item.image} alt={item.title} loading="lazy"/><span><strong>{item.title}</strong><small>{item.destination} · {item.duration}</small></span><ArrowRight size={15}/></Link>)}</div></section>}

          <section className="iu-trip-content-section iu-trip-faq"><span className="iu-eyebrow">QUESTIONS BEFORE YOU TRAVEL</span><h2>Frequently asked questions.</h2>{faq.map((item) => <details key={item.q}><summary>{item.q}<ArrowRight size={15}/></summary><p>{item.a}</p></details>)}</section>
        </article>

        <aside className="iu-trip-sidebar">
          <div className="iu-trip-price-card"><span className="iu-eyebrow">PLAN THIS JOURNEY</span><strong>Tailored quote</strong><p>Final price depends on dates, group size, accommodation category and confirmed services.</p><Link className="iu-button iu-button-primary" href="#trip-enquiry">Enquire now <ArrowRight size={15}/></Link><small>An enquiry is not a booking. No payment is required at this stage.</small></div>
          <div className="iu-trip-trust-card"><strong>What happens next?</strong><ol><li>Tell us your dates and group size.</li><li>We check route and supplier availability.</li><li>You receive a written quote.</li><li>You decide whether to confirm.</li></ol></div>
          <Link className="iu-trip-back-link" href="/destinations/rajasthan">Explore Rajasthan <ArrowRight size={15}/></Link>
        </aside>
      </div>

      <section className="iu-section iu-enquiry-section" id="trip-enquiry"><div className="iu-container iu-enquiry-layout">
        <div className="iu-enquiry-copy"><span className="iu-eyebrow iu-eyebrow-light">MAKE THIS JOURNEY YOURS</span><h2>Let's plan the details.</h2><p>Share your travel window and group size. We’ll review the route and send a written proposal for your dates.</p><a className="iu-whatsapp-link" href={'https://wa.me/918005967178?text=Hello%20India%20Uncharted%2C%20I%20am%20interested%20in%20' + encodeURIComponent(tour.name)} target="_blank" rel="noopener noreferrer">Ask about this trip on WhatsApp</a></div>
        <div className="iu-enquiry-panel"><HomeEnquiryForm defaultDestination={tour.region} defaultTrip={tour.name}/></div>
      </div></section>

      <div className="iu-mobile-enquire"><span>Tailored quote</span><Link href="#trip-enquiry">Enquire <ArrowRight size={15}/></Link></div>
    </main>
  </SiteChrome>;
}
