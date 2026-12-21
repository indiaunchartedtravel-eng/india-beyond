import type { Metadata } from "next";
import SiteChrome from "../components/SiteChrome";
import PlanYourTripWizard from "./PlanYourTripWizard";

export const metadata: Metadata = {
  title: "Plan Your India Trip | Custom India Holiday Planner",
  description: "Create a tailor-made India journey with India Uncharted. Choose destinations, dates, travel style, group size and budget, then request a personalised itinerary.",
  alternates: { canonical: "https://indiauncharted.com/plan-your-trip" },
  openGraph: {
    title: "Plan Your India Trip | India Uncharted",
    description: "Tell us what you want to discover and our team will help shape a private India journey around you.",
    url: "https://indiauncharted.com/plan-your-trip",
    type: "website"
  }
};

export default function PlanYourTripPage() {
  return <SiteChrome>
    <main className="editorial-page">
      <nav className="editorial-breadcrumb"><a href="/">Home</a><span>/</span><span>Plan your trip</span></nav>
      <header className="editorial-hero">
        <div className="eyebrow">INDIA UNCHARTED · YOUR JOURNEY, YOUR WAY</div>
        <h1>Plan an India journey that feels like yours.</h1>
        <p>Choose the places you want to see, the experiences you love and the pace that suits you. Share a few details and our team will review your ideas before preparing a personalised itinerary.</p>
        <div className="editorial-hero-meta"><span>Private journeys across India</span><span>Flexible routes and travel styles</span><span>No-obligation enquiry</span></div>
      </header>
      <section style={{maxWidth:1100,margin:"0 auto",padding:"18px 24px 90px"}}>
        <PlanYourTripWizard />
      </section>
    </main>
  </SiteChrome>;
}
