import Link from "next/link";
import { Compass } from "lucide-react";

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-footer-grid">
      <div className="site-footer-about"><Link href="/" className="site-footer-brand"><Compass size={22}/> INDIA <b>BEYOND</b></Link><p>Discover India beyond the ordinary through thoughtful private journeys, local experiences and wellness retreats.</p></div>
      <div><b>Explore India</b><Link href="/#destinations">Destinations</Link><Link href="/#packages">Tours & retreats</Link><Link href="/experiences">Experiences</Link><Link href="/group-departures">Group tours</Link></div>
      <div><b>Wellness</b><Link href="/wellness">Wellness homepage</Link><Link href="/wellness/india">Retreats across India</Link><Link href="/wellness/host-a-retreat">Host a retreat</Link></div>
      <div><b>Stay in touch</b><a href="mailto:hello@indiabeyond.in">hello@indiabeyond.in</a><Link href="/blog">Travel journal</Link></div>
    </div>
    <div className="site-footer-bottom"><span>© 2026 India Beyond. All rights reserved.</span><span>Services, prices and availability are confirmed in writing before booking.</span></div>
  </footer>;
}
