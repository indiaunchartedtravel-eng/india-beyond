import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Booking Information & Terms | India Beyond",
  description: "Understand India Beyond's enquiry, quotation, confirmation and travel-planning process.",
  alternates: { canonical: "/booking-terms" },
};

const sectionStyle = { marginBottom: 30 } as const;
const headingStyle = { fontFamily: "Georgia, serif", fontSize: 25, fontWeight: 500, margin: "0 0 10px", color: "#1b332d" } as const;
const paragraphStyle = { color: "#596b62", lineHeight: 1.85, fontSize: 15, margin: "0 0 12px" } as const;

export default function BookingTermsPage() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "34px 24px 72px", color: "#1b332d" }}>
      <nav style={{ fontSize: 13, marginBottom: 52, color: "#6b7b72" }}>
        <Link href="/" style={{ color: "#315e52", textDecoration: "none" }}>India Beyond</Link> / Booking information
      </nav>
      <header style={{ borderBottom: "1px solid #e6e9e3", paddingBottom: 28, marginBottom: 34 }}>
        <p style={{ color: "#987544", fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>BEFORE YOU CONFIRM</p>
        <h1 style={{ font: "500 clamp(40px, 7vw, 62px)/1.08 Georgia, serif", margin: "12px 0", color: "#1b332d" }}>Booking information & terms</h1>
        <p style={paragraphStyle}>Last updated: 30 November 2026. This page is a general guide to the booking process. The written quotation and booking confirmation for your trip will set out the specific services, prices and conditions that apply.</p>
      </header>
      <article>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>1. Enquiries are not bookings</h2>
          <p style={paragraphStyle}>Sending a website form, email or message is a request for information only. It does not reserve rooms, vehicles, guides, permits or activities and it does not confirm a trip. A booking is confirmed only after you receive written confirmation from India Beyond describing the agreed arrangements and the required payment or other confirmation steps have been completed.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>2. Quotations and prices</h2>
          <p style={paragraphStyle}>Trip ideas and sample itineraries are starting points for discussion. Your written quotation should identify the travel dates, group size, accommodation or service category, inclusions, exclusions, applicable taxes, total price, payment schedule and quotation validity. Ask us to clarify anything that is not listed before you pay.</p>
          <p style={paragraphStyle}>Prices and availability may depend on supplier confirmation, season, permits, room category, group size and the services selected. No unlisted service should be assumed to be included.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>3. Payment, changes and cancellation</h2>
          <p style={paragraphStyle}>The deposit or payment amount, due dates, accepted payment method, amendment conditions, cancellation deadlines, applicable fees and refund terms must be stated in your written quotation or booking confirmation. These details can vary by service and supplier; this page does not set a universal deposit, cancellation charge or refund promise.</p>
          <p style={paragraphStyle}>If you need to change or cancel a confirmed arrangement, contact us in writing as soon as possible. We will explain the options and any supplier charges or price differences before confirming a change.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>4. Suppliers, permits and itinerary changes</h2>
          <p style={paragraphStyle}>Hotels, transport operators, guides, retreat centres and activity providers may have their own operating and safety conditions. Where relevant, supplier terms will be shared as part of the confirmed arrangements. Activities, park visits and special experiences remain subject to permits, operating schedules, weather, road access and local safety decisions.</p>
          <p style={paragraphStyle}>If an important service becomes unavailable, we will discuss a suitable alternative or the options set out in your booking confirmation. Do not assume that a replacement or additional service is included unless it is agreed in writing.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>5. Traveller information and responsibilities</h2>
          <p style={paragraphStyle}>Please provide accurate names, contact details, dates, group information and relevant travel requirements. Travellers are responsible for checking passport validity, visa and entry requirements, suitable travel insurance and compliance with local laws. Share mobility, dietary or accessibility requirements before confirmation so that feasibility can be checked.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>6. Activities and wellness services</h2>
          <p style={paragraphStyle}>Outdoor and adventure activities depend on conditions and operator safety assessments. Wildlife sightings cannot be guaranteed. Yoga schedules and retreat facilities are confirmed by the provider. Ayurveda or other wellness treatments must be assessed and delivered by the qualified practitioner responsible for the programme; suitability and outcomes are not guaranteed.</p>
        </section>
        <section style={{ ...sectionStyle, background: "#f5f6f1", borderRadius: 8, padding: 22 }}>
          <h2 style={headingStyle}>Questions about your arrangements</h2>
          <p style={paragraphStyle}>If a quotation does not clearly state the total price, inclusions, payment schedule or cancellation and refund terms, please ask us before making payment.</p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>Contact <a href="mailto:hello@indiabeyond.in" style={{ color: "#315e52" }}>hello@indiabeyond.in</a>.</p>
        </section>
      </article>
      <footer style={{ display: "flex", gap: 20, flexWrap: "wrap", borderTop: "1px solid #e6e9e3", paddingTop: 22, fontSize: 13 }}>
        <Link href="/" style={{ color: "#315e52" }}>Back to India Beyond</Link>
        <Link href="/privacy" style={{ color: "#315e52" }}>Privacy notice</Link>
      </footer>
    </main>
  );
}
