'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Search, Leaf, Waves, Flower2, Heart, Users, Sparkles, ShieldCheck, CalendarDays, MapPin, ChevronDown } from 'lucide-react';
import { wellnessPackages, wellnessCategories } from '@/lib/wellness-data';

const photos = {
  hero: 'https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=2200&q=88',
  yoga: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=85',
  ayurveda: 'https://images.unsplash.com/photo-1540555700478-4be289fbeeef?auto=format&fit=crop&w=900&q=85',
  beach: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85',
  retreat: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85'
};
const categories = ['All programmes', ...Array.from(new Set(wellnessPackages.map(p => p.category)))];

export default function WellnessHomePage() {
  const [active, setActive] = useState('All programmes');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => wellnessPackages.filter(p => (active === 'All programmes' || p.category === active) && (p.name.toLowerCase().includes(query.toLowerCase()) || p.summary.toLowerCase().includes(query.toLowerCase()))), [active, query]);
  return <main className="wellness-site">
    <header className="wellness-header">
      <Link href="/" className="wellness-brand">INDIA UNCHARTED <span>WELLNESS</span></Link>
      <nav><a href="#programmes">Programmes</a><a href="#experiences">Experiences</a><a href="/wellness/india">Retreats across India</a><a href="#goa">Goa</a><a href="#faqs">FAQs</a></nav>
      <Link className="wellness-header-cta" href="/wellness/host-a-retreat">Host a retreat <ArrowRight size={15}/></Link>
    </header>
    <section className="wellness-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(12,35,30,.82),rgba(12,35,30,.26)),url(${photos.hero})`}}>
      <div className="wellness-hero-inner">
        <div className="wellness-kicker">INDIA UNCHARTED · WELLNESS & AYURVEDA</div>
        <h1>Make space for<br/><em>well-being.</em></h1>
        <p>Yoga holidays, traditional Ayurveda experiences and restorative stays across India. Explore destinations from Kerala to the Himalayas, or start with our Goa programmes.</p>
        <div className="wellness-hero-actions"><a href="#programmes" className="wellness-primary">Explore wellness stays <ArrowRight size={16}/></a><Link href="/wellness/host-a-retreat" className="wellness-secondary">Host your retreat</Link></div>
        <div className="wellness-hero-note"><span><Leaf size={16}/> Thoughtful wellness stays</span><span><MapPin size={16}/> Across India</span><span><ShieldCheck size={16}/> Enquire direct</span></div>
      </div>
    </section>
    <section className="wellness-intro"><div style={{gridColumn:"1 / -1",padding:"18px 22px",background:"#edf2ec",borderRadius:8,display:"flex",justifyContent:"space-between",alignItems:"center",gap:18,flexWrap:"wrap"}}><div><b>Looking beyond Goa?</b><p style={{margin:"5px 0 0"}}>Explore Ayurveda and yoga retreat destinations across Kerala, Uttarakhand, Karnataka, Maharashtra and Goa.</p></div><a href="/wellness/india" className="wellness-text-link">Discover retreats across India <ArrowRight size={15}/></a></div>
      <div><span className="wellness-overline">A DIFFERENT KIND OF HOLIDAY</span><h2>Come away to slow down.<br/><i>Return feeling refreshed.</i></h2></div>
      <p>Wellness is personal. Some guests want to begin the day with yoga; others are curious about Ayurveda or want a longer stay with time to rest. Explore our Goa programme ideas and enquire directly for dates, room options and a clear, personalised quotation.</p>
    </section>
    <section className="wellness-benefits">
      <div><Leaf/><b>Wellness with intention</b><span>Understand the programme before you book.</span></div>
      <div><Heart/><b>Space to find your pace</b><span>Short breaks and longer stays.</span></div>
      <div><Users/><b>For solo guests and groups</b><span>Individual enquiries and hosted retreats.</span></div>
      <div><ShieldCheck/><b>Clear booking details</b><span>Inclusions and prices confirmed in writing.</span></div>
    </section>
    <section className="wellness-section" id="experiences">
      <div className="wellness-section-heading"><span className="wellness-overline">EXPLORE YOUR WELLNESS STYLE</span><h2>What brings you here?</h2><p>Choose the kind of experience you are interested in. We’ll help you understand the available options.</p></div>
      <div className="wellness-category-grid">
        {wellnessCategories.map((cat,i)=><a key={cat.name} href={cat.name==='Host a Retreat'?'/wellness/host-a-retreat':'#programmes'} className="wellness-category-card">
          <span className="wellness-category-icon">{[<Flower2/>,<Leaf/>,<Sparkles/>,<Waves/>,<Heart/>,<Users/>][i]}</span><h3>{cat.name}</h3><p>{cat.description}</p><span className="wellness-text-link">{cat.name==='Host a Retreat'?'Plan your group':'Explore programmes'} <ArrowRight size={14}/></span>
        </a>)}
      </div>
    </section>
    <section className="wellness-feature" id="goa">
      <div className="wellness-feature-image" style={{backgroundImage:`url(${photos.beach})`}}></div>
      <div className="wellness-feature-copy"><span className="wellness-overline">OUR WELLNESS BASE · GOA</span><h2>A coastal setting for your reset.</h2><p>Our current bookable wellness stays are based in Goa, where beach time, yoga and traditional wellness experiences can come together in one holiday. Tell us what matters to you and we’ll share the room options, programme details and confirmed inclusions.</p><ul><li>Yoga and meditation holiday options</li><li>Ayurveda and longer-stay programme enquiries</li><li>Accommodation options subject to availability</li><li>Private group and retreat-hosting enquiries</li></ul><a href="#programmes" className="wellness-text-link">See Goa programmes <ArrowRight size={15}/></a></div>
    </section>
    <section className="wellness-section wellness-programmes" id="programmes">
      <div className="wellness-section-heading"><span className="wellness-overline">FIND YOUR STAY</span><h2>Wellness programmes in Goa.</h2><p>Explore suggested stays and enquire for a personalised quotation. Dates, room category, services and availability are confirmed before payment.</p></div>
      <div className="wellness-filterbar"><div className="wellness-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search yoga, Ayurveda, Panchakarma…"/></div><div className="wellness-filterchips">{categories.map(c=><button key={c} className={active===c?'active':''} onClick={()=>setActive(c)}>{c}</button>)}</div></div>
      <div className="wellness-package-grid">{filtered.map((p,i)=><article className="wellness-package-card" key={p.slug}>
        <div className="wellness-package-image" style={{backgroundImage:`url(${[photos.yoga,photos.ayurveda,photos.retreat][i%3]})`}}><span>{p.category}</span></div>
        <div className="wellness-package-body"><div className="wellness-duration"><CalendarDays size={14}/>{p.duration}</div><h3>{p.name}</h3><p>{p.summary}</p><div className="wellness-package-bottom"><span><small>PACKAGE PRICE</small><b>On request</b></span><Link href={`/wellness/programmes/${p.slug}`} aria-label={`View ${p.name}`}><ArrowRight size={18}/></Link></div></div>
      </article>)}</div>
      {filtered.length===0&&<p className="wellness-empty">No programmes match that search. Try another keyword or choose all programmes.</p>}
      <p className="wellness-disclaimer">Programme descriptions are indicative. Final services, accommodation, dates, practitioner suitability, inclusions and price will be confirmed in your written quotation. Ayurveda services are subject to qualified practitioner assessment; no medical outcome is promised.</p>
    </section>
    <section className="wellness-host">
      <div><span className="wellness-overline">FOR YOGA TEACHERS & RETREAT LEADERS</span><h2>Bring your community to Goa.</h2><p>Already have a group? Host your own yoga, meditation or wellness retreat. Tell us your dates, group size and requirements and we’ll discuss the stay and arrangements.</p><Link href="/wellness/host-a-retreat" className="wellness-primary">Host a retreat in Goa <ArrowRight size={16}/></Link></div>
      <div className="wellness-host-image" style={{backgroundImage:`url(${photos.retreat})`}}></div>
    </section>
    <section className="wellness-how"><div className="wellness-section-heading"><span className="wellness-overline">SIMPLE & PERSONAL</span><h2>From first enquiry to arrival.</h2></div><div className="wellness-steps"><div><b>01</b><h3>Choose your programme</h3><p>Explore the stay that matches your interests and preferred duration.</p></div><div><b>02</b><h3>Tell us your plans</h3><p>Share your dates, room preference, group size and questions.</p></div><div><b>03</b><h3>Review your quotation</h3><p>We confirm availability, services, inclusions, total price and terms.</p></div><div><b>04</b><h3>Confirm your booking</h3><p>Your booking is confirmed only after the required payment and written confirmation.</p></div></div></section>
    <section className="wellness-faq" id="faqs"><div><span className="wellness-overline">GOOD TO KNOW</span><h2>Frequently asked questions.</h2><p>Need help choosing a stay? Send us your dates and we’ll guide you.</p><a href="mailto:indiaunchartedtravel@gmail.com">indiaunchartedtravel@gmail.com <ArrowRight size={14}/></a></div><div className="wellness-faq-list">
      <details><summary>Where are the current wellness stays offered?</summary><p>Our current bookable wellness stays are based in Goa, India. Other destinations may be introduced when programmes and availability are confirmed.</p></details>
      <details><summary>Can I book a yoga or Ayurveda package?</summary><p>Yes. Send an enquiry for your preferred dates and programme. We’ll confirm the available services, room category, inclusions and price in writing.</p></details>
      <details><summary>Are Panchakarma programmes suitable for everyone?</summary><p>No. Panchakarma and other Ayurveda services are not suitable for every person or circumstance. A qualified practitioner must assess suitability and determine any programme before it is confirmed.</p></details>
      <details><summary>Can I bring my own group and host a retreat?</summary><p>Yes. Use our Host a Retreat page to share your group size, preferred dates, retreat type and accommodation needs. All arrangements are subject to confirmation.</p></details>
      <details><summary>Are flights and airport transfers included?</summary><p>Not automatically. Your written quotation will clearly state whether transfers, meals, treatments and other services are included.</p></details>
      <details><summary>When is my booking confirmed?</summary><p>An enquiry is not a confirmed booking. We confirm your booking after availability, final terms and required payment have been agreed and confirmed in writing.</p></details>
    </div></section>
    <footer className="wellness-footer"><div><Link href="/" className="wellness-brand wellness-brand-light">INDIA UNCHARTED <span>WELLNESS</span></Link><p>Thoughtful wellness holidays and retreat experiences in Goa, India.</p></div><div><b>Explore</b><a href="#programmes">Wellness programmes</a><a href="#experiences">Retreat types</a><Link href="/wellness/host-a-retreat">Host a retreat</Link></div><div><b>Contact</b><a href="mailto:indiaunchartedtravel@gmail.com">indiaunchartedtravel@gmail.com</a><Link href="/">India Uncharted travel</Link></div><small>© 2026 India Uncharted. All programme details and prices are subject to written confirmation.</small></footer>
  </main>;
}
