"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, ClipboardCheck, GitCompareArrows, ArrowRight } from "lucide-react";

const fieldStyle = { width: "100%", padding: "12px 13px", border: "1px solid #dce3dd", borderRadius: 5, background: "#fff", color: "#203a32", font: "inherit", marginTop: 6 } as const;
const labelStyle = { display: "block", color: "#52645c", fontSize: 12, fontWeight: 700 } as const;
const money = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export default function RetreatPlanningTools() {
  const [guests, setGuests] = useState(16);
  const [rooms, setRooms] = useState(8);
  const [nights, setNights] = useState(5);
  const [roomRate, setRoomRate] = useState(6500);
  const [mealRate, setMealRate] = useState(1200);
  const [transfer, setTransfer] = useState(12000);
  const estimate = useMemo(() => {
    const accommodation = rooms * nights * roomRate;
    const meals = guests * nights * mealRate;
    const total = accommodation + meals + transfer;
    return { accommodation, meals, total, perGuest: guests > 0 ? total / guests : 0 };
  }, [guests, rooms, nights, roomRate, mealRate, transfer]);

  return <section style={{ background: "#f0eee7", padding: "76px 24px" }}>
    <div style={{ maxWidth: 1160, margin: "0 auto" }}>
      <div style={{ maxWidth: 760, marginBottom: 34 }}>
        <div style={{ color: "#9b784e", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>TOOLS FOR RETREAT ORGANISERS</div>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(32px,4vw,46px)", fontWeight: 500, lineHeight: 1.12, margin: "13px 0" }}>Plan the practical details before you enquire.</h2>
        <p style={{ color: "#66766e", lineHeight: 1.85, fontSize: 15 }}>Use these planning tools to shape your requirements. The estimate uses figures you enter; it is not a venue quotation or confirmation of availability.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 20, alignItems: "stretch" }}>
        <article style={{ background: "#fff", border: "1px solid #e5e1d8", borderRadius: 9, padding: 24 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", color: "#9b784e" }}><Calculator size={20}/><span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.4 }}>GROUP COST ESTIMATOR</span></div>
          <h3 style={{ fontFamily: "Georgia,serif", fontSize: 27, fontWeight: 500, margin: "13px 0 18px" }}>Build a working budget</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
            <label style={labelStyle}>Participants<input type="number" min="1" max="300" value={guests} onChange={e=>setGuests(Math.max(1,Number(e.target.value)||1))} style={fieldStyle}/></label>
            <label style={labelStyle}>Rooms<input type="number" min="1" max="150" value={rooms} onChange={e=>setRooms(Math.max(1,Number(e.target.value)||1))} style={fieldStyle}/></label>
            <label style={labelStyle}>Nights<input type="number" min="1" max="60" value={nights} onChange={e=>setNights(Math.max(1,Number(e.target.value)||1))} style={fieldStyle}/></label>
            <label style={labelStyle}>Room rate / night (₹)<input type="number" min="0" value={roomRate} onChange={e=>setRoomRate(Math.max(0,Number(e.target.value)||0))} style={fieldStyle}/></label>
            <label style={labelStyle}>Meals / person / day (₹)<input type="number" min="0" value={mealRate} onChange={e=>setMealRate(Math.max(0,Number(e.target.value)||0))} style={fieldStyle}/></label>
            <label style={labelStyle}>Transfers total (₹)<input type="number" min="0" value={transfer} onChange={e=>setTransfer(Math.max(0,Number(e.target.value)||0))} style={fieldStyle}/></label>
          </div>
          <div style={{ background: "#f4f1e9", borderRadius: 7, padding: 17, marginTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, color: "#66766e", marginBottom: 8 }}><span>Accommodation</span><strong>{money(estimate.accommodation)}</strong></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, color: "#66766e", marginBottom: 12 }}><span>Meals (estimate)</span><strong>{money(estimate.meals)}</strong></div>
            <div style={{ borderTop: "1px solid #ddd5c7", paddingTop: 12, display: "flex", justifyContent: "space-between", gap: 12, color: "#203a32" }}><strong>Working total</strong><strong>{money(estimate.total)}</strong></div>
            <div style={{ marginTop: 7, color: "#203a32", fontSize: 13 }}>Approx. {money(estimate.perGuest)} per participant</div>
          </div>
          <p style={{ fontSize: 11, lineHeight: 1.65, color: "#7b8179", margin: "13px 0 0" }}>Excludes taxes, facilitator costs, venue hire, activities and other items not entered. Confirm all rates and inclusions with the property.</p>
        </article>

        <article style={{ background: "#fff", border: "1px solid #e5e1d8", borderRadius: 9, padding: 24 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", color: "#9b784e" }}><GitCompareArrows size={20}/><span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.4 }}>VENUE COMPARISON</span></div>
          <h3 style={{ fontFamily: "Georgia,serif", fontSize: 27, fontWeight: 500, margin: "13px 0 18px" }}>Start with the right questions</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, textAlign: "left" }}>
              <thead><tr style={{ color: "#9b784e" }}><th style={{ padding: "10px 7px", borderBottom: "1px solid #e7e2d8" }}>What to compare</th><th style={{ padding: "10px 7px", borderBottom: "1px solid #e7e2d8" }}>Alpa Viram</th><th style={{ padding: "10px 7px", borderBottom: "1px solid #e7e2d8" }}>Nalanda</th></tr></thead>
              <tbody>
                {[
                  ["Location","Mandrem, Goa","Mandrem, Goa"],
                  ["Practice spaces","3 yoga shalas","Confirm for dates"],
                  ["Wellness","Ayurveda facilities","Ayurveda & Panchakarma"],
                  ["Room allocation","Confirm for dates","Confirm for dates"],
                  ["Meals & group capacity","Confirm for dates","Confirm for dates"],
                  ["Rates & availability","Enquiry required","Enquiry required"]
                ].map(row=><tr key={row[0]}><th style={{ padding: "11px 7px", borderBottom: "1px solid #eeeae3", color: "#52645c", fontWeight: 600 }}>{row[0]}</th><td style={{ padding: "11px 7px", borderBottom: "1px solid #eeeae3", color: "#66766e" }}>{row[1]}</td><td style={{ padding: "11px 7px", borderBottom: "1px solid #eeeae3", color: "#66766e" }}>{row[2]}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 11, color: "#7b8179", lineHeight: 1.65, marginTop: 13 }}>This is an initial comparison, not a statement of live inventory. All facilities, room details, capacity and terms must be reconfirmed.</p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 15 }}><Link href="/alpa-viram-retreat-goa" style={{ color: "#244c43", fontSize: 12, fontWeight: 700 }}>Alpa Viram details →</Link><Link href="https://nalandaretreat.com" target="_blank" rel="noreferrer" style={{ color: "#244c43", fontSize: 12, fontWeight: 700 }}>Nalanda website →</Link></div>
        </article>

        <article style={{ background: "#fff", border: "1px solid #e5e1d8", borderRadius: 9, padding: 24 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", color: "#9b784e" }}><ClipboardCheck size={20}/><span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.4 }}>ORGANISER CHECKLIST</span></div>
          <h3 style={{ fontFamily: "Georgia,serif", fontSize: 27, fontWeight: 500, margin: "13px 0 18px" }}>What to prepare</h3>
          {["Your expected participant count and room-sharing plan","Preferred dates plus one alternative date range","Daily schedule and practice-space requirements","Meal plan and dietary requirements","Any specialist wellness services requested","Airport transfers and local transport needs","Your website or social profile and facilitator details","Your approximate budget per participant"].map(item=><label key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 0", borderBottom: "1px solid #f0ede7", color: "#52645c", fontSize: 12, lineHeight: 1.55 }}><input type="checkbox" style={{ marginTop: 2, accentColor: "#244c43" }}/>{item}</label>)}
          <Link href="/host-a-retreat#retreat-enquiry" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#244c43", color: "#fff", textDecoration: "none", padding: "13px 16px", fontSize: 12, fontWeight: 700, marginTop: 20 }}>Send your retreat brief <ArrowRight size={15}/></Link>
        </article>
      </div>
    </div>
  </section>;
}
