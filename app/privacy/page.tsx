import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Notice | India Beyond",
  description: "How India Beyond handles information submitted through travel and retreat enquiries.",
  alternates: { canonical: "/privacy" },
};

const sectionStyle = { marginBottom: 30 } as const;
const headingStyle = { fontFamily: "Georgia, serif", fontSize: 25, fontWeight: 500, margin: "0 0 10px", color: "#1b332d" } as const;
const paragraphStyle = { color: "#596b62", lineHeight: 1.85, fontSize: 15, margin: "0 0 12px" } as const;

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "34px 24px 72px", color: "#1b332d" }}>
      <nav style={{ fontSize: 13, marginBottom: 52, color: "#6b7b72" }}>
        <Link href="/" style={{ color: "#315e52", textDecoration: "none" }}>India Beyond</Link> / Privacy notice
      </nav>
      <header style={{ borderBottom: "1px solid #e6e9e3", paddingBottom: 28, marginBottom: 34 }}>
        <p style={{ color: "#987544", fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>INFORMATION FOR TRAVELLERS</p>
        <h1 style={{ font: "500 clamp(40px, 7vw, 62px)/1.08 Georgia, serif", margin: "12px 0", color: "#1b332d" }}>Privacy notice</h1>
        <p style={paragraphStyle}>Last updated: 30 November 2026. This notice explains how India Beyond handles information submitted through enquiry forms on this website.</p>
      </header>
      <article>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Information you may provide</h2>
          <p style={paragraphStyle}>Depending on the form you use, we may receive your name, email address, phone or WhatsApp number, country of residence, destination, preferred travel dates, group size, accommodation preference, budget range, interests and the details you include in a message.</p>
          <p style={paragraphStyle}>Please do not submit passport details, payment-card information or sensitive medical information through a general website enquiry form. If a confirmed trip requires additional information, we will explain the appropriate process.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>How we use enquiry information</h2>
          <p style={paragraphStyle}>We use the information to respond to your request, discuss a possible itinerary or retreat, prepare a quotation, answer follow-up questions and coordinate services if you decide to proceed. We may also use basic technical and form-security information to help prevent spam or misuse.</p>
          <p style={paragraphStyle}>Submitting an enquiry does not create a reservation or authorise a payment.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Service providers and sharing</h2>
          <p style={paragraphStyle}>Where the relevant services are configured, enquiry information may be processed by providers that support email delivery, database storage or private message notifications. These may include Resend, Supabase and Telegram. We may also share the details needed with relevant travel or retreat suppliers when you ask us to plan or arrange their services.</p>
          <p style={paragraphStyle}>We do not sell enquiry contact details. Provider availability and processing locations can vary; some providers may process information in countries outside your own under their respective terms and privacy notices.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Retention and your requests</h2>
          <p style={paragraphStyle}>We keep enquiry information for as long as reasonably needed to respond, manage the travel discussion or booking relationship, and meet applicable record-keeping obligations. The period may depend on whether an enquiry becomes a booking and on the records required for that service.</p>
          <p style={paragraphStyle}>For a privacy question or a request to access, correct or delete information, contact <a href="mailto:hello@indiabeyond.in" style={{ color: "#315e52" }}>hello@indiabeyond.in</a>. We will review requests in line with applicable requirements and any records we are required to retain.</p>
        </section>
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Children and confirmed travel</h2>
          <p style={paragraphStyle}>A parent or responsible adult should provide information on behalf of a child. If an enquiry progresses to a booking, additional supplier, accommodation or activity requirements may apply and will be explained during planning.</p>
          <p style={paragraphStyle}>This notice covers website enquiries. Further information may be provided when specific travel services are discussed or confirmed.</p>
        </section>
        <section style={{ ...sectionStyle, background: "#f5f6f1", borderRadius: 8, padding: 22 }}>
          <h2 style={headingStyle}>Contact</h2>
          <p style={paragraphStyle}>For privacy questions, contact India Beyond at <a href="mailto:hello@indiabeyond.in" style={{ color: "#315e52" }}>hello@indiabeyond.in</a>.</p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>India Beyond · Delhi, India</p>
        </section>
      </article>
      <footer style={{ display: "flex", gap: 20, flexWrap: "wrap", borderTop: "1px solid #e6e9e3", paddingTop: 22, fontSize: 13 }}>
        <Link href="/" style={{ color: "#315e52" }}>Back to India Beyond</Link>
        <Link href="/booking-terms" style={{ color: "#315e52" }}>Booking terms</Link>
      </footer>
    </main>
  );
}
