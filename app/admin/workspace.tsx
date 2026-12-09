"use client";
import { useEffect, useState } from "react";
import RecordsPanel from "./records-panel";
import { Activity, Bot, Building2, CalendarCheck, CheckCircle2, ChevronRight, CircleDollarSign, ClipboardList, Compass, Headset, LayoutDashboard, LockKeyhole, LogOut, Mail, Megaphone, Package, ShieldCheck, Sparkles, Users, Wallet, Workflow } from "lucide-react";

const departments = [
  {name:"AI Manager",desc:"Daily priorities, approvals and company overview",icon:Bot},
  {name:"Sales & CRM",desc:"Leads, customer records, follow-ups and conversion",icon:Users},
  {name:"Travel Planning",desc:"Tour catalogue, itineraries, costing and quotations",icon:Compass},
  {name:"Bookings",desc:"Booking pipeline, confirmations and changes",icon:CalendarCheck},
  {name:"Accounts",desc:"Revenue, supplier costs, expenses and margins",icon:Wallet},
  {name:"Marketing",desc:"SEO, content calendar and campaigns",icon:Megaphone},
  {name:"Customer Support",desc:"Customer questions and after-sales tasks",icon:Headset},
  {name:"Operations",desc:"Delivery checklists, suppliers and service quality",icon:Workflow},
];
const modules = [
  {key:"enquiries",label:"Website enquiries",icon:Mail,desc:"Retreat and travel enquiries awaiting follow-up"},
  {key:"customers",label:"Customers",icon:Users,desc:"Customer profiles and lead history"},
  {key:"tours",label:"Tour products",icon:Package,desc:"Your own products, costs and selling prices"},
  {key:"quotes",label:"Quotations",icon:Mail,desc:"Prepare and review customer proposals"},
  {key:"bookings",label:"Bookings",icon:CalendarCheck,desc:"Enquiry, pending, confirmed and completed"},
  {key:"finance",label:"Accounts",icon:CircleDollarSign,desc:"Income, expenses, payables and profit"},
  {key:"tasks",label:"Tasks",icon:ClipboardList,desc:"Team work, reminders and service delivery"},
  {key:"approvals",label:"Approval centre",icon:ShieldCheck,desc:"Actions waiting for owner approval"},
];
type Overview={connected:boolean;counts:Record<string,number|null>;message:string};
const businesses = [
 {name:"India Beyond",kind:"Travel marketplace & private trips",status:"Active pilot",active:true},
 {name:"Nalanda / Alpa Viram Retreat",kind:"Goa · Retreats, yoga & Ayurveda",status:"Planned",active:false},
 {name:"India Uncharted",kind:"Travel, tours & ground transport",status:"Planned",active:false},
 {name:"Lazy Camel Jaisalmer",kind:"Desert stays & experiences",status:"Planned",active:false},
 {name:"Yogine India",kind:"Classes, sessions & retreats",status:"Planned",active:false},
 {name:"Host a Retreat",kind:"Retreat hosting & group logistics",status:"Planned",active:false},
];
export default function AdminWorkspace(){
 const [active,setActive]=useState("overview");
 const [overview,setOverview]=useState<Overview>({connected:false,counts:{},message:"Checking database setup…"});
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 useEffect(()=>{fetch("/api/admin/overview",{cache:"no-store"}).then(async r=>{if(r.status===401){window.location.href="/admin/login";return null;}return r.json();}).then(v=>{if(v)setOverview(v);}).catch(()=>setError("Could not load workspace status.")).finally(()=>setLoading(false));},[]);
 async function logout(){await fetch("/api/admin/logout",{method:"POST"});window.location.href="/admin/login";}
 const total=(key:string)=>overview.counts[key] ?? "—";
 return <main className="ib-admin">
  <aside className="ib-sidebar"><a className="ib-brand" href="/admin"><span className="ib-brand-icon"><Compass size={20}/></span><span>INDIA BEYOND<small>AI OPERATING SYSTEM</small></span></a>
   <div className="ib-side-label">WORKSPACE</div><button className={active==="overview"?"active":""} onClick={()=>setActive("overview")}><LayoutDashboard size={17}/> Overview</button>
   <div className="ib-side-label">BUSINESS DEPARTMENTS</div>{departments.map(d=><button key={d.name} className={active===d.name?"active":""} onClick={()=>setActive(d.name)}><d.icon size={17}/>{d.name}<ChevronRight className="ib-side-chevron" size={14}/></button>)}
   <div className="ib-side-label">MANAGEMENT</div>{modules.map(m=><button key={m.key} className={active===m.key?"active":""} onClick={()=>setActive(m.key)}><m.icon size={17}/>{m.label}</button>)}
   <div className="ib-sidebar-bottom"><div className="ib-owner-chip"><span>OWNER</span><b>Business administrator</b><small>Approval required for sensitive actions</small></div><button onClick={logout}><LogOut size={16}/> Sign out</button></div>
  </aside>
  <section className="ib-main"><header className="ib-topbar"><div><span className="ib-admin-eyebrow">INDIA BEYOND · PRIVATE WORKSPACE</span><h1>{active==="overview"?"Business overview":departments.find(d=>d.name===active)?.name||modules.find(m=>m.key===active)?.label||active}</h1></div><div className="ib-top-actions"><span className="ib-secure-pill"><ShieldCheck size={15}/> Owner approval mode</span><button onClick={()=>window.open("/", "_blank", "noopener,noreferrer")}>View website ↗</button></div></header>
   {error&&<div className="ib-alert error">{error}</div>}
   {active==="overview"?<>
    <div className="ib-welcome"><div><span>YOUR COMPANY CONTROL CENTRE</span><h2>Good day. Let’s grow India Beyond.</h2><p>One place to manage customers, products, bookings, finances and the work of your AI team.</p></div><div className="ib-welcome-icon"><Sparkles size={34}/></div></div>
    <div className={"ib-connection "+(overview.connected?"ok":"pending")}><span className="ib-connection-dot"/><div><b>{loading?"Checking database…":overview.connected?"Business database connected":"Workspace foundation ready · Database not connected"}</b><small>{overview.message}</small></div><span className="ib-connection-note">{overview.connected?"LIVE DATA":"SETUP REQUIRED"}</span></div>
    <div className="ib-portfolio-head"><div><span>BUSINESS PORTFOLIO</span><h2>Your businesses, one control centre</h2><p>India Beyond is the first live pilot. Other businesses are listed for rollout planning and are not yet connected to separate records.</p></div><span className="ib-pilot-tag"><LockKeyhole size={13}/> PILOT SCOPE: INDIA BEYOND</span></div>
    <div className="ib-portfolio-grid">{businesses.map(b=><article className={"ib-business-card "+(b.active?"current":"planned")} key={b.name}><span className="ib-business-icon"><Building2 size={18}/></span><div className="ib-business-copy"><b>{b.name}</b><small>{b.kind}</small></div><span className={"ib-business-status "+(b.active?"live":"queued")}>{b.status}</span></article>)}</div>
    <div className="ib-kpi-grid">{[{label:"New enquiries",value:total("ib_enquiries"),icon:Mail},{label:"Customers",value:total("ib_customers"),icon:Users},{label:"Tour products",value:total("ib_tours"),icon:Package},{label:"Quotations",value:total("ib_quotes"),icon:Mail},{label:"Bookings",value:total("ib_bookings"),icon:CalendarCheck},{label:"Finance entries",value:total("ib_finance_entries"),icon:Wallet},{label:"Pending approvals",value:total("ib_approvals"),icon:ShieldCheck}].map(k=><article className="ib-kpi" key={k.label}><span><k.icon size={18}/></span><small>{k.label}</small><strong>{loading?"…":k.value}</strong></article>)}</div>
    <div className="ib-section-heading"><div><span>YOUR AI TEAM</span><h2>Eight specialist departments</h2></div><span className="ib-demo-label">ROLE DESIGN · PHASE 1</span></div>
    <div className="ib-department-grid">{departments.map(d=><button key={d.name} className="ib-department" onClick={()=>setActive(d.name)}><span><d.icon size={20}/></span><b>{d.name}</b><small>{d.desc}</small><i>Open department <ChevronRight size={14}/></i></button>)}</div>
    <div className="ib-bottom-grid"><section className="ib-panel"><div className="ib-panel-title"><div><span>BUSINESS WORKFLOW</span><h3>How work moves through India Beyond</h3></div><Activity size={19}/></div>{["New enquiry received","Customer and trip requirements reviewed","Itinerary and costing prepared","Quotation reviewed and sent after approval","Customer accepts and payment is verified","Booking confirmed after owner approval","Travel delivery and post-trip follow-up"].map((s,i)=><div className="ib-workflow-row" key={s}><span>{String(i+1).padStart(2,"0")}</span>{s}{i===3||i===5?<em>APPROVAL GATE</em>:null}</div>)}</section>
    <section className="ib-panel"><div className="ib-panel-title"><div><span>OWNER CONTROL</span><h3>Actions that always need approval</h3></div><ShieldCheck size={19}/></div>{["Confirm or cancel a customer booking","Send final quotation with binding price","Issue refunds or make payments","Change selling price or discount limits","Commit to unverified supplier services","Export sensitive customer or finance data"].map(s=><div className="ib-control-row" key={s}><CheckCircle2 size={15}/>{s}</div>)}</section></div>
   </>:modules.some(m=>m.key===active)?<RecordsPanel module={active}/>:<div className="ib-module-view"><div className="ib-module-icon"><Sparkles size={28}/></div><span className="ib-admin-eyebrow">MODULE DESIGN · READY FOR DATA CONNECTION</span><h2>{modules.find(m=>m.key===active)?.label||active}</h2><p>{modules.find(m=>m.key===active)?.desc||departments.find(d=>d.name===active)?.desc}</p><div className="ib-module-status"><span className="ib-connection-dot"/><div><b>Module structure defined</b><small>Database connection and working records will be enabled after secure database setup.</small></div></div><h3>What this module will manage</h3><ul>{(active==="customers"?["Lead source, contact details and country","Travel preferences, dates and party size","Conversation and follow-up history","Customer consent and data access"]:active==="tours"?["Product title, destination and itinerary","Supplier cost breakdown and internal margin","Selling price, validity and inclusions","Published, draft and archived status"]:active==="quotes"?["Quote versions and itemised costing","Validity, terms and exclusions","Owner approval before sending","Accepted, declined and expired status"]:active==="bookings"?["Booking reference and traveller details","Payment status and supplier commitments","Travel documents and delivery checklist","Owner-approved confirmation and cancellation"]:active==="finance"?["Customer receipts and outstanding balances","Supplier payables and operating expenses","Refunds, fees and tax fields","Gross margin and contribution reporting"]:active==="tasks"?["Assigned department and priority","Due dates and recurring tasks","Approval dependencies and completion evidence","Customer and booking links"]:active==="approvals"?["Final quotation and discount approvals","Booking confirmation and cancellation","Refunds, payouts and financial commitments","Sensitive data export and account connections"]:["Department responsibilities and AI task queue","Approved knowledge and company policies","Human review and escalation rules","Performance and error monitoring"]).map(s=><li key={s}>{s}</li>)}</ul><div className="ib-approval-note"><ShieldCheck size={18}/><span><b>Approval-first permissions are active by design.</b><small>This initial release does not send customer messages, confirm bookings or move money.</small></span></div></div>}
   <footer className="ib-admin-footer">India Beyond AI · Internal company workspace · {new Date().getFullYear()} <span>Private access · No live financial integrations</span></footer>
  </section>
 </main>
}
