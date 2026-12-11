'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Check, ChevronDown, Compass, MapPin, Menu, MessageCircle, ShieldCheck, Users, X } from 'lucide-react';

const photo = {
  hero: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2200&q=88',
  jaipur: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=82',
  jodhpur: 'https://images.unsplash.com/photo-1598434192043-71111c1c7c48?auto=format&fit=crop&w=1000&q=82',
  udaipur: 'https://images.unsplash.com/photo-1606293926075-69a00db073a3?auto=format&fit=crop&w=1000&q=82',
  jaisalmer: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=82',
  goa: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=82',
  kerala: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=82',
  kashmir: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1000&q=82',
};

const journeys = [
  { title: 'Royal Rajasthan Discovery', region: 'Rajasthan', duration: '9 days', route: 'Jaipur · Jodhpur · Jaisalmer · Udaipur', image: photo.jaipur, href: '/tours/royal-rajasthan-discovery', type: 'Private heritage journey' },
  { title: 'Jaisalmer Desert Discovery', region: 'Rajasthan', duration: '3 days', route: 'Jaisalmer · Thar Desert', image: photo.jaisalmer, href: '/tours/jaisalmer-desert-discovery-3-days', type: 'Desert and culture' },
  { title: 'Golden Triangle India Tour', region: 'North India', duration: '6 days', route: 'Delhi · Agra · Jaipur', image: photo.jaipur, href: '/tours/golden-triangle-tour', type: 'First-time India journey' },
  { title: 'Kerala Backwater & Hills', region: 'Kerala', duration: '8 days', route: 'Kochi · Munnar · Backwaters', image: photo.kerala, href: '/tours/kerala-backwater-and-hills', type: 'Nature and culture' },
  { title: 'Yoga & Ayurveda Holiday', region: 'Goa', duration: '5 nights / 6 days', route: 'Yoga · Ayurveda · Coast', image: photo.goa, href: '/goa-wellness-retreats/yoga-ayurveda-holiday-goa', type: 'Wellness escape' },
  { title: 'Alpa Viram Retreat, Goa', region: 'Goa', duration: 'Tailored stays', route: 'Yoga · Ayurveda · Mandrem', image: photo.goa, href: '/alpa-viram-retreat-goa', type: 'Retreat stay' },
];

const destinations = [
  { name: 'Rajasthan', note: 'Forts, desert cities and living heritage', image: photo.jaisalmer, href: '/destinations/rajasthan' },
  { name: 'Goa', note: 'Wellness, beaches and coastal culture', image: photo.goa, href: '/destinations/goa' },
  { name: 'Kerala', note: 'Backwaters, hills and food traditions', image: photo.kerala, href: '/destinations/kerala' },
  { name: 'Kashmir', note: 'Mountain landscapes and valley journeys', image: photo.kashmir, href: '/destinations/kashmir' },
  { name: 'Jaipur', note: 'Palaces, craft and the Pink City', image: photo.jaipur, href: '/destinations/jaipur' },
  { name: 'Jodhpur', note: 'The Blue City and the Thar edge', image: photo.jodhpur, href: '/destinations/jodhpur' },
];

const interests = [
  { title: 'Heritage & culture', detail: 'Historic cities, architecture and local traditions', href: '/tours?interest=heritage' },
  { title: 'Wellness', detail: 'Yoga, Ayurveda and slower coastal stays', href: '/goa-wellness-retreats' },
  { title: 'Adventure', detail: 'Outdoor journeys and mountain landscapes', href: '/tours?interest=adventure' },
  { title: 'Wildlife', detail: 'Nature reserves and guided safari experiences', href: '/tours?interest=wildlife' },
  { title: 'Spiritual journeys', detail: 'Sacred places and living traditions', href: '/tours?interest=spiritual' },
  { title: 'Couples & private travel', detail: 'A route shaped around your time together', href: '/custom-travel' },
];

