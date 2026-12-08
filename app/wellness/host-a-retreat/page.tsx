"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Mail, MapPin, Users } from "lucide-react";
import { getIndiaTodayDate } from "@/lib/india-date";

const fieldStyle: React.CSSProperties = { width: "100%", padding: "13px 14px", border: "1px solid #dce3dd", borderRadius: 6, background: "#fff", color: "#19332d", font: "inherit" };
const labelStyle: React.CSSProperties = { display: "grid", gap: 7, color: "#43534c", fontSize: 13, fontWeight: 600 };

export default function HostARetreatPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", country: "", date: "", departure: "", groupSize: "10–15", retreatType: "Yoga", location: "Goa", yogaSpace: "Yoga shala for the group", yogaCapacity: "10–15", accommodation: "Accommodation for the group", meals: "Breakfast and dinner", transport: "Airport transfers and local transport", message: "", website: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof typeof form, value: string) => setForm(old => ({ ...old, [key]: value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.email.trim() && !form.phone.trim()) { setError("Please provide either an email address or a WhatsApp / phone number."); return; }
    if (form.departure && !form.date) {
      setError("Please choose an arrival date before selecting a departure date.");
      return;
    }
    setSending(true); setSent(false); setError("");
    const message = [
      "RETREAT HOSTING ENQUIRY",
      `Retreat type: ${form.retreatType}`,
      `Expected group size: ${form.groupSize}`,
      `Preferred location: ${form.location}`,
      `Yoga / practice space: ${form.yogaSpace}`,
      `Yoga shala capacity: ${form.yogaCapacity}`,
      `Accommodation requirement: ${form.accommodation}`,
      `Meal preferences: ${form.meals}`,
      `Transport requirement: ${form.transport}`,
      form.message ? `Additional details: ${form.message}` : ""
    ].filter(Boolean).join("\n");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, email: form.email, phone: form.phone, country: form.country, website: form.website,
          destination: `${form.location}, India`, date: form.date, departure: form.departure,
          travellers: form.groupSize, children: "0", interests: form.retreatType,
          hotel: form.accommodation, package: "Host a retreat in India", message
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not send your enquiry. Please try again.");
      setSent(true);
      setForm({ name: "", email: "", phone: "", country: "", date: "", departure: "", groupSize: "10–15", retreatType: "Yoga", location: "Goa", yogaSpace: "Yoga shala for the group", yogaCapacity: "10–15", accommodation: "Accommodation for the group", meals: "Breakfast and dinner", transport: "Airport transfers and local transport", message: "", website: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please email hello@indiabeyond.in.");
    } finally { setSending(false); }
  }

  return <main style={{ background: "#f8f7f2", color: "#1b332d", minHeight: "100vh" }}>
    
    <section style={{ background: "linear-gradient(110deg,rgba(16,43,36,.91),rgba(22,56,46,.72)),url('https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=2000&q=85') center/cover", color: "#fff", padding: "90px 7% 84px" }}>
      <div style={{ maxWidth: 850, margin: "0 auto" }}>
        <div style={{ color: "#e5c99b", letterSpacing: 2.2, fontSize: 11, fontWeight: 700 }}>WELLNESS & RETREAT EXPERIENCES · INDIA</div>
        <h1 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: "clamp(42px,6vw,68px)", lineHeight: 1.08, margin: "20px 0" }}>Bring your retreat to India.</h1>
        <p style={{ maxWidth: 650, color: "#e7eee9", fontSize: 17, lineHeight: 1.8 }}>A welcoming India-wide planning service for yoga teachers, meditation guides and wellness organisers who want to bring their own group together. Share your preferred destination and we’ll help you explore the stay and arrangements for your retreat.</p>
        <a href="#retreat-enquiry" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#e5c99b", color: "#1c392f", padding: "14px 20px", borderRadius: 5, textDecoration: "none", fontWeight: 700, marginTop: 14 }}>Discuss your retreat <ArrowRight size={17}/></a>
      </div>
    </section><section className="wellness-photo-gallery" aria-label="Retreat experiences in India">
      <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=85" alt="Yoga and meditation in a peaceful retreat setting" />
      <img src="https://images.unsplash.com/photo-1540555700478-4be289fbeeef?auto=format&fit=crop&w=900&q=85" alt="Calm wellness spa and treatment setting" />
      <img src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85" alt="Coastal retreat landscape in India" />
    </section>
    <section style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 24px" }}>
      <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 36px" }}>
        <div style={{ color: "#987544", letterSpacing: 2, fontWeight: 700, fontSize: 11 }}>A PLACE FOR YOUR COMMUNITY</div>
        <h2 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: 38, margin: "13px 0" }}>You bring the group. We help plan the stay.</h2>
        <p style={{ color: "#62716a", lineHeight: 1.8 }}>Whether you are planning a yoga week, meditation gathering, Ayurveda-focused holiday or a small wellness escape, start with your group’s needs. Every arrangement is discussed and confirmed individually.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,210px),1fr))", gap: 18 }}>
        {[
          { icon: <Users/>, title: "Your own group", body: "Invite your students, clients, friends or retreat community. Share the expected group size and dates." },
          { icon: <MapPin/>, title: "Choose your destination", body: "Explore retreat settings across India, with accommodation and venue requirements discussed in advance." },
          { icon: <CalendarDays/>, title: "Flexible retreat format", body: "Yoga, meditation, movement, wellness, Ayurveda themes or a programme you design yourself." },
          { icon: <CheckCircle2/>, title: "Clear arrangements", body: "We confirm available rooms, facilities, meals, services, pricing and terms before you commit." }
        ].map(item => <article key={item.title} style={{ background: "#fff", padding: 24, border: "1px solid #e6e8e1", borderRadius: 8 }}>
          <div style={{ color: "#987544" }}>{item.icon}</div><h3 style={{ margin: "15px 0 8px", fontSize: 18 }}>{item.title}</h3><p style={{ margin: 0, color: "#65736c", lineHeight: 1.7, fontSize: 14 }}>{item.body}</p>
        </article>)}
      </div>
    </section>
    <section id="retreat-enquiry" style={{ background: "#fff", padding: "64px 24px" }}>
      <div style={{ maxWidth: 1050, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: 48, alignItems: "start" }}>
        <div><div style={{ color: "#987544", letterSpacing: 2, fontWeight: 700, fontSize: 11 }}>START PLANNING</div><h2 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: 40, lineHeight: 1.15 }}>Tell us about your group.</h2><p style={{ color: "#62716a", lineHeight: 1.8 }}>Send us your initial plans. Our team will review your requirements and contact you to discuss options. Submitting this form is an enquiry, not a confirmed reservation.</p><p style={{ color: "#62716a", display: "flex", gap: 9, alignItems: "center" }}><Mail size={17}/> hello@indiabeyond.in</p></div>
        <form onSubmit={submit} style={{ display: "grid", gap: 15, background: "#f8f7f2", padding: 24, borderRadius: 9, border: "1px solid #e7e7df" }}>
          <input type="text" name="website" value={form.website} onChange={e => update("website", e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 13 }}>
            <label style={labelStyle}>Your name *<input style={fieldStyle} required value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Full name"/></label>
            <label style={labelStyle}>Email address (or provide phone)<input style={fieldStyle} type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label>
            <label style={labelStyle}>WhatsApp / phone (or provide email)<input style={fieldStyle} type="tel" value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="+ country code and number"/></label>
            <label style={labelStyle}>Country<input style={fieldStyle} value={form.country} onChange={e=>update("country",e.target.value)} placeholder="Your country"/></label>
            <label style={labelStyle}>Preferred arrival date<input style={fieldStyle} type="date" min={getIndiaTodayDate()} required={Boolean(form.departure)} value={form.date} onChange={e=>update("date",e.target.value)}/></label>
            <label style={labelStyle}>Preferred departure date<input style={fieldStyle} type="date" min={form.date || getIndiaTodayDate()} value={form.departure} onChange={e=>update("departure",e.target.value)}/></label>
            <label style={labelStyle}>Expected group size<select style={fieldStyle} value={form.groupSize} onChange={e=>update("groupSize",e.target.value)}>{["5–9","10–15","16–20","21–30","31–40","40+"].map(v=><option key={v}>{v}</option>)}</select></label>
            <label style={labelStyle}>Retreat type<select style={fieldStyle} value={form.retreatType} onChange={e=>update("retreatType",e.target.value)}>{["Yoga","Meditation","Ayurveda & wellness","Fitness & movement","Women’s retreat","Spiritual retreat","Mixed / other"].map(v=><option key={v}>{v}</option>)}</select></label>
          </div>
          <label style={labelStyle}>Preferred retreat location<select style={fieldStyle} value={form.location} onChange={e=>update("location",e.target.value)}>{["Goa","Kerala","Rajasthan","Himachal Pradesh","Uttarakhand","Karnataka","Tamil Nadu","Other / flexible"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label style={labelStyle}>Yoga / practice space<select style={fieldStyle} value={form.yogaSpace} onChange={e=>update("yogaSpace",e.target.value)}>{["Yoga shala for the group","Indoor practice room","Outdoor practice space","No practice space needed","Not sure yet"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label style={labelStyle}>Yoga shala / practice capacity<select style={fieldStyle} value={form.yogaCapacity} onChange={e=>update("yogaCapacity",e.target.value)}>{["5–9","10–15","16–20","21–30","31–40","40+","Not required"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label style={labelStyle}>Accommodation requirement<select style={fieldStyle} value={form.accommodation} onChange={e=>update("accommodation",e.target.value)}>{["Accommodation for the group","Accommodation and meals","Venue / practice space only","Not sure yet"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label style={labelStyle}>Meal preferences<select style={fieldStyle} value={form.meals} onChange={e=>update("meals",e.target.value)}>{["Breakfast and dinner","All meals","Breakfast only","Special / dietary meals","No meals required","To discuss"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label style={labelStyle}>Transport requirement<select style={fieldStyle} value={form.transport} onChange={e=>update("transport",e.target.value)}>{["Airport transfers and local transport","Airport transfers only","Local transport only","No transport required","To discuss"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label style={labelStyle}>Tell us about your retreat<textarea style={{ ...fieldStyle, minHeight: 110, resize: "vertical" }} value={form.message} onChange={e=>update("message",e.target.value)} placeholder="Your programme, room preferences, meal requirements, facilities needed and any questions…"/></label>
          <button type="submit" disabled={sending} style={{ border: 0, borderRadius: 5, padding: 15, background: "#244c43", color: "#fff", fontWeight: 700, cursor: sending ? "wait" : "pointer" }}>{sending ? "Sending enquiry…" : "Send retreat enquiry"} <ArrowRight size={16} style={{ verticalAlign: "middle" }}/></button>
          {sent && <p role="status" style={{ color: "#226344", margin: 0 }}>Thank you. Your retreat enquiry has been submitted. Our team will contact you to discuss the details.</p>}
          {error && <p role="alert" style={{ color: "#a33", margin: 0 }}>{error}</p>}
          <small style={{ color: "#748078", lineHeight: 1.6 }}>Room availability, group capacity, venue facilities, meals, services, pricing and booking terms are subject to confirmation. No booking is made by submitting this form.</small>
        </form>
      </div>
    </section>
    
  </main>;
}
