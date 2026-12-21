"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type Field = { key: string; label: string; kind?: "number" | "date" | "json" | "boolean" | "customer" | "tour" | "quote" | "textarea" };
const configs: Record<string, { title: string; fields: Field[]; columns: string[] }> = {
  pages: { title: "Website pages & SEO", fields: [{key:"title",label:"Page title"},{key:"slug",label:"Page URL slug"},{key:"page_type",label:"Page type"},{key:"excerpt",label:"Short introduction",kind:"textarea"},{key:"content",label:"Page content (text or structured blocks JSON)",kind:"textarea"},{key:"seo_title",label:"SEO title"},{key:"seo_description",label:"SEO description",kind:"textarea"},{key:"status",label:"Status (draft / published)"}], columns:["title","slug","page_type","status","updated_at"] },
  enquiries: { title: "Website enquiries", fields: [{key:"contact_name",label:"Name"},{key:"email",label:"Email"},{key:"phone",label:"Phone"},{key:"country",label:"Country"},{key:"destination",label:"Destination"},{key:"centre_name",label:"Retreat / centre"},{key:"programme",label:"Programme"},{key:"arrival_date",label:"Arrival date",kind:"date"},{key:"departure_date",label:"Departure date",kind:"date"},{key:"travellers",label:"Travellers"},{key:"budget",label:"Budget"},{key:"interest",label:"Interest"},{key:"status",label:"Status"},{key:"customer_id",label:"Linked customer",kind:"customer"},{key:"message",label:"Message",kind:"textarea"}], columns:["contact_name","email","destination","centre_name","arrival_date","status","customer_id","created_at"] },
  customers: { title: "Customers", fields: [{key:"full_name",label:"Full name"},{key:"email",label:"Email"},{key:"phone",label:"Phone"},{key:"country",label:"Country"},{key:"lead_source",label:"Lead source"},{key:"status",label:"Status"},{key:"preferences",label:"Preferences (JSON)",kind:"json"},{key:"notes",label:"Notes",kind:"textarea"},{key:"consent_marketing",label:"Marketing consent",kind:"boolean"}], columns:["full_name","email","phone","country","status","created_at"] },
  tours: { title: "Tour products", fields: [{key:"title",label:"Tour title"},{key:"destination",label:"Destination"},{key:"code",label:"Product code"},{key:"slug",label:"URL slug"},{key:"duration_days",label:"Days",kind:"number"},{key:"duration_nights",label:"Nights",kind:"number"},{key:"category",label:"Category"},{key:"description",label:"Description",kind:"textarea"},{key:"itinerary",label:"Itinerary (JSON)",kind:"json"},{key:"inclusions",label:"Inclusions (JSON)",kind:"json"},{key:"exclusions",label:"Exclusions (JSON)",kind:"json"},{key:"supplier_cost",label:"Supplier cost",kind:"number"},{key:"operating_cost",label:"Operating cost",kind:"number"},{key:"selling_price",label:"Selling price",kind:"number"},{key:"currency",label:"Currency"},{key:"margin_target",label:"Target margin %",kind:"number"},{key:"status",label:"Status"},{key:"price_verified",label:"Price verified",kind:"boolean"},{key:"supplier_verified",label:"Supplier verified",kind:"boolean"}], columns:["title","destination","duration_days","selling_price","currency","status"] },
  quotes: { title: "Quotations", fields: [{key:"quote_number",label:"Quote number"},{key:"customer_id",label:"Customer",kind:"customer"},{key:"tour_id",label:"Tour product",kind:"tour"},{key:"status",label:"Status"},{key:"line_items",label:"Line items (JSON)",kind:"json"},{key:"subtotal",label:"Subtotal",kind:"number"},{key:"tax",label:"Tax",kind:"number"},{key:"total",label:"Total",kind:"number"},{key:"currency",label:"Currency"},{key:"valid_until",label:"Valid until",kind:"date"},{key:"terms",label:"Terms",kind:"textarea"}], columns:["quote_number","status","total","currency","valid_until","created_at"] },
  bookings: { title: "Bookings", fields: [{key:"booking_reference",label:"Booking reference"},{key:"customer_id",label:"Customer",kind:"customer"},{key:"quote_id",label:"Quotation",kind:"quote"},{key:"travel_start",label:"Travel start",kind:"date"},{key:"travel_end",label:"Travel end",kind:"date"},{key:"travellers",label:"Travellers",kind:"number"},{key:"total_amount",label:"Total amount",kind:"number"},{key:"currency",label:"Currency"},{key:"status",label:"Booking status"},{key:"payment_status",label:"Payment status"},{key:"supplier_confirmed",label:"Supplier confirmed",kind:"boolean"},{key:"owner_approved",label:"Owner approved",kind:"boolean"},{key:"delivery_checklist",label:"Delivery checklist (JSON)",kind:"json"}], columns:["booking_reference","travel_start","travellers","status","payment_status","total_amount","currency"] },
  finance: { title: "Accounts", fields: [{key:"entry_type",label:"Entry type"},{key:"category",label:"Category"},{key:"description",label:"Description"},{key:"amount",label:"Amount",kind:"number"},{key:"currency",label:"Currency"},{key:"booking_id",label:"Booking ID"},{key:"transaction_date",label:"Transaction date",kind:"date"},{key:"payment_method",label:"Payment method"},{key:"reference",label:"Reference"},{key:"status",label:"Status"}], columns:["entry_type","category","amount","currency","transaction_date","status"] },
  tasks: { title: "Tasks", fields: [{key:"title",label:"Task title"},{key:"department",label:"Department"},{key:"description",label:"Description",kind:"textarea"},{key:"assigned_to",label:"Assigned to"},{key:"priority",label:"Priority"},{key:"status",label:"Status"},{key:"due_at",label:"Due date",kind:"date"},{key:"related_customer_id",label:"Related customer",kind:"customer"},{key:"related_booking_id",label:"Related booking"},{key:"requires_approval",label:"Requires approval",kind:"boolean"}], columns:["title","department","priority","status","due_at"] },
  approvals: { title: "Approval centre", fields: [{key:"action_type",label:"Action type"},{key:"title",label:"Approval title"},{key:"description",label:"Description",kind:"textarea"},{key:"payload",label:"Approval data (JSON)",kind:"json"},{key:"status",label:"Status"},{key:"requested_by",label:"Requested by"},{key:"reviewed_by",label:"Reviewed by"},{key:"decision_note",label:"Decision note",kind:"textarea"}], columns:["title","action_type","status","requested_by","created_at"] },
};

