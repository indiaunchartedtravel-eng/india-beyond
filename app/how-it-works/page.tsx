import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, MessageCircle, FileText, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "How India Beyond Works | Plan Your India Holiday or Retreat",
  description: "See how India Beyond helps you plan private India tours, local experiences, group journeys and yoga or Ayurveda retreats — from first enquiry to written confirmation.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How India Beyond Works",
    description: "A clear, personal way to plan India tours, experiences and wellness retreats.",
    type: "website",
  },
};

const steps = [
  { icon: MessageCircle, number: "01", title: "Tell us what you have in mind", body: "Choose a tour, destination, experience or retreat and send us your preferred dates, group size, interests and budget. If your plans are still flexible, that is fine too." },
  { icon: ClipboardList, number: "02", title: "We review the details", body: "Our team reviews your request and checks the relevant route, accommodation, retreat venue and local services. Any details that depend on supplier availability are checked before they are offered as confirmed." },
  { icon: FileText, number: "03", title: "Receive a written proposal", body: "We share the suggested itinerary or programme, what is included and excluded, the price, availability and the applicable booking and cancellation terms for you to review." },
  { icon: ShieldCheck, number: "04", title: "Confirm only when you are ready", body: "Take time to ask questions and review the proposal. A website enquiry is not a reservation. Your trip or retreat is confirmed only after you accept the written terms and receive our written confirmation of the booking." },
];

const faqs = [
  ["Can I customise a tour or holiday?", "Yes. Tell us the places you want to visit, your dates, travel pace, interests and budget. We can review a private or tailor-made route and explain what can be arranged."],
  ["Can I enquire about a yoga or Ayurveda retreat?", "Yes. You can enquire about yoga, meditation, Ayurveda, Panchakarma and other wellness stays. Programme details, practitioner information, suitability, inclusions and availability must be checked with the relevant centre before you decide."],
  ["Are the group departures already confirmed?", "Some group journeys may be shown as planned concepts while dates and operating details are being finalised. A departure is not confirmed unless we provide its final details and written confirmation."],
  ["Do I have to pay when I send an enquiry?", "No. Sending an enquiry is not a booking and does not itself require payment. Any advance payment, payment deadline and cancellation conditions will be stated in the written proposal or booking terms before you pay."],
  ["How will I know what is included?", "Your written proposal should set out the itinerary or programme, accommodation category where relevant, inclusions, exclusions, price, availability and applicable terms. Please ask us to clarify anything before accepting it."],
  ["Can I speak to someone before deciding?", "Yes. Email hello@indiabeyond.in with your enquiry or questions. Please include a phone or WhatsApp number if you would like the team to contact you."],
];

export default function HowItWorksPage() {
  return (
    <main className="how-page">
      <section style={{ background: "#18382f", color: "#fff", padding: "clamp(68px,9vw,112px) 6% 76px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <p style={{ color: "#e5c99b", fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>A CLEARER WAY TO PLAN INDIA</p>
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(42px,6vw,68px)", lineHeight: 1.08, fontWeight: 500, maxWidth: 780, margin: "18px 0" }}>From your first idea to a journey you can look forward to.</h1>
          <p style={{ maxWidth: 700, color: "#d7e0d9", lineHeight: 1.9, fontSize: 16 }}>Whether you are planning a private holiday, a local experience, a group trip or a wellness retreat, we keep the process personal and make the important details clear before you book.</p>
          <Link href="/#enquiry" style={{ display: "inline-flex", gap: 10, alignItems: "center", background: "#e5c99b", color: "#18382f", padding: "14px 19px", borderRadius: 4, textDecoration: "none", fontWeight: 700, marginTop: 16 }}>Start an enquiry <ArrowRight size={16}/></Link>
        </div>
      </section>
      <section style={{ padding: "72px 6%", background: "#f7f6f1" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <p style={{ color: "#8a7654", fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>FOUR SIMPLE STEPS</p>
          <h2 style={{ color: "#203d33", fontFamily: "Georgia,serif", fontSize: "clamp(32px,4vw,46px)", fontWeight: 500, margin: "12px 0 34px" }}>Good planning starts with a conversation.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(225px,1fr))", gap: 16 }}>
            {steps.map(({icon: Icon, number, title, body}) => <article key={number} style={{ background: "#fff", border: "1px solid #e7e8df", borderRadius: 8, padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ color: "#b18b55", fontSize: 12, fontWeight: 700 }}>{number}</span><Icon size={21} color="#315b4b"/></div>
              <h3 style={{ color: "#203d33", fontFamily: "Georgia,serif", fontWeight: 500, fontSize: 23, lineHeight: 1.2, margin: "22px 0 12px" }}>{title}</h3>
              <p style={{ color: "#66736c", fontSize: 13, lineHeight: 1.85, margin: 0 }}>{body}</p>
            </article>)}
          </div>
        </div>
      </section>
      <section style={{ padding: "70px 6%", background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ color: "#8a7654", fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>BEFORE YOU BOOK</p>
          <h2 style={{ color: "#203d33", fontFamily: "Georgia,serif", fontSize: "clamp(31px,4vw,43px)", fontWeight: 500, margin: "12px 0 24px" }}>The details should be clear, in writing.</h2>
          <p style={{ color: "#66736c", lineHeight: 1.9 }}>Please review the dates, route or programme, accommodation, services, inclusions, exclusions, total price, payment schedule and cancellation terms in your proposal. Supplier availability and services can change until they are confirmed. If something is important to your trip, ask us to include it in writing.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 12, marginTop: 26 }}>
            {["Itinerary and travel dates","Accommodation and services","Inclusions and exclusions","Total price and payment terms","Cancellation conditions","Written booking confirmation"].map(item => <div key={item} style={{ padding: 15, background: "#f7f6f1", borderRadius: 5, color: "#315346", fontSize: 13, fontWeight: 600 }}>✓ {item}</div>)}
          </div>
        </div>
      </section>
      <section style={{ padding: "68px 6%", background: "#f7f6f1" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ color: "#8a7654", fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>COMMON QUESTIONS</p>
          <h2 style={{ color: "#203d33", fontFamily: "Georgia,serif", fontSize: 39, fontWeight: 500, margin: "12px 0 28px" }}>A few things you may want to know.</h2>
          <div>{faqs.map(([q,a]) => <details key={q} style={{ borderBottom: "1px solid #dedfd7", padding: "17px 0" }}><summary style={{ cursor: "pointer", color: "#244c43", fontWeight: 700, fontSize: 14 }}>{q}</summary><p style={{ color: "#66736c", fontSize: 13, lineHeight: 1.85, margin: "12px 0 0" }}>{a}</p></details>)}</div>
        </div>
      </section>
      <section style={{ padding: "52px 6%", background: "#18382f", color: "#fff" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div><h2 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: 31, margin: "0 0 8px" }}>Ready to start planning?</h2><p style={{ color: "#d7e0d9", margin: 0, fontSize: 13 }}>Tell us what you would like to experience in India.</p></div>
          <Link href="/#enquiry" style={{ display: "inline-flex", gap: 9, alignItems: "center", background: "#e5c99b", color: "#18382f", padding: "14px 18px", borderRadius: 4, textDecoration: "none", fontWeight: 700 }}>Make an enquiry <ArrowRight size={16}/></Link>
        </div>
      </section>
    </main>
  );
}
