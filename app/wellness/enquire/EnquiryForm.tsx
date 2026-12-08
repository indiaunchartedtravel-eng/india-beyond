'use client';
import {useState,type FormEvent} from 'react';
import {ArrowRight,CheckCircle2} from 'lucide-react';
import {getIndiaTodayDate} from '@/lib/india-date';

export default function EnquiryForm({destination,centre}:{destination:string;centre:string}) {
  const [form,setForm]=useState({name:'',email:'',phone:'',country:'',date:'',travellers:'2',interest:'Ayurveda',message:'',website:''});
  const [busy,setBusy]=useState(false);
  const [sent,setSent]=useState(false);
  const [error,setError]=useState('');
  const update=(key:keyof typeof form,value:string)=>setForm(old=>({...old,[key]:value}));
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();if(!form.email.trim()&&!form.phone.trim()){setError('Please provide either an email address or phone number.');return;}setBusy(true);setError('');
    try {
      const response=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.name,email:form.email,phone:form.phone,country:form.country,destination:destination||'India',date:form.date,travellers:form.travellers,interests:form.interest,centre:centre||undefined,package:'Wellness retreat discovery',message:form.message,website:form.website})});
      const result=await response.json();
      if(!response.ok)throw new Error(result.error||'Unable to submit enquiry.');
      setSent(true);
    } catch(err) { setError(err instanceof Error?err.message:'Unable to submit enquiry.'); }
    finally { setBusy(false); }
  }
  const style={width:'100%',padding:13,border:'1px solid #dce3dd',borderRadius:6,font:'inherit',color:'#19332d',background:'#fff'} as const;
  return sent?<div className='wellness-detail-note'><CheckCircle2/><div><b>Thank you — your enquiry has been received.</b><p>Your details have been submitted for follow-up.</p></div></div>:<form onSubmit={submit} style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:14,background:'#fff',padding:24,border:'1px solid #e4e8e1',borderRadius:8}}>
    <input type="text" name="website" value={form.website} onChange={e=>update('website',e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{position:'absolute',left:'-10000px',width:1,height:1,overflow:'hidden'}}/>
    <label>Your name *<input required value={form.name} onChange={e=>update('name',e.target.value)} style={style}/></label>
    <label>Email address (or provide phone)<input type='email' value={form.email} onChange={e=>update('email',e.target.value)} style={style}/></label>
    <label>WhatsApp / phone (or provide email)<input type='tel' value={form.phone} onChange={e=>update('phone',e.target.value)} style={style}/></label>
    <label>Country<input value={form.country} onChange={e=>update('country',e.target.value)} style={style}/></label>
    <label>Preferred arrival date<input type='date' min={getIndiaTodayDate()} value={form.date} onChange={e=>update('date',e.target.value)} style={style}/></label>
    <label>Travellers<input value={form.travellers} onChange={e=>update('travellers',e.target.value)} style={style}/></label>
    <label>Retreat interest<select value={form.interest} onChange={e=>update('interest',e.target.value)} style={style}>{['Ayurveda','Panchakarma','Yoga','Meditation','Wellness holiday','Not sure yet'].map(x=><option key={x}>{x}</option>)}</select></label>
    <label style={{gridColumn:'1/-1'}}>What would you like to know?<textarea value={form.message} onChange={e=>update('message',e.target.value)} rows={5} style={style}/></label>
    <button disabled={busy} className='wellness-primary' style={{border:0,cursor:'pointer'}}>{busy?'Sending…':'Send enquiry'} <ArrowRight size={16}/></button>
    {error&&<p role='alert'>{error}</p>}
  </form>;
}
