"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Heart, MapPin, ShieldCheck, Users, Car, CalendarDays, Sparkles, Headphones } from "lucide-react";

const field: React.CSSProperties = { width: "100%", minWidth: 0, padding: "13px 14px", border: "1px solid #dfe5de", borderRadius: 5, background: "#fff", color: "#203b32", font: "inherit", fontSize: 14 };
const label: React.CSSProperties = { display: "grid", gap: 7, color: "#506159", fontSize: 12, fontWeight: 700 };
const wrap: React.CSSProperties = { maxWidth: 1160, margin: "0 auto", padding: "0 24px" };
const destinations = [
  { name: "Rajasthan", detail: "Forts, palaces, desert towns and heritage stays", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=85" },
  { name: "Kerala", detail: "Backwaters, tea hills, food and coastal life", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85" },
  { name: "Goa", detail: "Beaches, village culture and slower days", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85" },
  { name: "Himalayas", detail: "Mountain landscapes, walks and local communities", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85" }
];

export default function PrivateTripsPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", country: "", destination: "", date: "", departure: "", travellers: "2", budget: "", hotel: "Comfortable", interests: "", message: "", website: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof typeof form, value: string) => setForm(old => ({ ...old, [key]: value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (form.departure && form.date && form.departure < form.date) {
      setError("Departure date must be on or after your arrival date.");
      return;
    }
    setSending(true); setSent(false); setError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, package: "Private India Trip" })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not send your enquiry. Please try again.");
      setSent(true);
      setForm({ name: "", email: "", phone: "", country: "", destination: "", date: "", departure: "", travellers: "2", budget: "", hotel: "Comfortable", interests: "", message: "", website: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setSending(false); }
  }

  return <main style={{ background: "#fbfaf6", color: "#203a32", minHeight: "100vh" }}>
    <header style={{ background: "#fff", borderBottom: "1px solid #e9ebe5", padding: "15px 5.5%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, color: "#244c43", textDecoration: "none", fontWeight: 700, letterSpacing: 1.1 }}><span style={{ width: 38, height: 38, borderRadius: "50%", background: "#e9eee8", display: "grid", placeItems: "center" }}><Compass size={21}/></span><span>INDIA BEYOND<small style={{ display: "block", fontSize: 8, letterSpacing: 2, color: "#89968e", marginTop: 4 }}>TRAVEL DIFFERENTLY</small></span></Link>
      <nav aria-label="Main navigation" style={{ display: "flex", flexWrap: "wrap", gap: "10px 22px", alignItems: "center", fontSize: 12 }}>
        <Link href="/" style={{ color: "#52645b", textDecoration: "none" }}>Home</Link><Link href="/group-departures" style={{ color: "#52645b", textDecoration: "none" }}>Group departures</Link><Link href="/wellness/india" style={{ color: "#52645b", textDecoration: "none" }}>Wellness</Link><Link href="/wellness/host-a-retreat" style={{ color: "#52645b", textDecoration: "none" }}>Host a retreat</Link><a href="#private-enquiry" style={{ color: "#244c43", fontWeight: 700, textDecoration: "none" }}>Plan your trip</a>
      </nav>
    </header>

    <section style={{ position: "relative", color: "#fff", background: "linear-gradient(90deg,rgba(13,35,30,.88),rgba(13,35,30,.48)),url('https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=2200&q=90') center/cover", padding: "clamp(76px,11vw,142px) 24px 112px" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ color: "#e7cda5", letterSpacing: 2.4, fontSize: 10, fontWeight: 700 }}>PRIVATE JOURNEYS · TAILOR-MADE INDIA HOLIDAYS</div>
        <h1 style={{ maxWidth: 780, fontFamily: "'Playfair Display',Georgia,serif", fontWeight: 500, fontSize: "clamp(43px,7vw,76px)", lineHeight: 1.06, margin: "22px 0" }}>Your India.<br/><em style={{ color: "#e7cda5" }}>Your own way.</em></h1>
        <p style={{ maxWidth: 650, color: "#e8eee9", fontSize: 16, lineHeight: 1.9 }}>A private journey should feel like yours from the very first day. Tell us what you want to discover, and we’ll help shape the route, pace, stays and experiences around you.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 18, margin: "25px 0 28px", color: "#f1eee6", fontSize: 12 }}><span><CheckCircle2 size={15} style={{ verticalAlign: "middle", marginRight: 6 }}/>Your dates and pace</span><span><CheckCircle2 size={15} style={{ verticalAlign: "middle", marginRight: 6 }}/>Private transport on request</span><span><CheckCircle2 size={15} style={{ verticalAlign: "middle", marginRight: 6 }}/>Local experiences</span></div>
        <a href="#private-enquiry" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#e7d3b2", color: "#203b32", padding: "15px 21px", borderRadius: 4, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>Plan my private trip <ArrowRight size={17}/></a>
      </div>
    </section>

    <section style={{ ...wrap, paddingTop: 66, paddingBottom: 70 }}>
      <div style={{ maxWidth: 760, margin: "0 auto 34px", textAlign: "center" }}><div style={{ color: "#9a7748", fontSize: 10, fontWeight: 700, letterSpacing: 2 }}>TRAVEL THAT FITS YOU</div><h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(30px,4vw,43px)", fontWeight: 500, margin: "13px 0" }}>Not a fixed itinerary. A journey shaped around you.</h2><p style={{ color: "#68766f", lineHeight: 1.85, fontSize: 14 }}>Choose the places that interest you, decide how quickly or slowly you want to travel, and let us help coordinate the details. Start with an idea; the final route and services are agreed with you in writing.</p></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: 16 }}>
        {[{icon:<CalendarDays/>,title:"Your dates, your pace",body:"Build in time for the places and experiences that matter to you, without having to follow a fixed group schedule."},{icon:<Car/>,title:"Private transport",body:"Request a private vehicle and driver for suitable routes. Vehicle type, hours, distances and inclusions are confirmed in your quote."},{icon:<Heart/>,title:"Handpicked experiences",body:"Add heritage walks, food experiences, nature, wildlife, local hosts or time to simply enjoy each destination."},{icon:<Headphones/>,title:"Personal planning support",body:"Discuss your route with our team and receive a clear written itinerary, inclusions and total quotation before confirming."}].map(x=><article key={x.title} style={{ background: "#fff", border: "1px solid #e8e9e2", borderRadius: 7, padding: 24 }}><div style={{ color: "#9a7748" }}>{x.icon}</div><h3 style={{ fontSize: 17, margin: "15px 0 8px" }}>{x.title}</h3><p style={{ color: "#68766f", fontSize: 13, lineHeight: 1.75, margin: 0 }}>{x.body}</p></article>)}
      </div>
    </section>

    <section style={{ background: "#f0eee6", padding: "68px 24px" }}>
      <div style={wrap}><div style={{ marginBottom: 30 }}><div style={{ color: "#9a7748", fontSize: 10, fontWeight: 700, letterSpacing: 2 }}>WHERE WOULD YOU LIKE TO GO?</div><h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontWeight: 500, fontSize: 39, margin: "12px 0" }}>A few places to begin.</h2><p style={{ color: "#68766f", fontSize: 13, lineHeight: 1.8 }}>Combine regions or focus on one. These are starting points, not fixed packages.</p></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: 16 }}>{destinations.map(d=><article key={d.name} style={{ background: "#fff", borderRadius: 7, overflow: "hidden", border: "1px solid #e6e5dd" }}><div role="img" aria-label={d.name + " landscape in India"} style={{ height: 180, background: "url('" + d.image + "') center/cover" }}/><div style={{ padding: 18 }}><h3 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, margin: "0 0 7px" }}>{d.name}</h3><p style={{ color: "#68766f", fontSize: 12, lineHeight: 1.65, margin: 0 }}>{d.detail}</p></div></article>)}</div>
      </div>
    </section>

    <section style={{ ...wrap, paddingTop: 70, paddingBottom: 72 }}>
      <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 35px" }}><div style={{ color: "#9a7748", fontSize: 10, fontWeight: 700, letterSpacing: 2 }}>HOW IT WORKS</div><h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontWeight: 500, fontSize: 39, margin: "12px 0" }}>From your first idea to the open road.</h2></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,210px),1fr))", gap: 20 }}>{[{n:"01",t:"Tell us what you have in mind",p:"Share destinations, dates, group size, interests and approximate budget. A rough outline is enough."},{n:"02",t:"We shape your route",p:"We discuss the pace, accommodation style, transport and experiences that suit your trip."},{n:"03",t:"Review your written quote",p:"Check the itinerary, inclusions, exclusions, supplier availability and payment and cancellation terms."},{n:"04",t:"Confirm and get ready",p:"Once you approve the details and terms, we coordinate the confirmed arrangements and share your trip information."}].map(s=><article key={s.n} style={{ borderTop: "2px solid #d9c39f", paddingTop: 18 }}><div style={{ color: "#9a7748", fontWeight: 700, letterSpacing: 1 }}>{s.n}</div><h3 style={{ fontSize: 16, margin: "10px 0 8px" }}>{s.t}</h3><p style={{ color: "#68766f", fontSize: 13, lineHeight: 1.75, margin: 0 }}>{s.p}</p></article>)}</div>
    </section>

    <section id="private-enquiry" style={{ background: "#fff", padding: "70px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,330px),1fr))", gap: 44, alignItems: "start" }}>
        <div><div style={{ color: "#9a7748", fontSize: 10, fontWeight: 700, letterSpacing: 2 }}>LET’S START PLANNING</div><h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 43, lineHeight: 1.12, fontWeight: 500, margin: "14px 0" }}>Tell us about your India trip.</h2><p style={{ color: "#68766f", fontSize: 14, lineHeight: 1.85 }}>Share a few details and our team will review your request. We’ll follow up to discuss the route and prepare a quotation based on confirmed services.</p><div style={{ display: "grid", gap: 13, marginTop: 25, color: "#52645b", fontSize: 13 }}><span><ShieldCheck size={17} style={{ verticalAlign: "middle", marginRight: 9, color: "#9a7748" }}/>No payment at enquiry stage</span><span><Users size={17} style={{ verticalAlign: "middle", marginRight: 9, color: "#9a7748" }}/>For solo travellers, couples, families and private groups</span><span><MapPin size={17} style={{ verticalAlign: "middle", marginRight: 9, color: "#9a7748" }}/>India-wide routes, subject to confirmation</span><span><Sparkles size={17} style={{ verticalAlign: "middle", marginRight: 9, color: "#9a7748" }}/>Your enquiry is not a confirmed booking</span></div><p style={{ marginTop: 25, fontSize: 13, color: "#68766f" }}>Prefer email? <a href="mailto:hello@indiabeyond.in?subject=Private%20India%20Trip" style={{ color: "#244c43", fontWeight: 700 }}>hello@indiabeyond.in</a></p></div>
        <form onSubmit={submit} style={{ display: "grid", gap: 14, background: "#f8f7f2", border: "1px solid #e6e7df", borderRadius: 8, padding: "clamp(18px,3vw,28px)" }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Private trip enquiry <span style={{ color: "#8a958e", fontWeight: 400, fontSize: 11 }}>· no obligation</span></div>
          <input name="website" value={form.website} onChange={e=>update("website",e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1 }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,205px),1fr))", gap: 12 }}>
            <label style={label}>Full name *<input style={field} required autoComplete="name" value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Your name"/></label>
            <label style={label}>Email address *<input style={field} required type="email" autoComplete="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label>
            <label style={label}>WhatsApp / phone<input style={field} type="tel" autoComplete="tel" value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="+ country code and number"/></label>
            <label style={label}>Country of residence<input style={field} value={form.country} onChange={e=>update("country",e.target.value)} placeholder="Your country"/></label>
            <label style={label}>Where would you like to go? *<input style={field} required value={form.destination} onChange={e=>update("destination",e.target.value)} placeholder="e.g. Rajasthan and Kerala"/></label>
            <label style={label}>Arrival date<input style={field} type="date" value={form.date} onChange={e=>update("date",e.target.value)}/></label>
            <label style={label}>Departure date<input style={field} type="date" min={form.date || undefined} value={form.departure} onChange={e=>update("departure",e.target.value)}/></label>
            <label style={label}>Travellers<select style={field} value={form.travellers} onChange={e=>update("travellers",e.target.value)}>{["1","2","3","4","5","6–8","9–12","13+"].map(v=><option key={v} value={v}>{v}</option>)}</select></label>
            <label style={label}>Approximate budget per person<select style={field} value={form.budget} onChange={e=>update("budget",e.target.value)}><option value="">Select a range</option><option>Under ₹25,000</option><option>₹25,000–₹50,000</option><option>₹50,000–₹1,00,000</option><option>₹1,00,000–₹2,00,000</option><option>Above ₹2,00,000</option><option>Flexible / need advice</option></select></label>
            <label style={label}>Accommodation style<select style={field} value={form.hotel} onChange={e=>update("hotel",e.target.value)}>{["Budget-friendly","Comfortable","Premium","Luxury","A mix of styles","Need advice"].map(v=><option key={v}>{v}</option>)}</select></label>
          </div>
          <label style={label}>What interests you?<input style={field} value={form.interests} onChange={e=>update("interests",e.target.value)} placeholder="Culture, food, wildlife, nature, photography…"/></label>
          <label style={label}>Tell us more<textarea style={{ ...field, minHeight: 105, resize: "vertical" }} value={form.message} onChange={e=>update("message",e.target.value)} placeholder="Preferred pace, places you have in mind, private vehicle or guide needs, special requests…"/></label>
          <button type="submit" disabled={sending} style={{ border: 0, borderRadius: 5, padding: 15, background: "#244c43", color: "#fff", fontWeight: 700, cursor: sending ? "wait" : "pointer" }}>{sending ? "Sending enquiry…" : "Send private trip enquiry"} <ArrowRight size={16} style={{ verticalAlign: "middle" }}/></button>
          {sent && <p role="status" style={{ color: "#236344", margin: 0, fontSize: 13 }}>Thank you. Your private trip enquiry has been submitted. Our team will contact you to discuss the next steps.</p>}
          {error && <p role="alert" style={{ color: "#a33", margin: 0, fontSize: 13 }}>{error}</p>}
          <small style={{ color: "#7b8780", fontSize: 10, lineHeight: 1.6 }}>All itineraries, accommodation, transport, guides, prices and availability are subject to confirmation. Your enquiry does not confirm a booking or require payment.</small>
        </form>
      </div>
    </section>

    <section style={{ ...wrap, paddingTop: 58, paddingBottom: 65 }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}><div style={{ textAlign: "center" }}><div style={{ color: "#9a7748", fontSize: 10, fontWeight: 700, letterSpacing: 2 }}>GOOD TO KNOW</div><h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontWeight: 500, fontSize: 36, margin: "12px 0 25px" }}>Private trip questions</h2></div>
        {[["Can you customise the itinerary?","Yes. Share your interests, dates, preferred pace and budget. We will discuss a route and confirm the final itinerary with you in writing."],["Can you arrange a private car and driver?","Private transport can be requested for suitable routes. Vehicle category, driver hours, distances, tolls, parking and inclusions will be stated in the quotation."],["Are flights and train tickets included?","Flights and rail tickets are included only when itemised in your written quotation. Otherwise, they remain separate."],["When is my trip confirmed?","Submitting this form is only an enquiry. A trip is confirmed after you approve the written itinerary, supplier availability, total price and payment terms."],["Can solo travellers and families enquire?","Yes. We welcome enquiries from solo travellers, couples, families and private groups. The quotation will reflect the final group size and room requirements."]].map(([q,a])=><details key={q} style={{ borderBottom: "1px solid #e5e7df", padding: "17px 2px" }}><summary style={{ cursor: "pointer", fontWeight: 700, fontSize: 14 }}>{q}</summary><p style={{ color: "#68766f", fontSize: 13, lineHeight: 1.8, marginBottom: 0 }}>{a}</p></details>)}
      </div>
    </section>

    <footer style={{ background: "#172e29", color: "#fff", padding: "48px 6% 20px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 30, paddingBottom: 35 }}>
        <div><Link href="/" style={{ color: "#fff", textDecoration: "none", fontWeight: 700, letterSpacing: 1.1 }}>INDIA BEYOND</Link><p style={{ color: "#bdc9c1", fontSize: 12, lineHeight: 1.8, maxWidth: 260 }}>Thoughtfully planned journeys, local experiences and wellness holidays across India.</p></div>
        <div style={{ display: "grid", alignContent: "start", gap: 11, fontSize: 12 }}><b>Explore India</b><Link href="/" style={{ color: "#bdc9c1" }}>Tours & holidays</Link><Link href="/group-departures" style={{ color: "#bdc9c1" }}>Group departures</Link><Link href="/experiences" style={{ color: "#bdc9c1" }}>Experiences</Link></div>
        <div style={{ display: "grid", alignContent: "start", gap: 11, fontSize: 12 }}><b>Wellness</b><Link href="/wellness/india" style={{ color: "#bdc9c1" }}>Wellness in India</Link><Link href="/wellness/host-a-retreat" style={{ color: "#bdc9c1" }}>Host a retreat</Link><Link href="/private-trips-india" style={{ color: "#bdc9c1" }}>Private trips</Link></div>
        <div style={{ display: "grid", alignContent: "start", gap: 11, fontSize: 12 }}><b>Contact</b><a href="mailto:hello@indiabeyond.in" style={{ color: "#bdc9c1" }}>hello@indiabeyond.in</a><span style={{ color: "#bdc9c1" }}>Delhi, India · Serving travellers worldwide</span></div>
      </div>
      <div style={{ maxWidth: 1160, margin: "0 auto", borderTop: "1px solid #ffffff24", paddingTop: 16, color: "#9eafa5", fontSize: 10 }}>© 2026 India Beyond. Private trips are confirmed only after written quotation and supplier confirmation.</div>
    </footer>
  </main>;
}
