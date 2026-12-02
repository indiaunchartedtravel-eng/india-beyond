import Link from "next/link";

export default function WellnessFooter() {
  return <footer className="wellness-footer">
    <div>
      <Link href="/wellness" className="wellness-brand wellness-brand-light">INDIA UNCHARTED <span>WELLNESS</span></Link>
      <p>Thoughtful wellness holidays and retreat experiences in Goa, with retreat discovery across India.</p>
    </div>
    <div><b>Explore wellness</b><Link href="/wellness#programmes">All programmes</Link><Link href="/wellness#experiences">Retreat styles</Link><Link href="/wellness/india">Retreats across India</Link><Link href="/wellness/host-a-retreat">Host a retreat</Link></div>
    <div><b>India Uncharted</b><Link href="/">Travel homepage</Link><a href="mailto:indiaunchartedtravel@gmail.com">Email our team</a><Link href="/wellness#faqs">Frequently asked questions</Link></div>
    <small>© 2026 India Uncharted. Programme details, provider services, availability and prices are subject to written confirmation.</small>
  </footer>;
}
