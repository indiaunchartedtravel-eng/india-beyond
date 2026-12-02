import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, MapPin, Leaf, Flower2, ShieldCheck } from 'lucide-react';
import { retreatDestinations } from '@/lib/retreat-directory';

export const metadata: Metadata = {
  title: 'Ayurveda & Yoga Retreats Across India | India Beyond',
  description: 'Explore Ayurveda centres, Panchakarma programmes, yoga retreats and wellness stays across Kerala, Goa, Uttarakhand, Karnataka and Maharashtra.',
  alternates: { canonical: '/wellness/india' },
  openGraph: {
    title: 'Discover Wellness Retreats Across India | India Beyond',
    description: 'Explore Ayurveda, yoga, meditation and wellness retreat destinations across India. Compare regions and send an enquiry before you decide.',
    url: '/wellness/india',
    siteName: 'India Beyond',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Discover Wellness Retreats Across India | India Beyond',
    description: 'Explore Ayurveda, yoga, meditation and wellness retreat destinations across India.',
  },
};

export default function IndiaWellnessDirectoryPage() {
  return (
    <main className='wellness-site'>
      <header className='wellness-header'>
        <Link href='/wellness' className='wellness-brand'>INDIA BEYOND <span>WELLNESS</span></Link>
        <nav><Link href='/wellness'>Goa programmes</Link><a href='#destinations'>Destinations</a><a href='#how-to-choose'>How to choose</a></nav>
        <Link className='wellness-header-cta' href='/wellness/enquire?destination=India'>Find a wellness stay <ArrowRight size={15}/></Link>
      </header>
      <section className='wellness-hero' style={{backgroundImage:'linear-gradient(90deg,rgba(12,35,30,.86),rgba(12,35,30,.3)),url(https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=2200&q=88)'}}>
        <div className='wellness-hero-inner'>
          <div className='wellness-kicker'>INDIA BEYOND · RETREAT DISCOVERY</div>
          <h1>Find your kind of<br/><em>retreat in India.</em></h1>
          <p>From Kerala Ayurveda stays and Himalayan yoga retreats to coastal wellness in Goa, explore destinations and centres before you decide where to go.</p>
          <div className='wellness-hero-actions'><a href='#destinations' className='wellness-primary'>Explore destinations <ArrowRight size={16}/></a><Link href='/wellness' className='wellness-secondary'>See Goa programmes</Link></div>
          <div className='wellness-hero-note'><span><Leaf size={16}/> Ayurveda & yoga</span><span><MapPin size={16}/> Multiple states</span><span><ShieldCheck size={16}/> Enquire before booking</span></div>
        </div>
      </section>
      <section className='wellness-intro'>
        <div><span className='wellness-overline'>A WIDER INDIA WELLNESS GUIDE</span><h2>Choose the destination<br/><i>that suits your journey.</i></h2></div>
        <p>Every centre is different. Some focus on traditional Ayurveda, some on yoga and meditation, and others combine wellness with nature or a coastal stay. Use these pages as a starting point, then confirm current services, qualifications, dates, prices and availability directly before making plans.</p>
      </section>
      <section className='wellness-section' id='destinations'>
        <div className='wellness-section-heading'><span className='wellness-overline'>EXPLORE BY REGION</span><h2>Wellness destinations across India.</h2><p>Open a destination to explore retreat settings and centre profiles.</p></div>
        <div className='wellness-category-grid'>{retreatDestinations.map((d,i)=><Link key={d.slug} href={'/wellness/destinations/'+d.slug} className='wellness-category-card'><span className='wellness-category-icon'>{i===0?<Leaf/>:i===1?<Flower2/>:<MapPin/>}</span><h3>{d.name}</h3><p>{d.intro}</p><span className='wellness-text-link'>Explore {d.name} retreats <ArrowRight size={14}/></span></Link>)}</div>
      </section>
      <section className='wellness-section' id='how-to-choose'>
        <div className='wellness-section-heading'><span className='wellness-overline'>BEFORE YOU ENQUIRE</span><h2>Choose with confidence.</h2></div>
        <div className='wellness-steps'>
          <div><b>01</b><h3>Start with your goal</h3><p>Decide whether you want yoga, meditation, an Ayurveda consultation, a residential programme or a restorative stay.</p></div>
          <div><b>02</b><h3>Understand the centre</h3><p>Ask who provides the service, what qualifications they hold and what the daily schedule includes.</p></div>
          <div><b>03</b><h3>Confirm suitability</h3><p>For Ayurveda and Panchakarma, discuss your circumstances with the qualified practitioner responsible for your care.</p></div>
          <div><b>04</b><h3>Get everything in writing</h3><p>Confirm dates, room category, meals, treatments, total price and cancellation terms before payment.</p></div>
        </div>
      </section>
      <section className='wellness-host'>
        <div><span className='wellness-overline'>FEATURED GOA RETREAT</span><h2>Nalanda Retreat, Mandrem.</h2><p>For travellers considering Goa, explore Nalanda Retreat as India Beyond’s featured coastal wellness option, with yoga, Ayurveda and longer-stay enquiries. All services and availability are confirmed individually.</p><Link href='/wellness/destinations/goa' className='wellness-primary'>Explore Goa and Nalanda <ArrowRight size={16}/></Link></div>
        <div className='wellness-host-image' style={{backgroundImage:'url(https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85)'}}/>
      </section>
    </main>
  );
}
