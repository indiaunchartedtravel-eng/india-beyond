import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WellnessHeader() {
  return (
    <header className="wellness-header">
      <Link href="/wellness" className="wellness-brand">INDIA BEYOND <span>WELLNESS</span></Link>
      <nav aria-label="Wellness navigation">
        <Link href="/wellness">Wellness</Link>
        <Link href="/wellness/india">Retreats across India</Link>
        <Link href="/wellness#programmes">Programmes</Link>
        <Link href="/wellness#faqs">FAQs</Link>
      </nav>
      <Link className="wellness-header-cta" href="/wellness/host-a-retreat">Host a retreat <ArrowRight size={15}/></Link>
    </header>
  );
}
