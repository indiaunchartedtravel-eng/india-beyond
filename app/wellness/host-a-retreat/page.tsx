"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Users, CalendarDays, BedDouble, Utensils, Car, Compass, HeartHandshake, Mountain, Waves, Leaf, Sparkles, Mail, ClipboardList } from "lucide-react";

const field: React.CSSProperties = { width: "100%", minWidth: 0, padding: "13px 14px", border: "1px solid #d9e1da", borderRadius: 6, background: "#fff", color: "#18382f", font: "inherit" };
const label: React.CSSProperties = { display: "grid", gap: 7, color: "#43564d", fontSize: 13, fontWeight: 600 };
const eyebrow: React.CSSProperties = { color: "#9a7747", letterSpacing: 2, fontSize: 11, fontWeight: 700 };
const heading: React.CSSProperties = { fontFamily: "Georgia,serif", fontWeight: 500, fontSize: "clamp(30px,4vw,43px)", lineHeight: 1.15, color: "#1b382f", margin: "13px 0 16px" };
const copy: React.CSSProperties = { color: "#62736a", lineHeight: 1.85, fontSize: 15 };

const destinations = [
  { name: "Goa", region: "West coast", mood: "Beach yoga, Ayurveda and relaxed coastal retreats", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85", icon: <Waves size={18}/> },
  { name: "Kerala", region: "South India", mood: "Ayurveda, nature, backwaters and restorative stays", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85", icon: <Leaf size={18}/> },
  { name: "Rishikesh & Uttarakhand", region: "Himalayan foothills", mood: "Yoga, meditation, ashrams and riverside settings", image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=900&q=85", icon: <Mountain size={18}/> },
  { name: "Himachal Pradesh", region: "North India", mood: "Mountain retreats, mindful walks and quiet practice", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85", icon: <Mountain size={18}/> },
  { name: "Karnataka", region: "South India", mood: "Yoga, nature retreats and wellness near Mysuru", image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=85", icon: <Leaf size={18}/> },
  { name: "Tamil Nadu", region: "South India", mood: "Traditional wellness, yoga and cultural experiences", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=85", icon: <Sparkles size={18}/> },
  { name: "Maharashtra", region: "West India", mood: "Nature-led wellness escapes close to Pune and Mumbai", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85", icon: <Compass size={18}/> },
  { name: "Rajasthan", region: "North-west India", mood: "Heritage settings, desert calm and culture-led retreats", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=85", icon: <Sparkles size={18}/> }
];

const services = [
  { icon: <BedDouble/>, title: "Retreat accommodation", text: "Room options for your group, from shared and twin rooms to private rooms, subject to venue availability." },
  { icon: <Compass/>, title: "Venue and practice space", text: "Discuss yoga shalas, meditation spaces, open-air practice areas and the facilities your programme needs." },
  { icon: <Utensils/>, title: "Meals and dietary needs", text: "Coordinate meal plans and communicate vegetarian, vegan and other dietary requirements with the selected venue." },
  { icon: <Car/>, title: "Airport transfers and transport", text: "Arrange group transfers, local vehicles and transport for excursions where available and confirmed." },
  { icon: <ClipboardList/>, title: "Programme and local experiences", text: "Build a practical schedule with free time, cultural visits, nature experiences or optional wellness activities." },
  { icon: <HeartHandshake/>, title: "On-ground coordination", text: "Have one planning contact for the arrangements included in your confirmed proposal and practical support during the stay." }
];

const steps = [
  { title: "Tell us about your group", text: "Share your preferred dates, group size, destination ideas, retreat style and the kind of experience you want to offer." },
  { title: "We shape the options", text: "We review suitable locations and venues, then discuss accommodation, practice space, meals, transfers and activities." },
  { title: "Receive a clear proposal", text: "You receive a written plan with the proposed venue, rooming, services, inclusions, exclusions, price and payment terms." },
  { title: "Confirm and prepare", text: "Once you approve the proposal and complete the agreed booking payment, we coordinate the confirmed arrangements and pre-arrival details." }
];

export default function HostARetreatPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", country: "", destination: "Not sure yet — help me choose",
    arrival: "", departure: "", groupSize: "10–15", retreatType: "Yoga retreat",
    accommodation: "Accommodation for the group", practiceSpace: "Yes, a dedicated practice space",
    meals: "Meals for the group", transfers: "Airport and local group transfers",
    budget: "", organiser: "", message: "", website: ""
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof typeof form, value: string) => setForm(old => ({ ...old, [key]: value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true); setSent(false); setError("");
    const details = [
      "HOST A RETREAT IN INDIA — GROUP ENQUIRY",
      "Preferred destination: " + form.destination,
      "Retreat format: " + form.retreatType,
      "Expected group size: " + form.groupSize,
      "Organiser / teacher website or social profile: " + (form.organiser || "Not provided"),
      "Accommodation: " + form.accommodation,
      "Practice space: " + form.practiceSpace,
      "Meals: " + form.meals,
      "Transfers: " + form.transfers,
      "Indicative budget per person: " + (form.budget || "Not provided"),
      "Additional requirements: " + (form.message || "Not provided")
    ].join("\n");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, email: form.email, phone: form.phone, country: form.country,
          destination: form.destination === "Not sure yet — help me choose" ? "India — destination guidance requested" : form.destination,
          date: form.arrival, departure: form.departure, travellers: form.groupSize,
          interests: form.retreatType, package: "Host a Retreat in India", message: details,
          website: form.website
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not send your enquiry. Please try again.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please email hello@indiabeyond.in.");
    } finally { setSending(false); }
  }

  return <main style={{ background: "#f8f7f2", color: "#1b332d", minHeight: "100vh" }}>
    <header style={{ background: "#fff", borderBottom: "1px solid #e6e8e1", padding: "17px 6%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
      <Link href="/" style={{ color: "#244c43", textDecoration: "none", fontWeight: 700, letterSpacing: 1.3 }}>INDIA BEYOND <span style={{ fontWeight: 400 }}>· WELLNESS</span></Link>
      <nav style={{ display: "flex", gap: 20, alignItems: "center", fontSize: 13, flexWrap: "wrap" }}>
        <Link href="/wellness/india" style={{ color: "#52635b", textDecoration: "none" }}>Explore retreats in India</Link>
        <a href="#retreat-enquiry" style={{ color: "#244c43", textDecoration: "none", fontWeight: 700 }}>Plan your group <ArrowRight size={14} style={{ verticalAlign: "middle" }}/></a>
      </nav>
    </header>

    <section style={{ background: "linear-gradient(105deg,rgba(14,39,32,.94),rgba(19,54,44,.68)),url('https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=2000&q=85') center/cover", color: "#fff", padding: "clamp(76px,10vw,124px) 7% 100px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div style={{ color: "#e7cda4", letterSpacing: 2.2, fontSize: 11, fontWeight: 700 }}>GROUP YOGA & WELLNESS RETREATS · INDIA</div>
        <h1 style={{ fontFamily: "Georgia,serif", fontWeight: 500, fontSize: "clamp(43px,6.5vw,76px)", lineHeight: 1.05, maxWidth: 850, margin: "20px 0" }}>Bring your group to India. We’ll help take care of the arrangements.</h1>
        <p style={{ maxWidth: 720, color: "#e7eee9", fontSize: 17, lineHeight: 1.85 }}>Planning a yoga retreat, meditation holiday or wellness escape for your students? We help retreat leaders organise stays across India — from choosing the right destination and accommodation to practice space, meals, transfers and local experiences.</p>
        <div style={{ display: "flex", gap: 13, flexWrap: "wrap", marginTop: 28 }}>
          <a href="#retreat-enquiry" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#e5c99b", color: "#1c392f", padding: "15px 21px", borderRadius: 5, textDecoration: "none", fontWeight: 700 }}>Plan a group retreat <ArrowRight size={17}/></a>
          <a href="#destinations" style={{ display: "inline-flex", alignItems: "center", gap: 9, border: "1px solid rgba(255,255,255,.6)", color: "#fff", padding: "14px 19px", borderRadius: 5, textDecoration: "none", fontWeight: 600 }}>Explore destinations <MapPin size={16}/></a>
        </div>
        <div style={{ display: "flex", gap: 25, flexWrap: "wrap", marginTop: 35, color: "#e8eee9", fontSize: 12 }}>
          <span><CheckCircle2 size={15} style={{verticalAlign:"middle",marginRight:7}}/>For yoga teachers and retreat leaders</span>
          <span><CheckCircle2 size={15} style={{verticalAlign:"middle",marginRight:7}}/>Small and larger groups</span>
          <span><CheckCircle2 size={15} style={{verticalAlign:"middle",marginRight:7}}/>Multiple destinations across India</span>
        </div>
      </div>
    </section>

    <section style={{ background: "#fff", borderBottom: "1px solid #e9ebe5" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "22px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 18 }}>
        {[["One planning contact","For the arrangements agreed in your proposal"],["Made for groups","From small retreats to larger communities"],["Your retreat, your way","Choose the destination and programme style"],["Clear before you book","Written inclusions, pricing and terms"]].map(([title,desc])=><div key={title}><b style={{fontSize:14,color:"#244c43"}}>{title}</b><div style={{fontSize:12,color:"#718077",marginTop:4,lineHeight:1.6}}>{desc}</div></div>)}
      </div>
    </section>

    <section style={{ maxWidth:1160, margin:"0 auto", padding:"76px 24px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto 38px", textAlign: "center" }}>
        <div style={eyebrow}>FOR RETREAT LEADERS & GROUP ORGANISERS</div>
        <h2 style={heading}>You lead the practice. We help organise the stay.</h2>
        <p style={copy}>You may already have a group of students, a yoga community or an idea for a special retreat. Organising accommodation, meals, transport and a suitable venue in another country can take a lot of time. India Beyond helps bring those pieces together, so you can focus on your guests and the programme you want to lead.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
        {[
          { icon: <Users/>, title: "For your own community", text: "Bring students, clients, friends or members of your yoga and wellness community. Tell us how many people you expect and what kind of stay you have in mind." },
          { icon: <CalendarDays/>, title: "Flexible dates and duration", text: "Discuss a long weekend, a week-long yoga holiday or a longer residential retreat. Dates and minimum stays depend on the venue." },
          { icon: <MapPin/>, title: "Destinations across India", text: "Compare beach, mountain, riverside, heritage and nature settings before deciding where your retreat should take place." },
          { icon: <HeartHandshake/>, title: "Practical local support", text: "We coordinate the services included in your confirmed plan and help you understand the arrangements before your group travels." }
        ].map(item=><article key={item.title} style={{background:"#fff",padding:25,border:"1px solid #e6e8e1",borderRadius:8}}>
          <div style={{color:"#987544"}}>{item.icon}</div><h3 style={{fontSize:18,margin:"15px 0 8px",color:"#203d33"}}>{item.title}</h3><p style={{fontSize:13,lineHeight:1.8,color:"#68776f",margin:0}}>{item.text}</p>
        </article>)}
      </div>
    </section>

    <section id="destinations" style={{ background: "#eef0e9", padding: "76px 24px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div style={{ maxWidth: 760, marginBottom: 34 }}>
          <div style={eyebrow}>WHERE WOULD YOU LIKE TO HOST YOUR RETREAT?</div>
          <h2 style={heading}>Find the right setting for your yoga retreat in India.</h2>
          <p style={copy}>India offers very different retreat experiences. Choose a beach setting for a relaxed yoga holiday, the Himalayan foothills for meditation and mountain air, or South India for traditional wellness and nature. These are starting points — we can discuss other locations too.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(235px,1fr))", gap: 17 }}>
          {destinations.map(d=><article key={d.name} style={{background:"#fff",borderRadius:8,overflow:"hidden",border:"1px solid #e2e6de"}}>
            <div style={{height:155,backgroundImage:"linear-gradient(0deg,rgba(10,30,24,.25),transparent),url('" + d.image + "')",backgroundSize:"cover",backgroundPosition:"center"}}/>
            <div style={{padding:18}}>
              <div style={{display:"flex",alignItems:"center",gap:8,color:"#987544",fontSize:11,fontWeight:700,letterSpacing:1}}>{d.icon}<span>{d.region.toUpperCase()}</span></div>
              <h3 style={{fontFamily:"Georgia,serif",fontSize:22,fontWeight:500,margin:"10px 0 6px",color:"#203d33"}}>{d.name}</h3>
              <p style={{fontSize:13,lineHeight:1.7,color:"#68776f",margin:0}}>{d.mood}</p>
              <button type="button" onClick={()=>{update("destination",d.name);document.getElementById("retreat-enquiry")?.scrollIntoView({behavior:"smooth"});}} style={{border:0,background:"none",padding:"13px 0 0",color:"#244c43",fontWeight:700,fontSize:12,cursor:"pointer"}}>Enquire about {d.name} <ArrowRight size={14} style={{verticalAlign:"middle"}}/></button>
            </div>
          </article>)}
        </div>
        <p style={{fontSize:12,color:"#77847b",marginTop:20}}>Venue availability, facilities and services vary by location and are confirmed individually. We can also discuss other parts of India based on your group’s requirements.</p>
      </div>
    </section>

    <section style={{ maxWidth:1160, margin:"0 auto", padding:"76px 24px" }}>
      <div style={{ maxWidth: 760, marginBottom: 34 }}>
        <div style={eyebrow}>WHAT WE CAN HELP ARRANGE</div>
        <h2 style={heading}>More than finding a place to stay.</h2>
        <p style={copy}>A successful group retreat needs more than rooms. Tell us what your guests need each day and we can build a practical proposal around the venue, services and local arrangements available for your dates.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:18}}>
        {services.map(s=><article key={s.title} style={{display:"flex",gap:15,padding:"21px 20px",background:"#fff",border:"1px solid #e6e8e1",borderRadius:8}}>
          <div style={{color:"#987544",flex:"0 0 auto"}}>{s.icon}</div><div><h3 style={{fontSize:16,margin:"0 0 7px",color:"#203d33"}}>{s.title}</h3><p style={{fontSize:13,lineHeight:1.75,color:"#68776f",margin:0}}>{s.text}</p></div>
        </article>)}
      </div>
    </section>

    <section style={{background:"#18382f",color:"#fff",padding:"70px 24px"}}>
      <div style={{maxWidth:1160,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:45,alignItems:"center"}}>
        <div><div style={{...eyebrow,color:"#e5c99b"}}>RETREAT FORMATS</div><h2 style={{fontFamily:"Georgia,serif",fontSize:"clamp(30px,4vw,42px)",fontWeight:500,lineHeight:1.15,margin:"13px 0 16px"}}>What kind of retreat are you planning?</h2><p style={{color:"#d2ded6",lineHeight:1.8,fontSize:14}}>We can discuss different group formats and help you explore a suitable destination, venue and set of arrangements.</p></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:12}}>
          {["Yoga and asana retreats","Meditation and mindfulness","Yoga teacher-led holidays","Ayurveda and wellness groups","Women’s retreats","Breathwork and movement","Spiritual and cultural retreats","Yoga and nature escapes"].map(x=><div key={x} style={{border:"1px solid #496459",borderRadius:6,padding:"13px 15px",fontSize:13,color:"#edf2ed"}}><CheckCircle2 size={15} style={{color:"#e5c99b",verticalAlign:"middle",marginRight:8}}/>{x}</div>)}
        </div>
      </div>
    </section>

    <section style={{ maxWidth:1160, margin:"0 auto", padding:"76px 24px" }}>
      <div style={{maxWidth:760,marginBottom:35}}><div style={eyebrow}>A CLEAR PLANNING PROCESS</div><h2 style={heading}>From your first idea to your group’s arrival.</h2><p style={copy}>We keep the process straightforward. You tell us what you want to create; we discuss what is possible and provide the details for you to make an informed decision.</p></div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:18}}>
        {steps.map((s,i)=><article key={s.title} style={{padding:23,background:"#fff",border:"1px solid #e6e8e1",borderRadius:8}}>
          <div style={{width:34,height:34,borderRadius:"50%",background:"#e9e5d9",color:"#244c43",display:"grid",placeItems:"center",fontWeight:700,fontSize:13}}>{i+1}</div><h3 style={{fontFamily:"Georgia,serif",fontWeight:500,fontSize:21,margin:"17px 0 8px",color:"#203d33"}}>{s.title}</h3><p style={{fontSize:13,lineHeight:1.8,color:"#68776f",margin:0}}>{s.text}</p>
        </article>)}
      </div>
    </section>

    <section style={{background:"#fff",padding:"68px 24px"}}>
      <div style={{maxWidth:1000,margin:"0 auto"}}>
        <div style={{textAlign:"center",maxWidth:720,margin:"0 auto 30px"}}><div style={eyebrow}>GOOD TO KNOW BEFORE YOU ENQUIRE</div><h2 style={heading}>A few practical questions, answered.</h2></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:22}}>
          {[
            ["How many people can you arrange a retreat for?","We can discuss small groups and larger groups, including 5–9, 10–15, 16–20, 21–30 and 30+ guests. The final group size depends on the venue’s room inventory, practice space and services."],
            ["Can you arrange the complete retreat?","We can coordinate the accommodation and other services included in the written proposal, such as practice space, meals, transfers and selected activities. The exact scope depends on the destination and confirmed suppliers."],
            ["Can I choose any destination in India?","Tell us your preferred state or town. We can discuss the locations shown on this page and other destinations, then check whether suitable venues and services can be sourced for your dates."],
            ["Do you provide yoga teachers?","This page is designed for teachers and organisers bringing their own group and leading their own programme. If you need local teachers or facilitators, mention it in your enquiry and we can discuss availability."],
            ["How much does a group retreat cost?","There is no single rate for every destination. The price depends on dates, group size, room sharing, venue, meals, practice space, transport and activities. We provide a written quotation based on your requirements."],
            ["When is the retreat confirmed?","Your enquiry is not a reservation. A retreat is confirmed only after the venue and services are checked, you approve the written proposal and the agreed booking payment is received."]
          ].map(([q,a])=><details key={q} style={{borderBottom:"1px solid #e6e9e2",padding:"0 0 17px"}}>
            <summary style={{cursor:"pointer",fontWeight:700,fontSize:14,color:"#244c43",lineHeight:1.6}}>{q}</summary><p style={{fontSize:13,color:"#68776f",lineHeight:1.8,margin:"10px 0 0"}}>{a}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section id="retreat-enquiry" style={{background:"#eef0e9",padding:"76px 24px"}}>
      <div style={{maxWidth:1160,margin:"0 auto",display:"grid",gridTemplateColumns:"minmax(260px,.8fr) minmax(0,1.2fr)",gap:42,alignItems:"start"}}>
        <div>
          <div style={eyebrow}>LET’S START PLANNING YOUR GROUP RETREAT</div><h2 style={heading}>Tell us what you have in mind.</h2>
          <p style={copy}>Share a few details and our team can review your plans. You do not need to have every detail decided yet — if you are still choosing a destination or working out the group size, tell us that too.</p>
          <div style={{display:"grid",gap:13,marginTop:25}}>
            <p style={{display:"flex",gap:10,alignItems:"center",fontSize:13,color:"#52635b",margin:0}}><Mail size={17}/> hello@indiabeyond.in</p>
            <p style={{display:"flex",gap:10,alignItems:"center",fontSize:13,color:"#52635b",margin:0}}><Users size={17}/> For yoga teachers, retreat leaders and group organisers</p>
            <p style={{fontSize:12,color:"#7b877f",lineHeight:1.7,margin:0}}>We will use your details to respond to this enquiry. Please do not include sensitive medical or personal information in the form.</p>
          </div>
          <div style={{marginTop:28,padding:20,background:"#fff",border:"1px solid #e0e6dc",borderRadius:8}}>
            <b style={{fontSize:14,color:"#244c43"}}>Still exploring ideas?</b><p style={{fontSize:12,color:"#68776f",lineHeight:1.7}}>Browse our India wellness directory for destination inspiration and retreat options.</p>
            <Link href="/wellness/india" style={{color:"#244c43",fontSize:12,fontWeight:700,textDecoration:"none"}}>Explore wellness retreats in India <ArrowRight size={14} style={{verticalAlign:"middle"}}/></Link>
          </div>
        </div>

        <form onSubmit={submit} style={{display:"grid",gap:15,background:"#fff",padding:"clamp(20px,3vw,30px)",borderRadius:9,border:"1px solid #e0e6dc",boxShadow:"0 12px 35px rgba(28,55,43,.05)"}}>
          {sent ? <div role="status" style={{padding:"24px 8px",textAlign:"center"}}><CheckCircle2 size={38} color="#347454"/><h3 style={{fontFamily:"Georgia,serif",fontSize:27,fontWeight:500,color:"#244c43"}}>Thank you for getting in touch.</h3><p style={{color:"#68776f",lineHeight:1.8,fontSize:14}}>Your group retreat enquiry has been submitted. Our team will review the details and contact you to discuss the next steps.</p><button type="button" onClick={()=>setSent(false)} style={{background:"none",border:0,color:"#244c43",fontWeight:700,cursor:"pointer"}}>Send another enquiry</button></div> : <>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:13}}>
              <label style={label}>Your name *<input style={field} required value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Full name"/></label>
              <label style={label}>Email address *<input style={field} type="email" required value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label>
              <label style={label}>WhatsApp / phone<input style={field} type="tel" value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="+ country code and number"/></label>
              <label style={label}>Country<input style={field} value={form.country} onChange={e=>update("country",e.target.value)} placeholder="Where are you based?"/></label>
              <label style={label}>Preferred destination<select style={field} value={form.destination} onChange={e=>update("destination",e.target.value)}>{["Not sure yet — help me choose",...destinations.map(d=>d.name),"Another place in India"].map(v=><option key={v}>{v}</option>)}</select></label>
              <label style={label}>Expected group size<select style={field} value={form.groupSize} onChange={e=>update("groupSize",e.target.value)}>{["5–9","10–15","16–20","21–30","31–40","40+","Not decided yet"].map(v=><option key={v}>{v}</option>)}</select></label>
              <label style={label}>Retreat type<select style={field} value={form.retreatType} onChange={e=>update("retreatType",e.target.value)}>{["Yoga retreat","Yoga and meditation","Meditation / mindfulness","Ayurveda and wellness","Women’s retreat","Breathwork / movement","Spiritual / cultural retreat","Mixed / other"].map(v=><option key={v}>{v}</option>)}</select></label>
              <label style={label}>Preferred arrival date<input style={field} type="date" value={form.arrival} onChange={e=>update("arrival",e.target.value)}/></label>
              <label style={label}>Preferred departure date<input style={field} type="date" min={form.arrival||undefined} value={form.departure} onChange={e=>update("departure",e.target.value)}/></label>
              <label style={label}>Accommodation<select style={field} value={form.accommodation} onChange={e=>update("accommodation",e.target.value)}>{["Accommodation for the group","Single and twin room mix","Shared rooms / dormitory style","Venue only — accommodation arranged by us","Not sure yet"].map(v=><option key={v}>{v}</option>)}</select></label>
              <label style={label}>Yoga / practice space<select style={field} value={form.practiceSpace} onChange={e=>update("practiceSpace",e.target.value)}>{["Yes, a dedicated practice space","Outdoor space is suitable","No, we have our own venue","Not sure yet"].map(v=><option key={v}>{v}</option>)}</select></label>
              <label style={label}>Meals<select style={field} value={form.meals} onChange={e=>update("meals",e.target.value)}>{["Meals for the group","Breakfast only","Vegetarian / vegan meals","We will arrange our own meals","Not sure yet"].map(v=><option key={v}>{v}</option>)}</select></label>
              <label style={label}>Transfers<select style={field} value={form.transfers} onChange={e=>update("transfers",e.target.value)}>{["Airport and local group transfers","Airport transfers only","Local transport and excursions","No transfers required yet","Not sure yet"].map(v=><option key={v}>{v}</option>)}</select></label>
              <label style={label}>Indicative budget per person (optional)<select style={field} value={form.budget} onChange={e=>update("budget",e.target.value)}>{["","Under €500","€500–€800","€800–€1,200","€1,200–€1,800","€1,800+","Please advise"].map(v=><option key={v} value={v}>{v||"Select a range"}</option>)}</select></label>
              <label style={label}>Your website / social profile (optional)<input style={field} value={form.organiser} onChange={e=>update("organiser",e.target.value)} placeholder="Website or Instagram URL"/></label>
            </div>
            <label style={label}>Tell us a little more<textarea style={{...field,minHeight:120,resize:"vertical"}} value={form.message} onChange={e=>update("message",e.target.value)} placeholder="Your retreat idea, number of nights, room preferences, dietary needs, facilities, excursions or anything important to your group."/></label>
            <div style={{position:"absolute",left:"-10000px",width:1,height:1,overflow:"hidden"}} aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>update("website",e.target.value)}/></label></div>
            <button type="submit" disabled={sending} style={{border:0,borderRadius:5,padding:16,background:"#244c43",color:"#fff",fontWeight:700,cursor:sending?"wait":"pointer",fontSize:14}}>{sending?"Sending your enquiry…":"Send my group retreat enquiry"} <ArrowRight size={16} style={{verticalAlign:"middle"}}/></button>
            {error&&<p role="alert" style={{color:"#a33",fontSize:13,margin:0}}>{error}</p>}
            <small style={{color:"#78847d",fontSize:11,lineHeight:1.7}}>This form sends an enquiry, not a confirmed booking. Venue availability, group capacity, services, prices and payment terms will be checked and shared in writing before you decide. Your details will only be used to respond to your request.</small>
          </>}
        </form>
      </div>
    </section>

    <section style={{background:"#18382f",color:"#fff",padding:"42px 24px"}}>
      <div style={{maxWidth:1160,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",gap:24,flexWrap:"wrap"}}>
        <div><div style={{...eyebrow,color:"#e5c99b"}}>YOUR GROUP. YOUR RETREAT. INDIA.</div><h2 style={{fontFamily:"Georgia,serif",fontWeight:500,fontSize:"clamp(25px,3vw,34px)",margin:"10px 0 0"}}>Let’s start planning something meaningful.</h2></div>
        <a href="#retreat-enquiry" style={{background:"#e5c99b",color:"#1c392f",padding:"14px 19px",borderRadius:5,textDecoration:"none",fontWeight:700,fontSize:13}}>Talk to our retreat team <ArrowRight size={15} style={{verticalAlign:"middle"}}/></a>
      </div>
    </section>
  </main>;
}
