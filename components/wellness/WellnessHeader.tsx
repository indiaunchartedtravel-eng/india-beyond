import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WellnessHeader() {
  return <header className="wellness-header">
    <Link href="/wellness" className="wellness-brand" aria-label="India Uncharted Wellness home">INDIA UNCHARTED <span>WELLNESS</span></Link>
    <nav aria-label="Wellness navigation">
      <Link href="/wellness#programmes">Programmes</Link>
      <Link href="/wellness#experiences">Experiences</Link>
      <Link href="/wellness/india">Retreats across India</Link>
      <Link href="/wellness#goa">Goa</Link>
      <Link href="/wellness#faqs">FAQs</Link>
    </nav>
    <Link className="wellness-header-cta" href="/wellness#programmes">Explore packages <ArrowRight size={15}/></Link>
  </header>;
}
