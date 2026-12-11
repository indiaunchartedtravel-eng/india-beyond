'use client';
import { useState } from "react";
import Link from "next/link";
import { Compass, Menu, X } from "lucide-react";

const links = [
  ["Destinations", "/destinations"],
  ["Tours", "/tours"],
  ["Wellness Retreats", "/goa-wellness-retreats"],
  ["Experiences", "/experiences"],
  ["About", "/about"],
];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const [mobile, setMobile] = useState(false);
  return <>
    <header className="header iu-site-header">
      <Link className="brand iu-brand" href="/" aria-label="India Uncharted home">
        <span className="brand-icon"><Compass size={22}/></span>
        <span>INDIA<span className="brand-light"> UNCHARTED</span><small>TRAVEL DIFFERENTLY</small></span>
      </Link>
      <nav className={mobile ? "nav open" : "nav"} aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setMobile(false)}>{label}</Link>)}
      </nav>
      <div className="header-actions iu-header-actions">
        <Link className="iu-button iu-button-primary iu-header-cta" href="/contact">Plan my trip</Link>
        <button className="menu-btn iu-menu-btn" onClick={() => setMobile((value) => !value)} aria-label={mobile ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobile}>
          {mobile ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
    {children}
    <footer className="footer iu-site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link className="brand brand-white iu-brand" href="/">
            <span className="brand-icon"><Compass size={22}/></span>
            <span>INDIA<span className="brand-light"> UNCHARTED</span><small>TRAVEL DIFFERENTLY</small></span>
          </Link>
          <p>Private journeys through Rajasthan and restorative wellness and coastal escapes in Goa. Travel differently, with a clear plan and room to make it yours.</p>
        </div>
        <div><b>Explore</b><Link href="/destinations">Destinations</Link><Link href="/tours">Tours</Link><Link href="/goa-wellness-retreats">Wellness retreats</Link><Link href="/experiences">Experiences</Link><Link href="/blog">Journal</Link></div>
        <div><b>Travel services</b><Link href="/taxi-services">Taxi services</Link><Link href="/transfers">Airport transfers</Link><Link href="/sightseeing">Sightseeing</Link><Link href="/custom-travel">Private & custom travel</Link><Link href="/contact?service=Travel%20Agent%20%2F%20B2B%20Partnership">Partner with us</Link><Link href="/group-departures">Group departures</Link></div>
        <div><b>Company & support</b><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/faq">FAQs</Link><Link href="/booking-policy">Booking policy</Link><Link href="/cancellation-policy">Cancellation policy</Link><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-and-conditions">Terms & conditions</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} India Uncharted. An enquiry is not a confirmed booking.</span><span><Link href="/contact">Contact</Link> · <Link href="/faq">FAQs</Link></span></div>
    </footer>
  </>;
}
