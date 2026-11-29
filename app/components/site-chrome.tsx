import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="secondary-site-header">
      <Link className="brand" href="/" aria-label="India Beyond home">
        <span className="brand-icon"><Compass size={23} /></span>
        <span>INDIA<span className="brand-light"> BEYOND</span><small>TRAVEL DIFFERENTLY</small></span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/destinations">Destinations</Link>
        <Link href="/experiences">Experiences</Link>
        <Link href="/group-departures">Group departures</Link>
        <Link href="/blog">Travel guides</Link>
      </nav>
      <Link className="secondary-site-plan" href="/#enquiry">Plan a trip <ArrowRight size={15} /></Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link className="brand brand-white" href="/">
            <span className="brand-icon"><Compass size={23} /></span>
            <span>INDIA<span className="brand-light"> BEYOND</span><small>TRAVEL DIFFERENTLY</small></span>
          </Link>
          <p>Discover India beyond the ordinary. Private tours, local experiences and thoughtfully planned journeys across India.</p>
        </div>
        <div>
          <b>Explore</b>
          <Link href="/destinations">Destinations</Link>
          <Link href="/experiences">Experiences</Link>
          <Link href="/group-departures">Group departures</Link>
          <Link href="/blog">Travel guides</Link>
        </div>
        <div>
          <b>Plan with us</b>
          <Link href="/#enquiry">Private India trips</Link>
          <Link href="/#enquiry">Custom journeys</Link>
          <Link href="/#enquiry">Contact our team</Link>
        </div>
        <div>
          <b>Get in touch</b>
          <a href="mailto:hello@indiabeyond.in">hello@indiabeyond.in</a>
          <span>Delhi, India</span>
          <span>Serving travellers worldwide</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 India Beyond. Prices and services are confirmed in a written quotation.</span>
        <span><Link href="/privacy">Privacy notice</Link> · <Link href="/booking-terms">Booking terms</Link></span>
      </div>
    </footer>
  );
}
