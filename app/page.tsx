import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass, MapPin, Clock3, ShieldCheck, MessageCircle, CheckCircle2, ChevronDown } from 'lucide-react';
import SiteChrome from './components/SiteChrome';
import HomeEnquiryForm from './components/HomeEnquiryForm';
import { tours } from '../lib/travel-data';
import { blogPosts } from './blog/blog-data';

const site = 'https://indiauncharted.com';
const heroImage = 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2200&q=88';
const destinationImages = [
  { name: 'Rajasthan', href: '/destinations/rajasthan', image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=85', note: 'Forts, desert cities and living heritage' },
  { name: 'Goa', href: '/destinations/goa', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85', note: 'Coastal days, culture and wellness' },
  { name: 'Kerala', href: '/destinations/kerala', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85', note: 'Backwaters, tea hills and food' },
  { name: 'Kashmir', href: '/destinations/kashmir', image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1000&q=85', note: 'Valleys, gardens and mountain scenery' },
  { name: 'Ladakh', href: '/destinations/ladakh', image: 'https://images.unsplash.com/photo-1566837497312-7be7830ae9b1?auto=format&fit=crop&w=1000&q=85', note: 'High-altitude landscapes and monasteries' },
  { name: 'Golden Triangle', href: '/tours/golden-triangle-tour', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=85', note: 'Delhi, Agra and Jaipur' },
];
const featuredSlugs = ['royal-rajasthan-discovery','jaisalmer-desert-discovery-3-days','rajasthan-wildlife-trail-6-days','golden-triangle-tour','goa-coast-and-culture','kerala-backwater-and-hills'];
const featuredTours = featuredSlugs.map((slug) => tours.find((tour) => tour.slug === slug)).filter((tour): tour is (typeof tours)[number] => Boolean(tour));
const journalPosts = blogPosts.slice(0, 3);
const interests = [
  { title: 'Heritage & culture', description: 'Historic cities, architecture, crafts and local food.', href: '/destinations/rajasthan', icon: '01' },
  { title: 'Wellness', description: 'Yoga, Ayurveda and slower stays in Goa.', href: '/goa-wellness-retreats', icon: '02' },
  { title: 'Adventure', description: 'Mountain routes, coastal activities and outdoor journeys.', href: '/tours', icon: '03' },
  { title: 'Wildlife', description: 'Nature-led journeys with permits and operators checked.', href: '/tours/rajasthan-wildlife-trail-6-days', icon: '04' },
  { title: 'Spiritual journeys', description: 'Living traditions, sacred places and thoughtful visits.', href: '/tours/rishikesh-yoga-and-ganges', icon: '05' },
  { title: 'Couples & private travel', description: 'A route shaped around your dates and pace.', href: '/contact', icon: '06' },
];
const faqs = [
  { q: 'Are the journeys private or group tours?', a: 'Most journeys are planned as private trips. Any group departure will show confirmed dates, group size and conditions before it is offered for booking.' },
  { q: 'Can I customise a Rajasthan itinerary?', a: 'Yes. Share the cities you want to visit, your dates, group size and preferred pace. We will review the route and send a written proposal.' },
  { q: 'When is the best time to visit Rajasthan?', a: 'October to March is generally the most comfortable season for sightseeing. April to June is very hot in many areas, and local conditions vary during the monsoon.' },
  { q: 'Are flights and monument tickets included?', a: 'Only services listed in your written quotation are included. Flights, entry tickets, meals, guides and transfers will be itemised so you can see what is covered.' },
  { q: 'Do I need permits for Ladakh or Kashmir?', a: 'Requirements depend on the route, nationality and current local rules. We check applicable permits and travel conditions for the proposed itinerary before confirmation.' },
  { q: 'Do I need to pay when I send an enquiry?', a: 'No. An enquiry is not a booking. We first review your request and provide a written quote. Payment is discussed only if you decide to proceed.' },
];

export const metadata: Metadata = {
  title: 'Private Rajasthan Tours & Goa Wellness Holidays | India Uncharted',
  description: 'Plan private Rajasthan heritage and desert journeys or yoga, Ayurveda and coastal wellness escapes in Goa with India Uncharted.',
  alternates: { canonical: site },
  openGraph: {
    title: 'India Uncharted | Travel differently',
    description: 'Private journeys through Rajasthan and restorative coastal escapes in Goa, planned around the way you want to travel.',
    url: site, siteName: 'India Uncharted', type: 'website', locale: 'en_IN',
    images: [{ url: heroImage, width: 2200, height: 1200, alt: 'Rajasthan landscape in India' }],
  },
  twitter: { card: 'summary_large_image', title: 'India Uncharted | Travel differently', description: 'Private Rajasthan journeys and Goa wellness escapes.', images: [heroImage] },
};

export default function Home() {
  const organizationSchema = { '@context': 'https://schema.org', '@type': 'TravelAgency', name: 'India Uncharted', url: site, description: 'Private Rajasthan heritage journeys and Goa wellness and coastal holidays.', areaServed: { '@type': 'Country', name: 'India' } };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) };

  return (
    <SiteChrome>
      <main className="iu-home">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <section className="iu-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgba(18, 28, 47, .82) 0%, rgba(18, 28, 47, .55) 48%, rgba(18, 28, 47, .12) 100%), url("' + heroImage + '")' }}>
          <div className="iu-container iu-hero-inner">
            <span className="iu-eyebrow iu-eyebrow-light">PRIVATE INDIA JOURNEYS · GOA WELLNESS ESCAPES</span>
            <h1>India, beyond<br/>the expected.</h1>
            <p>Private journeys through Rajasthan and restorative escapes in Goa — planned around the way you want to travel.</p>
            <div className="iu-actions">
              <Link className="iu-button iu-button-primary" href="/tours">Explore journeys <ArrowRight size={17}/></Link>
              <Link className="iu-button iu-button-outline-light" href="/contact">Plan my trip</Link>
            </div>
          </div>
        </section>

        <section className="iu-search-strip" aria-label="Explore travel options">
          <div className="iu-container iu-search-inner">
            <div><span className="iu-eyebrow">START WITH A PLACE</span><strong>Where would you like to go?</strong></div>
            <form className="iu-search-form" action="/contact" method="get"><input type="hidden" name="service" value="India Tours"/><label className="sr-only" htmlFor="home-destination">Choose a destination</label><select id="home-destination" name="destination" defaultValue=""><option value="" disabled>Choose a destination</option><option>Rajasthan</option><option>Goa</option><option>Kerala</option><option>Kashmir</option><option>Ladakh</option><option>Golden Triangle</option></select><button type="submit">Start planning <ArrowRight size={14}/></button></form><div className="iu-search-links">
              <Link href="/destinations/rajasthan">Rajasthan <ArrowRight size={14}/></Link>
              <Link href="/goa-wellness-retreats">Goa wellness <ArrowRight size={14}/></Link>
              <Link href="/destinations">All destinations <ArrowRight size={14}/></Link>
            </div>
          </div>
        </section>

        <section className="iu-trust-strip"><div className="iu-container iu-trust-grid">
          <div><Compass/><span><strong>India-based planning</strong><small>Local coordination for your journey</small></span></div>
          <div><CheckCircle2/><span><strong>Made around your plans</strong><small>Routes shaped to your dates and interests</small></span></div>
          <div><ShieldCheck/><span><strong>Written quote first</strong><small>Clear inclusions before you decide</small></span></div>
          <div><MessageCircle/><span><strong>No payment at enquiry</strong><small>An enquiry is not a booking</small></span></div>
        </div></section>

        <section className="iu-section"><div className="iu-container">
          <div className="iu-section-heading"><div><span className="iu-eyebrow">A FEW GOOD PLACES TO BEGIN</span><h2>Journeys with a sense of place.</h2><p>Start with one of our suggested routes. Each can be reviewed for your dates, travel style and group.</p></div><Link className="iu-text-link" href="/tours">View all tours <ArrowRight size={16}/></Link></div>
          <div className="iu-journey-grid">
            {featuredTours.map((tour, index) => {
              const cardImages = [
                'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=85',
                'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85',
                'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=85',
                'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=85',
                'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85',
                'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85',
              ];
              return <article className="iu-journey-card" key={tour.slug}>
                <Link href={'/tours/' + tour.slug} className="iu-card-image" style={{ backgroundImage: 'url("' + cardImages[index] + '")' }} aria-label={'View ' + tour.name}>
                  <span className="iu-card-tag">{tour.category}</span>
                </Link>
                <div className="iu-card-copy">
                  <div className="iu-card-meta"><span><Clock3 size={14}/>{tour.days} days / {tour.days - 1} nights</span><span><MapPin size={14}/>{tour.region}</span></div>
                  <h3><Link href={'/tours/' + tour.slug}>{tour.name}</Link></h3>
                  <p>{tour.summary}</p>
                  <div className="iu-card-bottom"><span><small>PRICE</small><strong>Tailored quote</strong></span><Link href={'/tours/' + tour.slug}>View journey <ArrowRight size={15}/></Link></div>
                </div>
              </article>;
            })}
            <article className="iu-journey-card iu-wellness-feature"><Link href="/goa-wellness-retreats" className="iu-card-image" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1000&q=85")' }} aria-label="Explore Goa yoga and Ayurveda retreats"><span className="iu-card-tag">GOA · WELLNESS</span></Link><div className="iu-card-copy"><div className="iu-card-meta"><span><MapPin size={14}/>Goa, India</span><span>Yoga · Ayurveda</span></div><h3><Link href="/goa-wellness-retreats">Goa Yoga & Ayurveda Retreats</Link></h3><p>Explore coastal wellness stays and programme options. Treatment suitability and inclusions are confirmed by the retreat provider.</p><div className="iu-card-bottom"><span><small>PRICE</small><strong>Tailored quote</strong></span><Link href="/goa-wellness-retreats">Explore retreats <ArrowRight size={15}/></Link></div></div></article>
          </div>
          <p className="iu-pricing-note">Prices are confirmed in a written quotation after checking your dates, group size, accommodation and included services. No live price or availability is implied.</p>
        </div></section>

        <section className="iu-section iu-section-sand"><div className="iu-container">
          <div className="iu-section-heading"><div><span className="iu-eyebrow">CHOOSE YOUR WAY TO TRAVEL</span><h2>What draws you in?</h2><p>Follow an interest, then build a journey that gives it room.</p></div></div>
          <div className="iu-interest-grid">{interests.map((item) => <Link href={item.href} className="iu-interest-card" key={item.title}><span>{item.icon}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><ArrowRight size={17}/></Link>)}</div>
        </div></section>

        <section className="iu-section"><div className="iu-container">
          <div className="iu-section-heading"><div><span className="iu-eyebrow">EXPLORE BY DESTINATION</span><h2>India is not one kind of journey.</h2><p>Begin with the region that speaks to you. We’ll help you work out the route.</p></div><Link className="iu-text-link" href="/destinations">Explore destinations <ArrowRight size={16}/></Link></div>
          <div className="iu-destination-grid">{destinationImages.map((destination, index) => <Link href={destination.href} className={'iu-destination-card iu-destination-' + (index + 1)} key={destination.name} style={{ backgroundImage: 'linear-gradient(0deg, rgba(19,31,49,.78), rgba(19,31,49,.04) 78%), url("' + destination.image + '")' }}><span>{destination.name}</span><small>{destination.note}</small></Link>)}</div>
        </div></section>

        <section className="iu-section iu-section-indigo"><div className="iu-container">
          <div className="iu-section-heading iu-heading-light"><div><span className="iu-eyebrow iu-eyebrow-light">THE INDIA UNCHARTED APPROACH</span><h2>Good travel starts with clear thinking.</h2><p>We focus on the decisions that make a journey work in the real world.</p></div></div>
          <div className="iu-why-grid">
            <article><span>01</span><h3>Routes that make sense</h3><p>Travel times, season and the pace of each place matter. We plan around them rather than trying to fit everything in.</p></article>
            <article><span>02</span><h3>Clarity before confirmation</h3><p>Your written proposal sets out the route, services and costs so you can understand what you are considering.</p></article>
            <article><span>03</span><h3>Room to make it yours</h3><p>Tell us what interests you, what you would rather skip and how you like to travel. We’ll review what can be arranged.</p></article>
          </div>
        </div></section>

        <section className="iu-section iu-how-section"><div className="iu-container">
          <div className="iu-section-heading"><div><span className="iu-eyebrow">FROM IDEA TO ITINERARY</span><h2>Four clear steps.</h2></div></div>
          <div className="iu-steps">{['Tell us what you have in mind','We review the route and details','You receive a written quote','You decide whether to confirm'].map((step, index) => <div key={step}><span>{index + 1}</span><p>{step}</p></div>)}</div>
          <p className="iu-small-note">Sending an enquiry does not reserve a trip or require payment.</p>
        </div></section>

        <section className="iu-section iu-review-section"><div className="iu-container iu-review-inner">
          <div><span className="iu-eyebrow">TRAVELLER STORIES</span><h2>Real experiences, told by the people who travelled.</h2><p>We only publish traveller feedback with permission. Verified reviews and traveller photographs will appear here once supplied and approved.</p></div>
          <div className="iu-review-placeholder"><span>TRAVELLER FEEDBACK</span><strong>Verified traveller stories will appear here.</strong><small>Only approved reviews and photographs will be published.</small></div>
        </div></section>

        <section className="iu-section"><div className="iu-container">
          <div className="iu-section-heading"><div><span className="iu-eyebrow">THE JOURNAL</span><h2>Useful ideas for travelling in India.</h2><p>Practical guides to help you make informed decisions before you go.</p></div><Link className="iu-text-link" href="/blog">Read the journal <ArrowRight size={16}/></Link></div>
          <div className="iu-journal-grid">{journalPosts.map((post) => <article className="iu-journal-card" key={post.slug}><Link href={'/blog/' + post.slug} className="iu-journal-image" style={{ backgroundImage: 'url("' + post.image + '")' }} aria-label={'Read ' + post.title}/><div><span>{post.category} · {post.readTime}</span><h3><Link href={'/blog/' + post.slug}>{post.title}</Link></h3><p>{post.excerpt}</p><Link className="iu-text-link" href={'/blog/' + post.slug}>Read article <ArrowRight size={15}/></Link></div></article>)}</div>
        </div></section>

        <section className="iu-section iu-section-sand"><div className="iu-container iu-faq-layout">
          <div><span className="iu-eyebrow">BEFORE YOU ENQUIRE</span><h2>A few useful answers.</h2><p>Still unsure? Send us your question and we’ll help you understand the options.</p><Link className="iu-text-link" href="/contact">Contact the team <ArrowRight size={16}/></Link></div>
          <div className="iu-faq-list">{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}<ChevronDown size={17}/></summary><p>{faq.a}</p></details>)}</div>
        </div></section>

        <section className="iu-section iu-enquiry-section" id="enquiry"><div className="iu-container iu-enquiry-layout">
          <div className="iu-enquiry-copy"><span className="iu-eyebrow iu-eyebrow-light">LET’S START WITH YOUR IDEA</span><h2>Where would you like India to take you?</h2><p>Share a few details. We’ll review your plans and come back with practical next steps and a written quote.</p><a className="iu-whatsapp-link" href="https://wa.me/918005967178?text=Hello%20India%20Uncharted%2C%20I%20would%20like%20to%20plan%20a%20trip%20in%20India." target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Chat with us on WhatsApp</a><small>WhatsApp: +91 8005967178</small></div>
          <div className="iu-enquiry-panel"><HomeEnquiryForm/></div>
        </div></section>
      </main>
      <a className="iu-sticky-whatsapp" href="https://wa.me/918005967178?text=Hello%20India%20Uncharted%2C%20I%20would%20like%20to%20plan%20a%20trip%20in%20India." target="_blank" rel="noopener noreferrer" aria-label="Chat with India Uncharted on WhatsApp"><MessageCircle/></a>
    </SiteChrome>
  );
}
