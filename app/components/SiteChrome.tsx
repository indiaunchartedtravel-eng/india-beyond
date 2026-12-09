'use client';
import { useState } from "react";
import Link from "next/link";
import { Compass, Menu, X } from "lucide-react";

const links = [
  ["Tours & Holidays","/tours"],["Sightseeing & Local Experiences","/sightseeing"],
  ["Airport Transfers & Transport","/transfers"],["Bike Tours India","/bike-tours"],
  ["Wellness Holidays","/wellness"],["Yoga Teacher Training","/yoga-teacher-training"],
  ["Host a Retreat","/wellness/host-a-retreat"],["Destinations","/destinations"],["Travel guides","/blog"]
];

export default function SiteChrome({children}:{children:React.ReactNode}) {
  const [mobile,setMobile]=useState(false);
  return <>
    <header className="header">
      <Link className="brand" href="/"><span className="brand-icon"><Compass size={23}/></span><span>INDIA<span className="brand-light"> UNCHARTED</span><small>TRAVEL DIFFERENTLY</small></span></Link>
      <nav className={mobile?"nav open":"nav"}>{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setMobile(false)}>{label}</Link>)}</nav>
      <div className="header-actions"><Link className="outline-btn small" href="/contact">Contact</Link><button className="menu-btn" onClick={()=>setMobile(v=>!v)} aria-label="Toggle menu">{mobile?<X/>:<Menu/>}</button></div>
    </header>
    {children}
    <footer className="footer"><div className="footer-top">
      <div className="footer-brand"><Link className="brand brand-white" href="/"><span className="brand-icon"><Compass size={23}/></span><span>INDIA<span className="brand-light"> UNCHARTED</span><small>TRAVEL DIFFERENTLY</small></span></Link><p>Discover India beyond the ordinary. Tours, local experiences, yoga and wellness journeys across India.</p></div>
      <div><b>Explore</b><Link href="/destinations">Destinations</Link><Link href="/tours">Tours & holidays</Link><Link href="/sightseeing">Sightseeing & experiences</Link><Link href="/group-departures">Group departures</Link><Link href="/transfers">Airport transfers</Link></div>
      <div><b>Learn & plan</b><Link href="/wellness">Wellness holidays</Link><Link href="/yoga-teacher-training">Yoga teacher training</Link><Link href="/wellness/host-a-retreat">Host a retreat</Link><Link href="/blog">Travel guides</Link><Link href="/contact">Contact</Link></div>
      <div><b>Get in touch</b><a href="mailto:indiaunchartedtravel@gmail.com">indiaunchartedtravel@gmail.com</a><a href="tel:+918005967178">+91 8005967178</a><span>Killi Khana, Jodhpur, Rajasthan, India</span></div>
    </div><div className="footer-bottom"><span>© 2026 India Uncharted. Prices and departures confirmed on request.</span><span><Link href="/faq">FAQs</Link> · <Link href="/privacy-policy">Privacy policy</Link> · <Link href="/booking-terms">Booking terms</Link></span></div></footer>
  </>;
}
