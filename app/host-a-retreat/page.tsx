"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import SiteChrome from "../components/SiteChrome";
import { ArrowRight, CheckCircle2, CalendarDays, Users, MapPin } from "lucide-react";

type FormState = { name: string; email: string; phone: string; country: string; arrival: string; departure: string; group: string; format: string; requirement: string; details: string };
const initial: FormState = { name: "", email: "", phone: "", country: "", arrival: "", departure: "", group: "10–15", format: "Yoga", requirement: "Accommodation for the group", details: "" };
const inputStyle = { width: "100%", padding: "13px 14px", border: "1px solid #dce3dd", borderRadius: 6, background: "#fff", color: "#19332d", font: "inherit", marginTop: 7 } as const;
const labelStyle = { display: "grid", gap: 3, color: "#43534c", fontSize: 13, fontWeight: 600 } as const;

export default function HostARetreatPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof FormState, value: string) => setForm(current => ({ ...current, [key]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.email.trim() && !form.phone.trim()) { setError("Please provide either an email address or a WhatsApp / phone number."); return; }
    setSending(true); setSent(false); setError("");
    const message = ["HOST A RETREAT ENQUIRY — GOA", `Retreat format: ${form.format}`, `Expected group size: ${form.group}`, `Venue requirement: ${form.requirement}`, form.details ? `Additional details: ${form.details}` : ""].filter(Boolean).join("\n");
    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        name: form.name, email: form.email, phone: form.phone, country: form.country, destination: "Goa, India",
        date: form.arrival, departure: form.departure, travellers: form.group, children: "0",
        interests: `Host a retreat — ${form.format}`, hotel: form.requirement, package: "Host a retreat in Goa", message
      }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not send your enquiry. Please try again.");
      setSent(true); setForm(initial);
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong. Please try again."); }
    finally { setSending(false); }
  }

  const cards = [
    { title: "Yoga retreats", body: "Bring your students or community together for a dedicated yoga holiday. Tell us your preferred style, daily schedule and practice-space needs.", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=85" },
    { title: "Meditation & mindfulness", body: "Plan a quieter group gathering with time for meditation, reflection and a programme led by your own facilitator.", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85" },
    { title: "Movement & wellbeing", body: "Discuss retreats centred on movement, breathwork, fitness, holistic wellbeing or a combination of practices.", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85" }
  ];

  return <SiteChrome><main style={{ background: "#fbfaf7", color: "#203a32" }}>
    <section style={{ minHeight: 550, display: "flex", alignItems: "center", padding: "76px 7%", color: "#fff", background: "linear-gradient(90deg,rgba(13,35,29,.9),rgba(13,35,29,.5) 65%,rgba(13,35,29,.15)),url('https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=2000&q=88') center/cover" }}>
      <div style={{ maxWidth: 790, margin: "0 auto", width: "100%" }}>
        <div style={{ color: "#e8cda2", letterSpacing: 2.3, fontSize: 11, fontWeight: 700 }}>HOST YOUR RETREAT · GOA, INDIA</div>
        <h1 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: "clamp(44px,6vw,72px)", lineHeight: 1.06, margin: "22px 0 18px", maxWidth: 740 }}>Bring your community together in Goa.</h1>
        <p style={{ maxWidth: 660, color: "#edf1ed", fontSize: 17, lineHeight: 1.85 }}>You bring the people and the programme. We help you explore accommodation, practice space and the arrangements your retreat group needs.</p>
        <a href="#retreat-enquiry" style={{ display: "inline-flex", alignItems: "center", padding: "15px 21px", borderRadius: 4, background: "#e8cda2", color: "#203a32", textDecoration: "none", fontWeight: 700, fontSize: 13, marginTop: 18 }}>Discuss your retreat <ArrowRight size={16} style={{ marginLeft: 9 }}/></a>
      </div>
    </section>

    <section style={{ maxWidth: 1160, margin: "0 auto", padding: "72px 24px" }}>
      <div style={{ maxWidth: 780, margin: "0 auto 38px", textAlign: "center" }}>
        <div style={{ color: "#b18b58", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>FOR TEACHERS, FACILITATORS & RETREAT LEADERS</div>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(32px,4vw,46px)", lineHeight: 1.15, fontWeight: 500, margin: "15px 0" }}>You bring the group. We help plan the stay.</h2>
        <p style={{ color: "#66766e", lineHeight: 1.85, fontSize: 15 }}>Whether you are planning your first retreat or an established annual gathering, start with your group’s needs. Share your preferred dates, room requirements and session format. We will review the request and discuss what can be arranged.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 18 }}>
        {[
          { icon: <Users/>, title: "Your own community", body: "Invite your students, clients, members or friends. You remain the organiser and lead your own retreat programme." },
          { icon: <MapPin/>, title: "A Goa setting", body: "Explore a coastal Goa base for your group, with property and venue arrangements discussed for your dates." },
          { icon: <CalendarDays/>, title: "A format shaped by you", body: "Yoga, meditation, movement, mindfulness or a mixed retreat. Tell us what your schedule requires." },
          { icon: <CheckCircle2/>, title: "Clear arrangements", body: "Room availability, practice space, meals, services, pricing and booking terms are checked before commitment." }
        ].map(item => <article key={item.title} style={{ background: "#fff", border: "1px solid #e9e6df", borderRadius: 9, padding: 24 }}>
          <div style={{ color: "#b18b58" }}>{item.icon}</div><h3 style={{ fontSize: 18, margin: "14px 0 8px" }}>{item.title}</h3><p style={{ color: "#66766e", fontSize: 14, lineHeight: 1.75, margin: 0 }}>{item.body}</p>
        </article>)}
      </div>
    </section>

    <section style={{ background: "#f0eee7", padding: "70px 24px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div style={{ maxWidth: 760, marginBottom: 32 }}><div style={{ color: "#b18b58", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>RETREAT FORMATS</div><h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(32px,4vw,44px)", fontWeight: 500, margin: "13px 0" }}>What kind of retreat are you planning?</h2><p style={{ color: "#66766e", lineHeight: 1.8 }}>Examples of group formats we can discuss. The final programme, teachers, sessions and specialist services are arranged with the organiser and confirmed separately.</p></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 20 }}>
          {cards.map(card => <article key={card.title} style={{ background: "#fff", borderRadius: 9, overflow: "hidden" }}><img src={card.image} alt={card.title + " retreat"} loading="lazy" style={{ width: "100%", height: 205, objectFit: "cover", display: "block" }}/><div style={{ padding: 23 }}><h3 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: 23, margin: "0 0 9px" }}>{card.title}</h3><p style={{ color: "#66766e", fontSize: 14, lineHeight: 1.75, margin: 0 }}>{card.body}</p></div></article>)}
        </div>
      </div>
    </section>

    <section style={{ maxWidth: 1160, margin: "0 auto", padding: "74px 24px" }}>
      <div style={{ maxWidth: 780, margin: "0 auto 38px", textAlign: "center" }}>
        <div style={{ color: "#b18b58", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>TWO GOA VENUES TO EXPLORE</div>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(32px,4vw,46px)", lineHeight: 1.15, fontWeight: 500, margin: "15px 0" }}>Find a setting that suits your retreat.</h2>
        <p style={{ color: "#66766e", lineHeight: 1.85, fontSize: 15 }}>We can discuss retreat hosting at Alpa Viram Retreat and Nalanda Retreat in Goa. Share your dates, group size and programme so we can check which venue may suit your plans.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
        <article style={{ background: "#fff", border: "1px solid #e9e6df", borderRadius: 9, overflow: "hidden" }}>
          <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85" alt="Wellness retreat setting at Alpa Viram Retreat in Goa" loading="lazy" style={{ width: "100%", height: 245, objectFit: "cover", display: "block" }}/>
          <div style={{ padding: 25 }}>
            <div style={{ color: "#b18b58", letterSpacing: 1.6, fontSize: 10, fontWeight: 700 }}>MANDREM · NORTH GOA</div>
            <h3 style={{ fontFamily: "Georgia,serif", fontSize: 28, fontWeight: 500, margin: "12px 0" }}>Alpa Viram Retreat</h3>
            <p style={{ color: "#66766e", fontSize: 14, lineHeight: 1.8 }}>A retreat setting with 16 rooms across Deluxe and Family categories, three yoga shalas, a swimming pool and Ayurveda treatment facilities. A good option to discuss for groups seeking dedicated practice spaces and wellness experiences.</p>
            <p style={{ color: "#66766e", fontSize: 13, lineHeight: 1.75 }}>Room allocation, group capacity, meals, practice-space use and treatment options are checked for the requested dates.</p>
            <Link href="/alpa-viram-retreat-goa" style={{ display: "inline-flex", color: "#244c43", fontWeight: 700, fontSize: 13, marginTop: 8, textDecoration: "none" }}>Explore Alpa Viram Retreat →</Link>
          </div>
        </article>
        <article style={{ background: "#fff", border: "1px solid #e9e6df", borderRadius: 9, overflow: "hidden" }}>
          <img src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85" alt="Coastal retreat atmosphere at Nalanda Retreat in Goa" loading="lazy" style={{ width: "100%", height: 245, objectFit: "cover", display: "block" }}/>
          <div style={{ padding: 25 }}>
            <div style={{ color: "#b18b58", letterSpacing: 1.6, fontSize: 10, fontWeight: 700 }}>MANDREM · NORTH GOA</div>
            <h3 style={{ fontFamily: "Georgia,serif", fontSize: 28, fontWeight: 500, margin: "12px 0" }}>Nalanda Retreat</h3>
            <p style={{ color: "#66766e", fontSize: 14, lineHeight: 1.8 }}>A coastal retreat property with accommodation, daily yoga and Ayurveda and Panchakarma wellness options. Groups can enquire about a complete stay with meals and retreat arrangements.</p>
            <p style={{ color: "#66766e", fontSize: 13, lineHeight: 1.75 }}>Room categories, practice areas, programme suitability, group capacity and all inclusions must be confirmed for the requested dates.</p>
            <Link href="https://nalandaretreat.com" target="_blank" rel="noreferrer" style={{ display: "inline-flex", color: "#244c43", fontWeight: 700, fontSize: 13, marginTop: 8, textDecoration: "none" }}>Discover Nalanda Retreat →</Link>
          </div>
        </article>
      </div>
      <div style={{ marginTop: 30, padding: 24, border: "1px solid #e7e4dc", borderRadius: 8, background: "#f5f3ed" }}>
        <h3 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: 23, margin: "0 0 10px" }}>What we can help coordinate</h3>
        <p style={{ color: "#66766e", fontSize: 14, lineHeight: 1.8, margin: 0 }}>Venue selection · Rooming plans · Meals · Yoga and practice spaces · Ayurveda and wellness options · Local transfers · Group arrival arrangements · Enquiry and booking coordination. Each service is subject to venue availability and written confirmation.</p>
      </div>
    </section>

    <section style={{ background: "#173d35", color: "#fff", padding: "68px 24px" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}><div style={{ textAlign: "center", maxWidth: 740, margin: "0 auto 34px" }}><div style={{ color: "#e8cda2", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>FROM FIRST ENQUIRY TO CONFIRMED PLAN</div><h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(32px,4vw,44px)", fontWeight: 500, margin: "14px 0" }}>A straightforward planning process.</h2></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 22 }}>
          {[["01","Share your idea","Tell us the retreat format, preferred dates and expected group size."],["02","Review the requirements","We check room availability, practice-space needs, meals and relevant services."],["03","Receive the proposal","We discuss the suitable arrangement, pricing, payment schedule and cancellation terms."],["04","Confirm the details","The retreat is confirmed only after written terms and the required payment are agreed."]].map(([number,title,body]) => <div key={number} style={{ borderTop: "1px solid #71887d", paddingTop: 18 }}><div style={{ color: "#e8cda2", fontFamily: "Georgia,serif", fontSize: 27 }}>{number}</div><h3 style={{ fontSize: 17, margin: "12px 0 8px" }}>{title}</h3><p style={{ color: "#d5e0d9", fontSize: 13, lineHeight: 1.75, margin: 0 }}>{body}</p></div>)}
        </div>
      </div>
    </section>

    <section id="retreat-enquiry" style={{ background: "#fff", padding: "74px 24px" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0,.8fr) minmax(0,1.2fr)", gap: 42, alignItems: "start" }}>
        <div><div style={{ color: "#b18b58", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>START A CONVERSATION</div><h2 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: "clamp(34px,4vw,48px)", lineHeight: 1.12, margin: "14px 0" }}>Tell us about the retreat you want to host.</h2><p style={{ color: "#66766e", lineHeight: 1.85, fontSize: 15 }}>Share whatever you know so far, even if your dates or group size are not final. We will review your enquiry and discuss whether the venue and arrangements are suitable.</p><p style={{ color: "#66766e", lineHeight: 1.8, fontSize: 13 }}>This form is an initial enquiry, not a reservation. Availability, capacity, facilities, pricing, deposit and cancellation terms are confirmed in writing.</p></div>
        <form onSubmit={submit} style={{ display: "grid", gap: 14, background: "#fbfaf7", padding: 24, borderRadius: 9, border: "1px solid #e7e7df" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(205px,1fr))", gap: 13 }}>
            <label style={labelStyle}>Your name *<input required autoComplete="name" style={inputStyle} value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Full name"/></label>
            <label style={labelStyle}>Email address<input type="email" autoComplete="email" style={inputStyle} value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label>
            <label style={labelStyle}>WhatsApp / phone<input type="tel" autoComplete="tel" style={inputStyle} value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="+ country code and number"/></label>
            <label style={labelStyle}>Country<input autoComplete="country-name" style={inputStyle} value={form.country} onChange={e=>update("country",e.target.value)} placeholder="Your country"/></label>
            <label style={labelStyle}>Preferred arrival<input type="date" min={new Date().toISOString().slice(0,10)} style={inputStyle} value={form.arrival} onChange={e=>update("arrival",e.target.value)}/></label>
            <label style={labelStyle}>Preferred departure<input type="date" min={form.arrival || new Date().toISOString().slice(0,10)} style={inputStyle} value={form.departure} onChange={e=>update("departure",e.target.value)}/></label>
            <label style={labelStyle}>Expected group size<select style={inputStyle} value={form.group} onChange={e=>update("group",e.target.value)}>{["5–9","10–15","16–20","21–30","31–40","40+","Not decided"].map(v=><option key={v}>{v}</option>)}</select></label>
            <label style={labelStyle}>Retreat format<select style={inputStyle} value={form.format} onChange={e=>update("format",e.target.value)}>{["Yoga","Meditation & mindfulness","Ayurveda & wellness","Fitness & movement","Women’s retreat","Spiritual retreat","Mixed / other"].map(v=><option key={v}>{v}</option>)}</select></label>
          </div>
          <label style={labelStyle}>What do you need from the venue?<select style={inputStyle} value={form.requirement} onChange={e=>update("requirement",e.target.value)}>{["Accommodation for the group","Accommodation and meals","Accommodation and practice space","Practice space only","Not sure yet"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label style={labelStyle}>Tell us about your retreat<textarea rows={5} style={{ ...inputStyle, resize: "vertical" }} value={form.details} onChange={e=>update("details",e.target.value)} placeholder="Programme, room preferences, session schedule, meal requirements, facilities needed, organiser website or social profile…"/></label>
          <button type="submit" disabled={sending} style={{ border: 0, borderRadius: 5, padding: 15, background: "#244c43", color: "#fff", fontWeight: 700, cursor: sending ? "wait" : "pointer", display: "inline-flex", justifyContent: "center", alignItems: "center", gap: 9 }}>{sending ? "Sending enquiry…" : "Send retreat enquiry"} <ArrowRight size={16}/></button>
          {sent && <div role="status" style={{ display: "flex", gap: 9, alignItems: "center", color: "#226344", fontSize: 14 }}><CheckCircle2 size={19}/>Thank you. Your retreat enquiry has been submitted.</div>}
          {error && <p role="alert" style={{ color: "#a32626", margin: 0 }}>{error}</p>}
          <small style={{ color: "#748078", lineHeight: 1.65 }}>Please provide at least one contact method: email or WhatsApp / phone. Your enquiry does not reserve rooms or confirm a retreat. Group capacity, availability, facilities, pricing, deposit and cancellation terms are confirmed in writing.</small>
        </form>
      </div>
    </section>
  </main></SiteChrome>;
}
