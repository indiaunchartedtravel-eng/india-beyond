import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link href="/" className="site-footer-logo">INDIA BEYOND</Link>
          <p>Discover India beyond the ordinary — thoughtfully planned journeys, local experiences and wellness retreats across India.</p>
          <a href="mailto:hello@indiabeyond.in">hello@indiabeyond.in</a>
        </div>
        <div className="site-footer-column">
          <strong>Explore India</strong>
          <Link href="/#destinations">Destinations</Link>
          <Link href="/#packages">Tours & private trips</Link>
          <Link href="/experiences">Local experiences</Link>
          <Link href="/group-departures">Group departures</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/blog">Travel journal</Link>
        </div>
        <div className="site-footer-column">
          <strong>Wellness</strong>
          <Link href="/wellness">Goa wellness holidays</Link>
          <Link href="/wellness/india">India retreat directory</Link>
          <Link href="/wellness/host-a-retreat">Host a retreat</Link>
        </div>
        <div className="site-footer-column">
          <strong>Plan with us</strong>
          <Link href="/#private">Private India trips</Link>
          <a href="mailto:hello@indiabeyond.in?subject=Travel%20enquiry">Contact our team</a>
          <span>Delhi, India</span>
          <span>Serving travellers worldwide</span>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>© {new Date().getFullYear()} India Beyond. All rights reserved.</span>
        <span>Travel differently. Discover more.</span>
      </div>
    </footer>
  );
}