const faqs = [
  ['Are your tours private or group departures?', 'Our main focus is private and tailor-made journeys. Any small-group departure will show confirmed dates, route, group size and price before it is promoted as available.'],
  ['Can I customise a Rajasthan itinerary?', 'Yes. You can share your preferred cities, dates, pace and interests. We will review the request and send a written proposal.'],
  ['What is included in the tour price?', 'The written itinerary and quote will list accommodation, transport, guides, meals, activities, taxes and exclusions that apply to your specific journey.'],
  ['Do I need to pay when I send an enquiry?', 'No. An enquiry is not a booking. There is no payment at the enquiry stage. Payment and cancellation terms are shared with the written proposal.'],
  ['Are Ayurveda treatments suitable for everyone?', 'No single treatment is suitable for everyone. Ayurveda and Panchakarma programmes require an individual assessment by a qualified practitioner, who determines suitability and treatment.'],
  ['Can you help with permits and practical travel information?', 'We can outline practical requirements for your route. Permit, entry and safety rules—particularly for Ladakh and Kashmir—must be checked against current official guidance before travel.'],
];

function EnquiryForm() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [contact, setContact] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [budget, setBudget] = useState('');
  const [form, setForm] = useState({ name: '', destination: '', date: '', travellers: '2', message: '' });
  const update = (key: keyof typeof form, value: string) => setForm(current => ({ ...current, [key]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const isEmail = contact.includes('@');
    const payload = {
      name: form.name,
      email: isEmail ? contact : '',
      phone: isEmail ? '' : contact,
      destination: form.destination,
      date: form.date,
      travellers: form.travellers,
      message: form.message,
      budget: budget ? currency + ' ' + budget : '',
      interests: 'Homepage enquiry',
      service: /goa|ayurveda|yoga|wellness/i.test(form.destination) ? 'Goa Wellness Holidays' : 'India Tours',
      website: '',
    };
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'We could not submit your enquiry. Please try again.');
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (sent) return <div className="iu-success" role="status"><Check size={22}/><div><strong>Thank you. Your enquiry has been received.</strong><p>Our team will review your details and respond. This is an enquiry, not a confirmed booking.</p></div></div>;

  return <form className="iu-form" onSubmit={submit}>
    <label>Name<input required autoComplete="name" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name"/></label>
    <label>WhatsApp number or email<input required value={contact} onChange={e => setContact(e.target.value)} placeholder="How should we contact you?"/></label>
    <label>Destination or trip<input required value={form.destination} onChange={e => update('destination', e.target.value)} placeholder="e.g. Rajasthan, Goa or a specific tour"/></label>
    <div className="iu-form-row">
      <label>Travel date<input type="date" min={new Date().toISOString().slice(0,10)} value={form.date} onChange={e => update('date', e.target.value)}/></label>
      <label>Travellers<select value={form.travellers} onChange={e => update('travellers', e.target.value)}>{['1','2','3','4','5','6','7','8','9','10+'].map(n => <option key={n}>{n}</option>)}</select></label>
    </div>
    <label>Message<textarea rows={3} value={form.message} onChange={e => update('message', e.target.value)} placeholder="What would you like to experience?"/></label>
    <div className="iu-form-row iu-budget">
      <label>Optional budget<input value={budget} onChange={e => setBudget(e.target.value)} placeholder="Amount per person"/></label>
      <label>Currency<select value={currency} onChange={e => setCurrency(e.target.value)}><option>INR</option><option>USD</option><option>GBP</option><option>EUR</option></select></label>
    </div>
    <button className="iu-button iu-button-primary" type="submit" disabled={busy}>{busy ? 'Sending enquiry…' : 'Send enquiry'} <ArrowRight size={17}/></button>
    {error && <p className="iu-form-error" role="alert">{error}</p>}
    <p className="iu-form-note">An enquiry is not a booking. No payment is required at this stage. We will review your request and send a written quote.</p>
  </form>;
}

export default function HomePageV2() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className="iu-home">
    <header className="iu-header">
      <Link href="/" className="iu-brand" aria-label="India Uncharted home"><span className="iu-brand-mark"><Compass size={24}/></span><span><strong>INDIA UNCHARTED</strong><small>TRAVEL DIFFERENTLY</small></span></Link>
      <nav className={menuOpen ? 'iu-nav is-open' : 'iu-nav'} aria-label="Main navigation">
        <Link href="/destinations" onClick={() => setMenuOpen(false)}>Destinations</Link>
        <Link href="/tours" onClick={() => setMenuOpen(false)}>Tours</Link>
        <Link href="/goa-wellness-retreats" onClick={() => setMenuOpen(false)}>Wellness Retreats</Link>
        <Link href="/experiences" onClick={() => setMenuOpen(false)}>Experiences</Link>
        <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
      </nav>
      <Link href="/contact" className="iu-button iu-button-primary iu-header-cta">Plan my trip <ArrowRight size={15}/></Link>
      <button className="iu-menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="iu-hero" style={{backgroundImage: 'linear-gradient(90deg, rgba(18,28,47,.82) 0%, rgba(18,28,47,.55) 52%, rgba(18,28,47,.12) 100%), url(' + photo.hero + ')'}}>
      <div className="iu-hero-inner">
        <p className="iu-eyebrow iu-eyebrow-light">PRIVATE JOURNEYS · RAJASTHAN · GOA WELLNESS</p>
        <h1>India, beyond<br/><em>the expected.</em></h1>
        <p className="iu-hero-copy">Private journeys through Rajasthan and restorative escapes in Goa, planned around the way you want to travel.</p>
        <div className="iu-hero-actions"><Link href="/tours" className="iu-button iu-button-primary">Explore journeys <ArrowRight size={17}/></Link><Link href="/contact" className="iu-button iu-button-outline-light">Plan my trip</Link></div>
      </div>
      <form className="iu-search" action="/contact" method="get">
        <div><label htmlFor="iu-search-destination">Where would you like to go?</label><select id="iu-search-destination" name="destination" defaultValue=""><option value="" disabled>Choose a destination</option><option>Rajasthan</option><option>Goa</option><option>Kerala</option><option>Kashmir</option><option>Golden Triangle</option></select></div>
        <div><label htmlFor="iu-search-date">When would you like to travel?</label><input id="iu-search-date" name="date" type="month"/></div>
        <div><label htmlFor="iu-search-travellers">Travellers</label><select id="iu-search-travellers" name="travellers" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select></div>
        <button type="submit" className="iu-button iu-button-primary">Find journeys <ArrowRight size={16}/></button>
      </form>
    </section>

    <section className="iu-trust" aria-label="How we work">
      <div><MapPin/><span><strong>India-based planning</strong><small>Local coordination for your route</small></span></div>
      <div><ShieldCheck/><span><strong>Written proposals</strong><small>Inclusions and costs set out clearly</small></span></div>
      <div><Check/><span><strong>No payment at enquiry</strong><small>Decide after reviewing your quote</small></span></div>
      <div><Users/><span><strong>Private by design</strong><small>Plans shaped around your group</small></span></div>
    </section>

    <section className="iu-section iu-featured" id="featured-journeys">
      <div className="iu-section-heading"><div><p className="iu-eyebrow">A GOOD PLACE TO BEGIN</p><h2>Journeys worth taking.</h2><p>Start with a considered route, then make it your own.</p></div><Link href="/tours" className="iu-text-link">Explore all tours <ArrowRight size={16}/></Link></div>
      <div className="iu-journey-grid">{journeys.map((journey) => <article className="iu-journey-card" key={journey.title}>
        <Link href={journey.href} className="iu-card-image" style={{backgroundImage: 'linear-gradient(0deg,rgba(20,29,43,.22),transparent 55%),url(' + journey.image + ')'}} aria-label={'View ' + journey.title}/>
        <div className="iu-card-body"><p className="iu-card-kicker">{journey.region} · {journey.type}</p><h3><Link href={journey.href}>{journey.title}</Link></h3><p className="iu-card-route">{journey.route}</p><div className="iu-card-bottom"><span><CalendarDays size={15}/>{journey.duration}</span><span className="iu-price-placeholder">[PRICE TO CONFIRM]</span></div><Link className="iu-card-link" href={journey.href}>View journey <ArrowRight size={15}/></Link></div>
      </article>)}</div>
      <p className="iu-price-note">Prices will be added after seasonal costing and inclusions are verified. Each written quote will state its currency, per-person basis and room-sharing assumptions.</p>
    </section>

    <section className="iu-section iu-interests">
      <div className="iu-section-heading"><div><p className="iu-eyebrow">TRAVEL YOUR WAY</p><h2>What draws you to India?</h2><p>Choose the kind of experience you want to build around.</p></div></div>
      <div className="iu-interest-grid">{interests.map((item, index) => <Link href={item.href} className="iu-interest-card" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p><ArrowRight size={18}/></Link>)}</div>
    </section>

    <section className="iu-section iu-destinations">
      <div className="iu-section-heading"><div><p className="iu-eyebrow">PLACES TO BEGIN</p><h2>Explore India, one region at a time.</h2><p>Start with our core regions, then follow the route that feels right.</p></div><Link href="/destinations" className="iu-text-link">All destinations <ArrowRight size={16}/></Link></div>
      <div className="iu-destination-grid">{destinations.map((place, index) => <Link href={place.href} key={place.name} className={'iu-destination-card ' + (index === 0 ? 'is-large' : '')} style={{backgroundImage:'linear-gradient(0deg,rgba(20,29,43,.78),rgba(20,29,43,.03) 78%),url(' + place.image + ')'}}><span>{place.name}</span><small>{place.note}</small></Link>)}</div>
    </section>

    <section className="iu-why">
      <div className="iu-why-photo" style={{backgroundImage:'linear-gradient(0deg,rgba(20,29,43,.15),rgba(20,29,43,.05)),url(' + photo.jodhpur + ')'}} role="img" aria-label="Historic architecture in India"/>
      <div className="iu-why-copy"><p className="iu-eyebrow iu-eyebrow-light">THE INDIA UNCHARTED APPROACH</p><h2>Travel with a plan.<br/><em>Leave room for discovery.</em></h2><div className="iu-why-point"><strong>01 · Built around your route</strong><p>Choose the places that matter to you. We shape the sequence, pace and travel days around your dates.</p></div><div className="iu-why-point"><strong>02 · Clear before you confirm</strong><p>Your written proposal sets out the itinerary, inclusions, exclusions and price before you decide.</p></div><div className="iu-why-point"><strong>03 · Practical local coordination</strong><p>Get help thinking through transfers, travel times and the details that make a route workable.</p></div><Link href="/about" className="iu-button iu-button-outline-light">More about us <ArrowRight size={16}/></Link></div>
    </section>

    <section className="iu-section iu-process">
      <div className="iu-section-heading iu-center"><div><p className="iu-eyebrow">A CLEARER WAY TO PLAN</p><h2>From first idea to your journey.</h2><p>No pressure to book. Just a clear next step.</p></div></div>
      <div className="iu-process-grid"><article><span>01</span><h3>Tell us what you have in mind</h3><p>Share destinations, dates, group size and the experiences that interest you.</p></article><article><span>02</span><h3>We review the details</h3><p>We consider route, season, travel time and the services you need.</p></article><article><span>03</span><h3>Receive a written quote</h3><p>Review the proposed itinerary, inclusions, exclusions and price.</p></article><article><span>04</span><h3>Decide when ready</h3><p>Only proceed when the details and terms work for you.</p></article></div>
    </section>

    <section className="iu-section iu-reviews">
      <div className="iu-review-panel"><p className="iu-eyebrow">TRAVELLER STORIES</p><h2>Real journeys.<br/>Real words.</h2><p>We will feature traveller feedback here once reviews, names, locations and image permissions have been verified.</p><span className="iu-placeholder-label">[PLACEHOLDER: Approved traveller reviews and photographs]</span></div>
      <div className="iu-review-note"><MessageCircle size={30}/><h3>Have you travelled with us?</h3><p>Your feedback helps future travellers understand what to expect.</p><Link href="/contact" className="iu-text-link">Get in touch <ArrowRight size={16}/></Link></div>
    </section>

    <section className="iu-section iu-journal">
      <div className="iu-section-heading"><div><p className="iu-eyebrow">NOTES FROM THE ROAD</p><h2>Ideas for travelling well.</h2><p>Practical inspiration for planning a more considered India journey.</p></div><Link href="/blog" className="iu-text-link">Read the journal <ArrowRight size={16}/></Link></div>
      <div className="iu-journal-grid"><Link href="/blog" className="iu-journal-card"><span>RAJASTHAN</span><h3>How to plan a first journey through Rajasthan</h3><p>Choosing cities, travel times and the right pace.</p><ArrowRight size={17}/></Link><Link href="/blog" className="iu-journal-card"><span>GOA WELLNESS</span><h3>Choosing a yoga and Ayurveda stay in Goa</h3><p>Questions to ask about programmes, practitioners and inclusions.</p><ArrowRight size={17}/></Link><Link href="/blog" className="iu-journal-card"><span>TRAVEL PRACTICALITIES</span><h3>What to check before travelling in the Himalaya</h3><p>Season, altitude, permits and route conditions.</p><ArrowRight size={17}/></Link></div>
    </section>

    <section className="iu-section iu-faq">
      <div className="iu-section-heading"><div><p className="iu-eyebrow">GOOD TO KNOW</p><h2>Questions, answered.</h2></div></div>
      <div className="iu-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18}/></summary><p>{answer}</p></details>)}</div>
    </section>

    <section className="iu-enquiry" id="plan-your-trip">
      <div className="iu-enquiry-copy"><p className="iu-eyebrow iu-eyebrow-light">START A CONVERSATION</p><h2>Let's plan an India journey that feels like yours.</h2><p>Tell us where you would like to go, when you hope to travel and who is coming with you. We will take it from there.</p><a className="iu-whatsapp-link" href="https://wa.me/918005967178" target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Prefer WhatsApp? Message our team</a><small>[PLACEHOLDER: Confirm public WhatsApp number before launch.]</small></div>
      <div className="iu-enquiry-form"><EnquiryForm/></div>
    </section>

    <footer className="iu-footer">
      <div className="iu-footer-main"><div className="iu-footer-brand"><Link href="/" className="iu-brand iu-brand-footer"><span className="iu-brand-mark"><Compass size={24}/></span><span><strong>INDIA UNCHARTED</strong><small>TRAVEL DIFFERENTLY</small></span></Link><p>Private journeys through Rajasthan and restorative escapes in Goa. India, beyond the expected.</p><p className="iu-footer-placeholder">[PLACEHOLDER: Registered business name, public address and domain email]</p></div><div><strong>Explore</strong><Link href="/destinations">Destinations</Link><Link href="/tours">Tours</Link><Link href="/goa-wellness-retreats">Wellness Retreats</Link><Link href="/experiences">Experiences</Link></div><div><strong>Company</strong><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/blog">Journal</Link><Link href="/group-departures">Group departures</Link></div><div><strong>Travel services</strong><Link href="/taxi-services">Taxi services</Link><Link href="/transfers">Airport transfers</Link><Link href="/sightseeing">Sightseeing</Link><Link href="/custom-travel">Partner with us</Link></div><div><strong>Information</strong><Link href="/booking-policy">Booking policy</Link><Link href="/cancellation-policy">Cancellation policy</Link><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-and-conditions">Terms & conditions</Link></div></div>
      <div className="iu-footer-bottom"><span>© {new Date().getFullYear()} India Uncharted. All rights reserved.</span><span>Enquiry is not a booking · Written quotes before confirmation</span></div>
    </footer>

    <a className="iu-mobile-whatsapp" href="https://wa.me/918005967178" target="_blank" rel="noopener noreferrer" aria-label="Chat with India Uncharted on WhatsApp"><MessageCircle size={21}/><span>WhatsApp</span></a>
    <div className="iu-mobile-actionbar" aria-label="Quick contact actions"><Link href="/contact" className="iu-button iu-button-outline-light">Enquire now</Link><a href="https://wa.me/918005967178" target="_blank" rel="noopener noreferrer" className="iu-button iu-button-primary"><MessageCircle size={17}/> WhatsApp</a></div>
  </main>;
}
