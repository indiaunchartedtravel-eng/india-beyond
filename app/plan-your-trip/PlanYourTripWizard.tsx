'use client';

import { useMemo, useState, type FormEvent, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from "lucide-react";

const destinations = ["Rajasthan", "Delhi", "Agra", "Goa", "Kerala", "Kashmir", "Ladakh", "Himachal Pradesh", "Uttarakhand", "Gujarat", "Madhya Pradesh", "Maharashtra", "Tamil Nadu", "Karnataka", "North-East India", "Andaman Islands", "Varanasi", "Other / not sure yet"];
const interests = ["Culture & heritage", "Food & local life", "Nature & wildlife", "Adventure & trekking", "Beaches & islands", "Yoga & meditation", "Ayurveda & wellness", "Photography", "Spiritual journeys", "Luxury stays"];
const styles = ["Comfortable", "Premium", "Luxury", "Value-conscious", "A mix of styles"];
const budgets = ["Under ₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000–₹2,00,000", "Above ₹2,00,000", "Flexible / need advice"];

type Planner = {
  destinations: string[]; arrival: string; departure: string; flexible: string;
  adults: string; children: string; rooms: string; interests: string[];
  style: string; budget: string; transport: string; notes: string;
  name: string; email: string; phone: string; country: string; website: string;
};

const initial: Planner = {
  destinations: [], arrival: "", departure: "", flexible: "Exact dates",
  adults: "2", children: "0", rooms: "1", interests: [], style: "Comfortable",
  budget: "", transport: "Private car with driver", notes: "",
  name: "", email: "", phone: "", country: "", website: ""
};

const field: CSSProperties = { width:"100%", padding:"13px 14px", border:"1px solid #dce3dd", borderRadius:7, background:"#fff", color:"#19332d", font:"inherit", minHeight:48 };
const label: CSSProperties = { display:"grid", gap:7, color:"#29443b", fontSize:14, fontWeight:600 };
const panel: CSSProperties = { background:"#fff", border:"1px solid #e2e8e2", borderRadius:12, padding:"clamp(20px,4vw,34px)", boxShadow:"0 12px 36px rgba(25,51,45,.05)" };
const choice: CSSProperties = { border:"1px solid #dfe6df", borderRadius:8, padding:"13px 14px", background:"#fff", color:"#254238", cursor:"pointer", textAlign:"left", minHeight:48, display:"flex", alignItems:"center", justifyContent:"space-between", gap:10 };

export default function PlanYourTripWizard() {
  const [data,setData] = useState<Planner>(initial);
  const [step,setStep] = useState(0);
  const [busy,setBusy] = useState(false);
  const [sent,setSent] = useState(false);
  const [error,setError] = useState("");
  const steps = ["Destinations","Dates & travellers","Your interests","Travel style","Your details"];
  const progress = useMemo(()=>((step+1)/steps.length)*100,[step]);
  const todayInIndia = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  const update = <K extends keyof Planner>(key:K,value:Planner[K]) => setData(current=>({...current,[key]:value}));
  const toggle = (key:"destinations"|"interests",value:string) => setData(current=>({...current,[key]:current[key].includes(value)?current[key].filter(item=>item!==value):[...current[key],value]}));
  const datesAreComplete = data.flexible !== "Exact dates" || Boolean(data.arrival && data.departure && data.departure >= data.arrival);
  const canContinue = step===0 ? data.destinations.length>0 : step===1 ? Boolean(data.adults) && data.adults !== "0" && datesAreComplete : step===2 ? data.interests.length>0 : step===3 ? Boolean(data.style&&data.budget) : Boolean(data.name.trim()&&(data.email.trim()||data.phone.trim()));
  const next = () => {
    if(!canContinue){
      setError(step===0?"Choose at least one destination, or select “Other / not sure yet”.":step===1?"Choose a valid number of adults. For exact dates, enter both arrival and departure dates, with departure on or after arrival.":step===2?"Choose at least one interest.":step===4?"Please enter your name and either an email address or WhatsApp number.":"Please complete the required details.");
      return;
    }
    setError("");
    setStep(s=>Math.min(s+1,steps.length-1));
  };
  const back = () => {setError("");setStep(s=>Math.max(s-1,0));};

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!data.name.trim()||(!data.email.trim()&&!data.phone.trim())){setError("Please provide your name and either an email address or WhatsApp number.");return;}
    if(data.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){setError("Please enter a valid email address.");return;}
    if(data.flexible==="Exact dates" && Boolean(data.arrival)!==Boolean(data.departure)){setError("For exact dates, please enter both arrival and departure dates.");return;}
    if(data.flexible==="Exact dates" && data.arrival && data.departure && data.departure<data.arrival){setError("Departure date must be on or after arrival.");return;}
    setBusy(true);setError("");
    const summary = [
      "Custom trip planner enquiry",
      "Destinations: "+(data.destinations.join(", ")||"To discuss"),
      "Travel dates: "+(data.arrival||"Flexible")+" to "+(data.departure||"To discuss"),
      "Date preference: "+data.flexible,
      "Travellers: "+data.adults+" adults, "+data.children+" children; rooms: "+data.rooms,
      "Interests: "+data.interests.join(", "),
      "Travel style: "+data.style,
      "Budget per person: "+(data.budget||"To discuss"),
      "Transport: "+data.transport
    ].join("\n");
    try {
      const response=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        name:data.name,email:data.email,phone:data.phone,country:data.country,
        destination:data.destinations.join(", "),date:data.flexible==="Exact dates"?data.arrival:"",
        departure:data.flexible==="Exact dates"?data.departure:"",travellers:data.adults,
        children:data.children,budget:data.budget,hotel:data.style,
        interests:summary,package:"Custom India trip planner",message:data.notes,website:data.website
      })});
      const result=await response.json();
      if(!response.ok)throw new Error(result.error||"We could not submit your enquiry. Please try again.");
      setSent(true);
    } catch(err) {setError(err instanceof Error?err.message:"Something went wrong. Please try again.");}
    finally {setBusy(false);}
  }

  if(sent)return <div style={{...panel,textAlign:"center",padding:"48px 28px"}} role="status"><CheckCircle2 size={44} color="#2d7358"/><h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:34,color:"#19332d",margin:"18px 0 10px"}}>Your journey starts here.</h2><p style={{maxWidth:560,margin:"0 auto",lineHeight:1.7,color:"#586b61"}}>Thank you, {data.name}. Your trip enquiry has been received. Our team will review your destinations, dates and preferences and contact you using the details provided. This is an enquiry, not a confirmed booking.</p><a href="/" style={{display:"inline-flex",marginTop:24,color:"#19332d",fontWeight:700}}>Return to India Uncharted <ArrowRight size={16}/></a></div>;

  return <form onSubmit={submit} style={panel}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap",marginBottom:18}}>
      <div><div style={{fontSize:11,letterSpacing:2,fontWeight:800,color:"#718278"}}>BUILD YOUR JOURNEY</div><h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"clamp(26px,4vw,36px)",fontWeight:500,color:"#19332d",margin:"8px 0 0"}}>{steps[step]}</h2></div>
      <span style={{fontSize:13,color:"#66766e"}}>Step {step+1} of {steps.length}</span>
    </div>
    <div style={{height:5,background:"#edf1ed",borderRadius:8,overflow:"hidden",marginBottom:28}}><div style={{height:"100%",width:progress+"%",background:"#244f40",transition:"width .2s"}}/></div>
    {step===0&&<div><p style={{color:"#5b6c63",lineHeight:1.6,marginTop:0}}>Choose all the regions you would love to explore. You can combine destinations across India.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))",gap:10}}>{destinations.map(item=><button type="button" key={item} onClick={()=>toggle("destinations",item)} aria-pressed={data.destinations.includes(item)} style={{...choice,borderColor:data.destinations.includes(item)?"#244f40":"#dfe6df",background:data.destinations.includes(item)?"#f0f5f0":"#fff",fontWeight:data.destinations.includes(item)?700:500}}>{item}{data.destinations.includes(item)&&<Check size={17}/>}</button>)}</div></div>}
    {step===1&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:18}}>
      <label style={label}>Arrival date<input style={field} type="date" min={todayInIndia} value={data.arrival} onChange={e=>update("arrival",e.target.value)}/></label>
      <label style={label}>Departure date<input style={field} type="date" min={data.arrival||todayInIndia} value={data.departure} onChange={e=>update("departure",e.target.value)}/></label>
      <label style={label}>Date preference<select style={field} value={data.flexible} onChange={e=>update("flexible",e.target.value)}><option>Exact dates</option><option>Flexible dates</option><option>Not decided yet</option></select></label>
      <label style={label}>Adults<select style={field} value={data.adults} onChange={e=>update("adults",e.target.value)}>{["1","2","3","4","5","6","7","8","9","10+"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label style={label}>Children<select style={field} value={data.children} onChange={e=>update("children",e.target.value)}>{["0","1","2","3","4","5+"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label style={label}>Rooms required<select style={field} value={data.rooms} onChange={e=>update("rooms",e.target.value)}>{["1","2","3","4","5+"].map(x=><option key={x}>{x}</option>)}</select></label>
    </div>}
    {step===2&&<div><p style={{color:"#5b6c63",lineHeight:1.6,marginTop:0}}>Select the experiences that would make this journey memorable.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:10}}>{interests.map(item=><button type="button" key={item} onClick={()=>toggle("interests",item)} aria-pressed={data.interests.includes(item)} style={{...choice,borderColor:data.interests.includes(item)?"#244f40":"#dfe6df",background:data.interests.includes(item)?"#f0f5f0":"#fff",fontWeight:data.interests.includes(item)?700:500}}>{item}{data.interests.includes(item)&&<Check size={17}/>}</button>)}</div></div>}
    {step===3&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:18}}>
      <label style={label}>Preferred travel style<select style={field} value={data.style} onChange={e=>update("style",e.target.value)}>{styles.map(x=><option key={x}>{x}</option>)}</select></label>
      <label style={label}>Approximate budget per person<select style={field} value={data.budget} onChange={e=>update("budget",e.target.value)}><option value="">Please select</option>{budgets.map(x=><option key={x}>{x}</option>)}</select></label>
      <label style={label}>Preferred transport<select style={field} value={data.transport} onChange={e=>update("transport",e.target.value)}><option>Private car with driver</option><option>Train and private transfers</option><option>Group transport</option><option>Mix of transport</option><option>Need advice</option></select></label>
      <label style={{...label,gridColumn:"1 / -1"}}>Anything else we should know?<textarea style={{...field,minHeight:125,resize:"vertical"}} value={data.notes} onChange={e=>update("notes",e.target.value)} placeholder="Special occasions, preferred pace, accessibility needs, must-see places or questions…"/></label>
    </div>}
    {step===4&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:18}}>
      <label style={label}>Full name *<input style={field} required autoComplete="name" value={data.name} onChange={e=>update("name",e.target.value)} placeholder="Your name"/></label>
      <label style={label}>Email address<input style={field} type="email" autoComplete="email" value={data.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com"/></label>
      <label style={label}>WhatsApp / phone<input style={field} type="tel" autoComplete="tel" value={data.phone} onChange={e=>update("phone",e.target.value)} placeholder="+ country code and number"/></label>
      <label style={label}>Country of residence<input style={field} autoComplete="country-name" value={data.country} onChange={e=>update("country",e.target.value)} placeholder="Your country"/></label>
      <div style={{gridColumn:"1 / -1",padding:16,background:"#f5f6f1",borderRadius:8,color:"#56685f",fontSize:13,lineHeight:1.7}}><b style={{color:"#254238"}}>Your trip summary</b><br/>{data.destinations.join(", ")} · {data.adults} adults · {data.children} children<br/>{data.interests.join(", ")}<br/>{data.budget||"Budget to discuss"} · {data.style} travel</div>
      <div aria-hidden="true" style={{position:"absolute",width:1,height:1,overflow:"hidden",clip:"rect(0,0,0,0)"}}><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={data.website} onChange={e=>update("website",e.target.value)}/></label></div>
    </div>}
    {error&&<p role="alert" style={{color:"#a32626",margin:"18px 0 0"}}>{error}</p>}
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",borderTop:"1px solid #edf0ed",paddingTop:22,marginTop:28}}>
      <button type="button" onClick={back} disabled={step===0||busy} style={{...choice,justifyContent:"center",opacity:step===0?.45:1}}><ArrowLeft size={16}/> Back</button>
      {step<steps.length-1?<button type="button" onClick={next} style={{...choice,background:"#193b31",borderColor:"#193b31",color:"#fff",fontWeight:700,padding:"13px 20px"}}>Continue <ArrowRight size={16}/></button>:<button type="submit" disabled={busy} style={{...choice,background:"#193b31",borderColor:"#193b31",color:"#fff",fontWeight:700,padding:"13px 20px",opacity:busy?.65:1}}>{busy?"Sending request…":<>Submit trip request <ArrowRight size={16}/></>}</button>}
    </div>
    <p style={{fontSize:12,color:"#748179",lineHeight:1.6,marginBottom:0}}>Your details are used to respond to this trip enquiry. Submitting the planner does not confirm a booking. Availability, services and final prices are confirmed in writing before payment.</p>
  </form>;
}
