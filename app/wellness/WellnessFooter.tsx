import Link from "next/link";

export default function WellnessFooter() {
  return (
    <footer className="wellness-footer">
      <div>
        <Link href="/" className="wellness-brand wellness-brand-light">INDIA BEYOND <span>WELLNESS</span></Link>
        <p>Thoughtful wellness holidays and retreat discovery across India.</p>
      </div>
      <div>
        <b>Explore</b>
        <Link href="/wellness">Wellness homepage</Link>
        <Link href="/wellness/india">Retreats across India</Link>
        <Link href="/wellness#programmes">Goa programmes</Link>
        <Link href="/wellness/host-a-retreat">Host a retreat</Link>
      </div>
      <div>
        <b>Contact</b>
        <a href="mailto:hello@indiabeyond.in">hello@indiabeyond.in</a>
        <Link href="/">India Beyond travel</Link>
      </div>
      <small>Programme and centre details are subject to provider confirmation. © 2026 India Beyond.</small>
    </footer>
  );
}