const cmsPageTypes: Record<string,string> = { destinations:"destination", experiences:"experience", blog:"blog_article", tour_pages:"tour_package" };
const cmsTitles: Record<string,string> = { destinations:"Destination pages", experiences:"Experience pages", blog:"Blog articles", tour_pages:"Tour landing pages" };
const tableFor: Record<string,string> = { pages:"ib_cms_pages", enquiries:"ib_enquiries", customers:"ib_customers", tours:"ib_tours", quotes:"ib_quotes", bookings:"ib_bookings", finance:"ib_finance_entries", tasks:"ib_tasks", approvals:"ib_approvals" };

export default function RecordsPanel({ module }: { module: string }) {
  const config = cmsPageTypes[module] ? { ...configs.pages, title: cmsTitles[module] } : configs[module];
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [relations, setRelations] = useState<Record<string, Record<string, unknown>[]>>({});
  const [values, setValues] = useState<Record<string,string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    if (!config) return;
    setLoading(true); setError("");
    try {
      const pageType = cmsPageTypes[module];
      const response = await fetch("/api/admin/records?table=" + tableFor[module] + (pageType ? "&page_type=" + pageType : ""), { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load records.");
      setRows(data.rows || []);
    } catch (e) { setError(e instanceof Error ? e.message : "Could not load records."); }
    finally { setLoading(false); }
  }, [config, module]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const sources = Array.from(new Set((config?.fields || []).map(field => field.kind).filter(kind => kind === "customer" || kind === "tour" || kind === "quote")));
    if (!sources.length) return;
    let cancelled = false;
    Promise.all(sources.map(async source => {
      const table = source === "customer" ? "ib_customers" : source === "tour" ? "ib_tours" : "ib_quotes";
      const response = await fetch("/api/admin/records?table=" + table, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not load linked records.");
      return [source, data.rows || []];
    })).then(entries => { if (!cancelled) setRelations(Object.fromEntries(entries)); })
      .catch(e => { if (!cancelled) setError(e instanceof Error ? e.message : "Could not load linked records."); });
    return () => { cancelled = true; };
  }, [config]);

  function startEdit(row: Record<string, unknown>) {
    if (typeof row.id !== "string") return;
    const next: Record<string, string> = {};
    for (const field of config.fields) {
      const value = row[field.key];
      next[field.key] = value === null || value === undefined ? "" : field.kind === "json" ? JSON.stringify(value, null, 2) : field.kind === "date" ? String(value).slice(0, 10) : String(value);
    }
    setValues(next);
    setEditingId(row.id);
    setError(""); setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() { setEditingId(null); setValues({}); setError(""); }

  async function create(event: FormEvent) {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    try {
      const record: Record<string, unknown> = {};
      for (const field of config.fields) {
        const raw = values[field.key] ?? "";
        if (field.kind === "boolean") {
          record[field.key] = raw === "true";
          continue;
        }
        if (raw.trim() === "") continue;
        if (field.kind === "number") {
          const numberValue = Number(raw);
          if (!Number.isFinite(numberValue)) throw new Error(field.label + " must be a valid number.");
          record[field.key] = numberValue;
        } else if (field.kind === "json") {
          try { record[field.key] = JSON.parse(raw); } catch { throw new Error(field.label + " must contain valid JSON."); }
        } else if (field.key === "due_at" && field.kind === "date") record[field.key] = new Date(raw + "T12:00:00").toISOString();
        else record[field.key] = raw.trim();
      }
      if (cmsPageTypes[module]) record.page_type = cmsPageTypes[module];
      const response = await fetch("/api/admin/records", { method: editingId ? "PATCH" : "POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(editingId ? {table:tableFor[module],id:editingId,record} : {table:tableFor[module],record}) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save record.");
      setValues({}); setEditingId(null); setNotice(editingId ? "Record updated." : "Record saved."); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save record."); }
    finally { setSaving(false); }
  }

  async function convertEnquiry(id: unknown) {
    if (typeof id !== "string") return;
    setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/enquiries/convert", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({enquiryId:id}) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not convert enquiry.");
      setNotice(data.conversion?.created ? "Customer created and linked to this enquiry." : "Existing customer found and linked to this enquiry.");
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not convert enquiry."); }
  }

  async function remove(id: unknown) {
    if (typeof id !== "string" || !window.confirm("Delete this record? This cannot be undone.")) return;
    setError(""); setNotice("");
    try {
      const response = await fetch("/api/admin/records", { method:"DELETE", headers:{"Content-Type":"application/json"}, body:JSON.stringify({table:tableFor[module],id}) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not delete record.");
      setNotice("Record deleted."); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not delete record."); }
  }

  if (!config) return null;
  const inputStyle = { width:"100%", padding:"11px 12px", border:"1px solid #d9dedb", borderRadius:8, background:"#fff", color:"#1d2924", fontSize:14 };
  return <section className="ib-module-view">
    <span className="ib-admin-eyebrow">PRIVATE CRM & CMS · OWNER-MANAGED RECORDS</span>
    <h2>{config.title}</h2>
    <p>Create and manage internal records. Only the signed-in owner workspace can call this API.</p>
    {error && <div className="ib-alert error" role="alert">{error}</div>}
    {notice && <div className="ib-alert" role="status">{notice}</div>}
    {(module === "pages" || cmsPageTypes[module]) && <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",margin:"14px 0"}}><span style={{fontSize:13,color:"#64736b"}}>Content starter blocks:</span><button type="button" onClick={()=>setValues(v=>({...v,content:JSON.stringify([{type:"heading",text:"Your section heading"},{type:"paragraph",text:"Write your page content here."},{type:"image",url:"https://example.com/image.jpg",alt:"Describe the image"},{type:"list",items:["First point","Second point"]},{type:"button",text:"Enquire now",url:"/contact"}],null,2)}))} style={{padding:"8px 11px",border:"1px solid #d9dedb",borderRadius:8,background:"#fff",cursor:"pointer"}}>Insert page layout</button><button type="button" onClick={()=>setValues(v=>({...v,content:""}))} style={{padding:"8px 11px",border:"1px solid #d9dedb",borderRadius:8,background:"#fff",cursor:"pointer"}}>Clear content</button></div>}
    <form onSubmit={create} style={{background:"#fff",border:"1px solid #e2e8e4",borderRadius:14,padding:20,margin:"22px 0"}}>
      <h3 style={{marginTop:0}}>{editingId ? "Edit record" : "Add a record"}</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:14}}>
        {config.fields.map(field=><label key={field.key} style={{display:"grid",gap:6,fontSize:13,fontWeight:600,color:"#425149"}}>{field.label}
          {(field.kind === "textarea" || field.kind === "json") ? <textarea placeholder={field.kind === "json" ? '[{"description":"Example","amount":1000}]' : field.key === "content" ? 'Paste text, or JSON blocks: [{"type":"heading","text":"Your heading"},{"type":"paragraph","text":"Your paragraph"},{"type":"image","url":"https://example.com/photo.jpg","alt":"Photo"},{"type":"button","text":"Enquire now","url":"/contact"},{"type":"list","items":["First point","Second point"]}]' : undefined} rows={field.key === "content" ? 12 : field.kind === "json" ? 5 : 3} style={inputStyle} value={values[field.key]||""} onChange={e=>setValues(v=>({...v,[field.key]:e.target.value}))} /> : field.kind === "boolean" ? <select style={inputStyle} value={values[field.key]||"false"} onChange={e=>setValues(v=>({...v,[field.key]:e.target.value}))}><option value="false">No</option><option value="true">Yes</option></select> : field.kind === "customer" || field.kind === "tour" || field.kind === "quote" ? <select style={inputStyle} value={values[field.key]||""} onChange={e=>setValues(v=>({...v,[field.key]:e.target.value}))}><option value="">Select {field.label.toLowerCase()}</option>{(relations[field.kind] || []).map(item=><option key={String(item.id)} value={String(item.id)}>{String(item.full_name || item.title || item.quote_number || item.id)}</option>)}</select> : field.key === "page_type" && (module === "pages" || cmsPageTypes[module]) ? <select style={inputStyle} value={values[field.key]||cmsPageTypes[module]||"custom_page"} onChange={e=>setValues(v=>({...v,[field.key]:e.target.value}))}><option value="custom_page">Custom page</option><option value="destination">Destination</option><option value="experience">Experience</option><option value="tour_package">Tour package landing page</option><option value="blog_article">Blog article</option><option value="landing_page">Landing page</option><option value="campaign_page">Campaign page</option><option value="editorial_page">Editorial guide</option></select> : field.key === "status" && (module === "pages" || Boolean(cmsPageTypes[module])) ? <select style={inputStyle} value={values[field.key]||"draft"} onChange={e=>setValues(v=>({...v,[field.key]:e.target.value}))}><option value="draft">Draft — not public</option><option value="published">Published — visible on website</option><option value="archived">Archived — hidden</option></select> : field.key === "status" && module === "enquiries" ? <select style={inputStyle} value={values[field.key]||"new"} onChange={e=>setValues(v=>({...v,[field.key]:e.target.value}))}><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="quoted">Quoted</option><option value="converted">Converted</option><option value="closed">Closed / lost</option></select> : <input style={inputStyle} type={field.kind==="number"?"number":field.kind==="date"?"date":"text"} step={field.kind==="number"?"any":undefined} value={values[field.key]||""} onChange={e=>setValues(v=>({...v,[field.key]:e.target.value}))} />}
        </label>)}
      </div>
      <div style={{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"}}><button type="submit" disabled={saving} style={{padding:"11px 18px",border:0,borderRadius:8,background:"#173d32",color:"#fff",fontWeight:700,cursor:"pointer"}}>{saving?"Saving…":editingId?"Update record":"Save record"}</button>{editingId&&<button type="button" onClick={cancelEdit} style={{padding:"11px 18px",border:"1px solid #d9dedb",borderRadius:8,background:"#fff",color:"#24352d",cursor:"pointer"}}>Cancel edit</button>}</div>
    </form>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,margin:"24px 0 12px"}}>
      <h3 style={{margin:0}}>Recent records <small style={{fontWeight:400,color:"#718078"}}>(latest 100)</small></h3>
      <button onClick={load} disabled={loading} style={{padding:"8px 12px",border:"1px solid #d9dedb",borderRadius:8,background:"#fff",cursor:"pointer"}}>{loading?"Loading…":"Refresh"}</button>
    </div>
    <div style={{overflowX:"auto",background:"#fff",border:"1px solid #e2e8e4",borderRadius:12}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
        <thead><tr>{config.columns.map(c=><th key={c} style={{textAlign:"left",padding:12,borderBottom:"1px solid #e8ece9",whiteSpace:"nowrap"}}>{c.replace(/_/g," ")}</th>)}<th style={{padding:12,borderBottom:"1px solid #e8ece9"}}>Action</th></tr></thead>
        <tbody>{rows.map((row,i)=><tr key={String(row.id||i)}>{config.columns.map(c=><td key={c} style={{padding:12,borderBottom:"1px solid #f0f2f1",maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{row[c]===null||row[c]===undefined?"—":typeof row[c]==="object"?JSON.stringify(row[c]):String(row[c])}</td>)}<td style={{padding:12,borderBottom:"1px solid #f0f2f1",whiteSpace:"nowrap"}}>{(module === "pages" || Boolean(cmsPageTypes[module])) && row.status === "published" && typeof row.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.slug) && <a href={(row.page_type === "blog_article" ? "/blog/" : row.page_type === "destination" ? "/destinations/" : row.page_type === "experience" ? "/experiences/" : row.page_type === "tour_package" ? "/tours/" : "/") + row.slug} target="_blank" rel="noreferrer" style={{color:"#17624b",marginRight:10}}>View page ↗</a>}<button onClick={()=>startEdit(row)} style={{border:0,background:"transparent",color:"#17624b",cursor:"pointer",marginRight:10}}>Edit</button>{module === "enquiries" && !row.customer_id && <button onClick={()=>convertEnquiry(row.id)} style={{border:0,background:"transparent",color:"#17624b",cursor:"pointer",marginRight:10}}>Convert to customer</button>}{(module === "pages" || Boolean(cmsPageTypes[module]) || module === "tasks") && <button onClick={()=>remove(row.id)} style={{border:0,background:"transparent",color:"#a33",cursor:"pointer"}}>Delete</button>}</td></tr>)}
        {!loading&&rows.length===0&&<tr><td colSpan={config.columns.length+1} style={{padding:20,textAlign:"center",color:"#718078"}}>No records yet.</td></tr>}
        {loading&&<tr><td colSpan={config.columns.length+1} style={{padding:20,textAlign:"center",color:"#718078"}}>Loading records…</td></tr>}
      </tbody></table>
    </div>
  </section>;
}
