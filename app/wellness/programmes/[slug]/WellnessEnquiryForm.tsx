"use client";
import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getIndiaTodayDate } from "@/lib/india-date";

export default function WellnessEnquiryForm({ programme }: { programme: string }) {
  const [form,setForm] = useState({name:"",email:"",phone:"",date:"",guests:"1",message:"",website:""});
  const [busy,setBusy] = useState(false);
  const [sent,setSent] = useState(false);
  const [error,setError] = useState("");
  const change=(key:keyof typeof form,value:string)=>setForm(old=>({...old,[key]:value}));
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(!form.email.trim()&&!form.phone.trim()){setError("Please provide either an email address or phone number.");return;}setBusy(true);setSent(false);setError("");
    try{
      const response=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        name:form.name,email:form.email,phone:form.phone,destination:"Goa, India",date:form.date,
        travellers:form.guests,package:programme,interests:"Wellness & Ayurveda",website:form.website,
        message:[`Wellness programme enquiry: ${programme}`,`Number of guests: ${form.guests}`,form.message].filter(Boolean).join("\n")
      })});
      const result=await response.json();
      if(!response.ok)throw new Error(result.error||"Unable to send enquiry. Please try again.");
      setSent(true);setForm({name:"",email:"",phone:"",date:"",guests:"1",message:"",website:""});
    }catch(err){setError(err instanceof Error?err.message:"Unable to send enquiry. Please email hello@indiabeyond.in.");}
    finally{setBusy(false);}
  }
  const input={width:"100%",padding:"11px 12px",border:"1px solid #dfe4dd",borderRadius:5,font:"13px 'DM Sans',sans-serif",background:"#fff",color:"#1b332d"} as const;
  const label={display:"grid",gap:6,fontSize:11,fontWeight:600,color:"#52635b"} as const;
  return <form onSubmit={submit} className="wellness-enquiry-form">
    <input type="text" name="website" value={form.website} onChange={e=>change("website",e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{position:"absolute",left:"-10000px",width:1,height:1,overflow:"hidden"}}/>
    <label style={label}>Your name *<input style={input} required value={form.name} onChange={e=>change("name",e.target.value)} placeholder="Full name"/></label>
    <label style={label}>Email address (or provide phone)<input style={input} type="email" value={form.email} onChange={e=>change("email",e.target.value)} placeholder="you@example.com"/></label>
    <label style={label}>WhatsApp / phone (or provide email)<input style={input} type="tel" value={form.phone} onChange={e=>change("phone",e.target.value)} placeholder="+ country code and number"/></label>
    <label style={label}>Preferred arrival date *<input style={input} type="date" required min={getIndiaTodayDate()} value={form.date} onChange={e=>change("date",e.target.value)}/></label>
    <label style={label}>Number of guests<select style={input} value={form.guests} onChange={e=>change("guests",e.target.value)}>{["1","2","3","4","5","6","7","8","9","10+"].map(x=><option key={x}>{x}</option>)}</select></label>
    <label style={label}>Questions or room preference<textarea style={{...input,minHeight:76,resize:"vertical"}} value={form.message} onChange={e=>change("message",e.target.value)} placeholder="Tell us anything we should know…"/></label>
    <button type="submit" disabled={busy} className="wellness-primary" style={{border:0,cursor:busy?"wait":"pointer",width:"100%"}}>{busy?"Sending…":"Send enquiry"} <ArrowRight size={15}/></button>
    {sent&&<p role="status" style={{fontSize:12,color:"#226344"}}>Thank you. Your enquiry has been sent. We’ll contact you with details. This is not yet a confirmed booking.</p>}
    {error&&<p role="alert" style={{fontSize:12,color:"#a33"}}>{error}</p>}
    <small style={{fontSize:10,lineHeight:1.6,color:"#77837c"}}>Your enquiry is not a reservation. Availability, suitability, inclusions, final price and terms are confirmed before payment.</small>
  </form>;
}
