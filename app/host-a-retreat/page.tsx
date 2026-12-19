"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import SiteChrome from "../components/SiteChrome";
import RetreatPlanningTools from "./RetreatPlanningTools";
import { ArrowRight, CheckCircle2, CalendarDays, Users, MapPin } from "lucide-react";

type FormState = { name: string; email: string; phone: string; country: string; destination: string; venue: string; arrival: string; departure: string; group: string; format: string; requirement: string; budget: string; roomPlan: string; transport: string; website: string; details: string };
const initial: FormState = { name: "", email: "", phone: "", country: "", destination: "Goa", venue: "Recommend a suitable venue", arrival: "", departure: "", group: "10–15", format: "Yoga", requirement: "Accommodation for the group", budget: "", roomPlan: "A mix of twin and shared rooms", transport: "Airport transfers required", website: "", details: "" };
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
    const message = ["HOST A RETREAT ENQUIRY", `Destination: ${form.destination}`, `Venue preference: ${form.venue}`, `Retreat format: ${form.format}`, `Expected group size: ${form.group}`, `Room plan: ${form.roomPlan}`, `Venue requirement: ${form.requirement}`, `Transport: ${form.transport}`, form.website ? `Organiser website/social: ${form.website}` : "", form.details ? `Additional details: ${form.details}` : ""].filter(Boolean).join("\n");
    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        name: form.name, email: form.email, phone: form.phone, country: form.country, destination: `${form.destination}, India`,
        date: form.arrival, departure: form.departure, travellers: form.group, children: "0",
        interests: `Host a retreat — ${form.format}`, hotel: `${form.venue}; ${form.requirement}; ${form.roomPlan}; ${form.transport}`, budget: form.budget, website: form.website, package: `Host a retreat in ${form.destination}`, message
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

  return <SiteChrome><main style={{ background: "#fbfaf7", color: "#203a32" }}>\n    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Can I bring my own yoga teacher or retreat facilitator?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Organisers can bring and lead their own community and programme. Share facilitator and session requirements so venue arrangements can be discussed." } },
        { "@type": "Question", "name": "Which venues can I enquire about?", "acceptedAnswer": { "@type": "Answer", "text": "You can enquire about Alpa Viram Retreat and Nalanda Retreat in Goa. Suitability, room inventory, facilities and availability are checked individually." } },
        { "@type": "Question", "name": "Can accommodation and meals be included?", "acceptedAnswer": { "@type": "Answer", "text": "Accommodation and meals can be discussed in a group proposal. Meal plans, room types, rates and inclusions depend on the selected property and are confirmed in writing." } },
        { "@type": "Question", "name": "Can you arrange airport transfers for retreat participants?", "acceptedAnswer": { "@type": "Answer", "text": "Group and individual transfers can be discussed as an additional travel requirement." } }
      ]
    }) }} />

    <section style={{ minHeight: 550, display: "flex", alignItems: "center", padding: "76px 7%", color: "#fff", background: "linear-gradient(90deg,rgba(13,35,29,.9),rgba(13,35,29,.5) 65%,rgba(13,35,29,.15)),url('https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=2000&q=88') center/cover" }}>
      <div style={{ maxWidth: 790, margin: "0 auto", width: "100%" }}>
        <div style={{ color: "#e8cda2", letterSpacing: 2.3, fontSize: 11, fontWeight: 700 }}>HOST YOUR RETREAT · DESTINATIONS ACROSS INDIA</div>
        <h1 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: "clamp(44px,6vw,72px)", lineHeight: 1.06, margin: "22px 0 18px", maxWidth: 740 }}>Host your retreat in India.</h1>
        <p style={{ maxWidth: 660, color: "#edf1ed", fontSize: 17, lineHeight: 1.85 }}>From Goa’s coast to the foothills of the Himalayas, explore retreat destinations and group arrangements with India Uncharted.</p>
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
          { icon: <MapPin/>, title: "Retreats across India", body: "Explore destinations including Goa, Rishikesh, Kerala, Rajasthan and Himachal Pradesh." },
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

    <section style={{ maxWidth: 1080, margin: "0 auto", padding: "72px 24px" }}>
      <div style={{ maxWidth: 780 }}>
        <div style={{ color: "#b18b58", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>RETREAT PLANNING IN GOA</div>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(30px,4vw,43px)", fontWeight: 500, lineHeight: 1.18, margin: "14px 0" }}>A practical guide to hosting a retreat in Goa</h2>
        <p style={{ color: "#66766e", lineHeight: 1.9, fontSize: 15 }}>Goa is a popular setting for group retreats because organisers can combine a coastal environment with yoga, movement, mindful time and local experiences. The right venue depends on the purpose of your programme: some groups need quiet practice areas and a simple daily routine, while others need a full stay with meals, wellness facilities and help coordinating arrivals.</p>
        <p style={{ color: "#66766e", lineHeight: 1.9, fontSize: 15 }}>India Uncharted helps retreat leaders explore venue and travel arrangements in Goa. You remain responsible for your teaching, participants and retreat programme. We discuss the practical stay requirements with the property and help clarify what can be provided for your dates before you make a commitment.</p>
        <h3 style={{ fontFamily: "Georgia,serif", fontSize: 25, fontWeight: 500, margin: "30px 0 10px" }}>What should you plan before choosing a retreat venue?</h3>
        <p style={{ color: "#66766e", lineHeight: 1.9, fontSize: 15 }}>Start with your expected group size, preferred dates and the number of nights you want to stay. Consider whether participants need single, twin or shared rooms, whether meals should be included, and how much dedicated practice space your daily schedule requires. If your retreat includes Ayurveda or other specialist wellness services, list those requirements separately so the property can confirm availability and suitability.</p>
        <ul style={{ color: "#66766e", lineHeight: 2, paddingLeft: 22, fontSize: 14 }}>
          <li>Approximate number of participants and room-sharing preferences.</li>
          <li>Arrival and departure dates, including flexibility around the dates.</li>
          <li>Daily session timings and the type of practice space required.</li>
          <li>Meal preferences, dietary needs and any planned group dinners.</li>
          <li>Transfers from the airport or railway station and local transport needs.</li>
          <li>Any optional Ayurveda, wellness or local experiences you want to discuss.</li>
        </ul>
        <h3 style={{ fontFamily: "Georgia,serif", fontSize: 25, fontWeight: 500, margin: "30px 0 10px" }}>What can India Uncharted help coordinate?</h3>
        <p style={{ color: "#66766e", lineHeight: 1.9, fontSize: 15 }}>Depending on the venue and availability, we can discuss accommodation, room allocation, meals, yoga or activity spaces, wellness options, group transfers and local arrangements. We can also help you compare the two featured Goa properties for your dates. The final scope, rates, inclusions and responsibilities are set out in the written proposal so that organisers and participants know what is included.</p>
        <p style={{ color: "#66766e", lineHeight: 1.9, fontSize: 15 }}>If you are still shaping your itinerary, you can also explore our <a href="/goa-wellness-holidays" style={{ color: "#244c43", fontWeight: 700 }}>Goa wellness holidays</a> and <a href="/experiences" style={{ color: "#244c43", fontWeight: 700 }}>local experiences</a> for ideas that may complement your group programme.</p>
      </div>
    </section>

    <section style={{ background: "#f0eee7", padding: "68px 24px" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ maxWidth: 760, marginBottom: 28 }}>
          <div style={{ color: "#b18b58", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>HOSTING QUESTIONS</div>
          <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(30px,4vw,42px)", fontWeight: 500, margin: "13px 0" }}>Frequently asked questions about hosting a retreat in Goa</h2>
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          {[
            ["Can I bring my own yoga teacher or retreat facilitator?", "Yes. The page is designed for organisers who bring and lead their own community and programme. Share the facilitator and session requirements so the venue arrangements can be discussed."],
            ["Which venues can I enquire about?", "You can enquire about Alpa Viram Retreat and Nalanda Retreat in Goa. Suitability, room inventory, facilities and availability are checked individually for your dates."],
            ["What is the minimum group size?", "There is no fixed minimum published here. Tell us your expected group size and we will check whether a suitable arrangement is possible."],
            ["Can accommodation and meals be included?", "They can be discussed as part of a group proposal. Meal plans, room types, rates and inclusions depend on the selected property and must be confirmed in writing."],
            ["Can you arrange airport transfers for retreat participants?", "Group and individual transfers can be discussed as an additional travel requirement. Share arrival details and approximate passenger numbers in your enquiry."],
            ["How far in advance should I enquire?", "Earlier enquiries generally allow more time to check dates, room allocations and practice-space requirements. If your dates are flexible, mention alternative weeks in the enquiry."],
            ["Do I need to pay a deposit to hold the venue?", "A booking is not confirmed by submitting the enquiry. Any deposit, payment schedule, cancellation conditions and confirmation deadline will be provided in the proposal before you commit."],
            ["Can you help with Ayurveda or wellness activities?", "You can request information about available wellness options at the selected property. Specific treatments, practitioners, schedules and suitability must be confirmed directly for the dates requested."]
          ].map(([question,answer]) => <article key={question} style={{ background: "#fff", border: "1px solid #e6e2d9", borderRadius: 7, padding: "19px 21px" }}><h3 style={{ fontSize: 16, margin: "0 0 8px", color: "#203a32" }}>{question}</h3><p style={{ color: "#66766e", fontSize: 14, lineHeight: 1.8, margin: 0 }}>{answer}</p></article>)}
        </div>
      </div>
    </section>

    <section style={{ background: "#173d35", color: "#fff", padding: "68px 24px" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}><div style={{ textAlign: "center", maxWidth: 740, margin: "0 auto 34px" }}><div style={{ color: "#e8cda2", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>FROM FIRST ENQUIRY TO CONFIRMED PLAN</div><h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(32px,4vw,44px)", fontWeight: 500, margin: "14px 0" }}>A straightforward planning process.</h2></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 22 }}>
          {[["01","Share your idea","Tell us the retreat format, preferred dates and expected group size."],["02","Review the requirements","We check room availability, practice-space needs, meals and relevant services."],["03","Receive the proposal","We discuss the suitable arrangement, pricing, payment schedule and cancellation terms."],["04","Confirm the details","The retreat is confirmed only after written terms and the required payment are agreed."]].map(([number,title,body]) => <div key={number} style={{ borderTop: "1px solid #71887d", paddingTop: 18 }}><div style={{ color: "#e8cda2", fontFamily: "Georgia,serif", fontSize: 27 }}>{number}</div><h3 style={{ fontSize: 17, margin: "12px 0 8px" }}>{title}</h3><p style={{ color: "#d5e0d9", fontSize: 13, lineHeight: 1.75, margin: 0 }}>{body}</p></div>)}
        </div>
      </div>
    </section>

    <RetreatPlanningTools />

    <section style={{ maxWidth: 1160, margin: "0 auto", padding: "70px 24px" }}>
      <div style={{ maxWidth: 760, marginBottom: 30 }}><div style={{ color: "#b18b58", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>EXPLORE INDIA</div><h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(32px,4vw,44px)", fontWeight: 500, margin: "13px 0" }}>Choose a destination for your retreat</h2><p style={{ color: "#66766e", lineHeight: 1.8 }}>Explore the character of each region and tell us where you would like to host your group. Venue options are researched and confirmed based on your requirements.</p></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 16 }}>
        {[
          ["Goa","Coastal yoga and wellness retreats","/host-a-retreat/goa","https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=85"],
          ["Rishikesh","Yoga, meditation and spiritual journeys","/host-a-retreat/rishikesh","https://images.unsplash.com/photo-1609948543911-6f4f2f7f6c3d?auto=format&fit=crop&w=800&q=85"],
          ["Kerala","Ayurveda and nature-based wellbeing","/host-a-retreat/kerala","https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=85"],
          ["Rajasthan","Heritage and cultural retreats","/host-a-retreat/rajasthan","https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=85"],
          ["Himachal Pradesh","Mountain and nature retreats","/host-a-retreat/himachal-pradesh","https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=85"]
        ].map(([name,description,href,image])=><Link key={name} href={href} style={{background:"#fff",border:"1px solid #e9e6df",borderRadius:8,overflow:"hidden",textDecoration:"none",color:"#203a32"}}><img src={image} alt={name+" retreat destination in India"} loading="lazy" style={{width:"100%",height:160,objectFit:"cover",display:"block"}}/><div style={{padding:18}}><h3 style={{fontFamily:"Georgia,serif",fontSize:23,fontWeight:500,margin:"0 0 7px"}}>{name}</h3><p style={{fontSize:13,color:"#66766e",lineHeight:1.6,margin:0}}>{description}</p><b style={{display:"block",fontSize:12,marginTop:13}}>Explore destination →</b></div></Link>)}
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
            <label style={labelStyle}>Preferred destination<select style={inputStyle} value={form.destination} onChange={e=>update("destination",e.target.value)}>{["Goa","Rishikesh","Kerala","Rajasthan","Himachal Pradesh","Open to suggestions"].map(v=><option key={v}>{v}</option>)}</select></label>\n            <label style={labelStyle}>Preferred venue<select style={inputStyle} value={form.venue} onChange={e=>update("venue",e.target.value)}>{["Recommend a suitable venue","Alpa Viram Retreat — Goa","Nalanda Retreat — Goa","I have another venue in mind"].map(v=><option key={v}>{v}</option>)}</select></label>\n            <label style={labelStyle}>Preferred arrival<input type="date" min={new Date().toISOString().slice(0,10)} style={inputStyle} value={form.arrival} onChange={e=>update("arrival",e.target.value)}/></label>
            <label style={labelStyle}>Preferred departure<input type="date" min={form.arrival || new Date().toISOString().slice(0,10)} style={inputStyle} value={form.departure} onChange={e=>update("departure",e.target.value)}/></label>
            <label style={labelStyle}>Expected group size<select style={inputStyle} value={form.group} onChange={e=>update("group",e.target.value)}>{["5–9","10–15","16–20","21–30","31–40","40+","Not decided"].map(v=><option key={v}>{v}</option>)}</select></label>
            <label style={labelStyle}>Retreat format<select style={inputStyle} value={form.format} onChange={e=>update("format",e.target.value)}>{["Yoga","Meditation & mindfulness","Ayurveda & wellness","Fitness & movement","Women’s retreat","Spiritual retreat","Mixed / other"].map(v=><option key={v}>{v}</option>)}</select></label>
          </div>
          <label style={labelStyle}>Room-sharing preference<select style={inputStyle} value={form.roomPlan} onChange={e=>update("roomPlan",e.target.value)}>{["A mix of twin and shared rooms","Single occupancy","Twin sharing","Shared / dormitory style","Not decided"].map(v=><option key={v}>{v}</option>)}</select></label>\n          <label style={labelStyle}>Approximate budget per participant<select style={inputStyle} value={form.budget} onChange={e=>update("budget",e.target.value)}>{["Not decided","Under ₹20,000","₹20,000–₹35,000","₹35,000–₹50,000","₹50,000–₹75,000","Above ₹75,000","Please advise"].map(v=><option key={v}>{v}</option>)}</select></label>\n          <label style={labelStyle}>Transport<select style={inputStyle} value={form.transport} onChange={e=>update("transport",e.target.value)}>{["Airport transfers required","Local transport required","Both airport and local transport","No transport needed","Not sure"].map(v=><option key={v}>{v}</option>)}</select></label>\n          <label style={labelStyle}>What do you need from the venue?<select style={inputStyle} value={form.requirement} onChange={e=>update("requirement",e.target.value)}>{["Accommodation for the group","Accommodation and meals","Accommodation and practice space","Practice space only","Not sure yet"].map(v=><option key={v}>{v}</option>)}</select></label>
          <label style={labelStyle}>Your website or social profile (optional)<input type="url" style={inputStyle} value={form.website} onChange={e=>update("website",e.target.value)} placeholder="https://…"/></label>\n          <label style={labelStyle}>Tell us about your retreat<textarea rows={5} style={{ ...inputStyle, resize: "vertical" }} value={form.details} onChange={e=>update("details",e.target.value)} placeholder="Programme, room preferences, session schedule, meal requirements, facilities needed, organiser website or social profile…"/></label>
          <button type="submit" disabled={sending} style={{ border: 0, borderRadius: 5, padding: 15, background: "#244c43", color: "#fff", fontWeight: 700, cursor: sending ? "wait" : "pointer", display: "inline-flex", justifyContent: "center", alignItems: "center", gap: 9 }}>{sending ? "Sending enquiry…" : "Send retreat enquiry"} <ArrowRight size={16}/></button>
          {sent && <div role="status" style={{ display: "flex", gap: 9, alignItems: "center", color: "#226344", fontSize: 14 }}><CheckCircle2 size={19}/>Thank you. Your retreat enquiry has been submitted.</div>}
          {error && <p role="alert" style={{ color: "#a32626", margin: 0 }}>{error}</p>}
          <small style={{ color: "#748078", lineHeight: 1.65 }}>Please provide at least one contact method: email or WhatsApp / phone. Your enquiry does not reserve rooms or confirm a retreat. Group capacity, availability, facilities, pricing, deposit and cancellation terms are confirmed in writing.</small>
        </form>
      </div>
    </section>
  </main></SiteChrome>;
}
