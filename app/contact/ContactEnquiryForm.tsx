'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ContactEnquiryForm({ defaultService = 'India Tours' }: { defaultService?: string }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '', destination: '', date: '', departure: '', travellers: '2', budget: '', package: '', centre: '', interests: '', message: '', website: '', service: defaultService });
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setForm(current => ({ ...current, destination: query.get('destination') || current.destination, package: query.get('package') || current.package, centre: query.get('centre') || current.centre, interests: query.get('interests') || current.interests, service: query.get('service') || defaultService }));
  }, [defaultService]);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const update = (key: keyof typeof form, value: string) => setForm(current => ({ ...current, [key]: value }));
  const todayInIndia = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.email.trim() && !form.phone.trim()) { setError('Please provide either an email address or a WhatsApp / phone number.'); return; }
    if (Boolean(form.date) !== Boolean(form.departure)) { setError('Please enter both arrival and departure dates, or leave both blank.'); return; }
    if (form.date && form.departure < form.date) { setError('Departure date must be on or after arrival.'); return; }
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, interests: [form.service, form.interests].filter(Boolean).join(' | ') }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'We could not submit your enquiry. Please try again.');
      setSent(true);
      setForm({ name: '', email: '', phone: '', country: '', destination: '', date: '', departure: '', travellers: '2', budget: '', package: '', centre: '', interests: '', message: '', website: '', service: defaultService });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  const fieldStyle = { width: '100%', padding: 13, border: '1px solid #dce3dd', borderRadius: 6, font: 'inherit', color: '#19332d', background: '#fff' } as const;

  if (sent) return <div role="status" className="wellness-detail-note"><CheckCircle2 /><div><b>Thank you. Your enquiry has been received.</b><p>Our team will review your travel details and get back to you. This is an enquiry, not a confirmed booking.</p></div></div>;

  return <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 16, border: '1px solid #e3e8e3', borderRadius: 10, padding: 24, background: '#fff' }}>
    <div aria-hidden="true" style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }}><label>Leave this field empty<input tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={e => update('website', e.target.value)} /></label></div>
    <label>Full name *<input required autoComplete="name" value={form.name} onChange={e => update('name', e.target.value)} style={fieldStyle} /></label>
    <label>Email address<input type="email" autoComplete="email" value={form.email} onChange={e => update('email', e.target.value)} style={fieldStyle} /></label>
    <label>WhatsApp / phone<input type="tel" autoComplete="tel" value={form.phone} onChange={e => update('phone', e.target.value)} style={fieldStyle} /></label>
    <label>Country of residence<input autoComplete="country-name" value={form.country} onChange={e => update('country', e.target.value)} style={fieldStyle} /></label>
    <label>What would you like help with? *<select required value={form.service} onChange={e => update("service", e.target.value)} style={fieldStyle}><option>India Tours</option><option>Goa Wellness Holidays</option><option>Bike Tours</option><option>Taxi & Transport</option><option>Group / Corporate Travel</option><option>Travel Agent / B2B Partnership</option></select></label>
    <label>Where would you like to travel? *<input required placeholder="e.g. Rajasthan, Kerala, Goa" value={form.destination} onChange={e => update('destination', e.target.value)} style={fieldStyle} /></label>
    <label>Preferred arrival date<input type="date" min={todayInIndia} value={form.date} onChange={e => update('date', e.target.value)} style={fieldStyle} /></label>
    <label>Departure date<input type="date" min={form.date || todayInIndia} value={form.departure} onChange={e => update('departure', e.target.value)} style={fieldStyle} /></label>
    <label>Travellers<select value={form.travellers} onChange={e => update('travellers', e.target.value)} style={fieldStyle}>{['1','2','3','4','5','6+'].map(value => <option key={value} value={value}>{value} {value === '1' ? 'traveller' : 'travellers'}</option>)}</select></label>
    <label>Tour / package / service<input value={form.package} onChange={e => update('package', e.target.value)} style={fieldStyle} placeholder="Name of the tour or service, if known" /></label>
    <label>Preferred property or operator<input value={form.centre} onChange={e => update('centre', e.target.value)} style={fieldStyle} placeholder="Hotel, retreat or local operator, if known" /></label>
    <label>Travel interests<input value={form.interests} onChange={e => update('interests', e.target.value)} style={fieldStyle} placeholder="Yoga, Ayurveda, Panchakarma…" /></label>
    <label>Approximate budget per person<select value={form.budget} onChange={e => update('budget', e.target.value)} style={fieldStyle}><option value="">Please select</option><option>Under ₹25,000</option><option>₹25,000–₹50,000</option><option>₹50,000–₹1,00,000</option><option>₹1,00,000–₹2,00,000</option><option>Above ₹2,00,000</option><option>Flexible / need advice</option></select></label>
    <label style={{ gridColumn: '1 / -1' }}>Tell us about your trip<textarea rows={5} value={form.message} onChange={e => update('message', e.target.value)} placeholder="Interests, preferred pace, destinations or special requests…" style={fieldStyle} /></label>
    <button type="submit" disabled={busy} className="search-btn" style={{ border: 0, cursor: busy ? 'wait' : 'pointer', justifySelf: 'start' }}>{busy ? 'Sending enquiry…' : <>Send travel enquiry <ArrowRight size={16} /></>}</button>
    {error && <p role="alert" style={{ color: '#a32626', gridColumn: '1 / -1' }}>{error}</p>}
    <small style={{ gridColumn: '1 / -1', color: '#64736c' }}>Please provide at least one contact method: email or WhatsApp / phone. Your details will be used to respond to this request. Read our <a href="/privacy-policy" style={{ color: '#19332d', textDecoration: 'underline' }}>Privacy Policy</a>. Sending this form does not confirm a reservation. Prices and availability are confirmed in writing.</small>
  </form>;
}
