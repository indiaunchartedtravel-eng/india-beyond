'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HomeEnquiryForm({ defaultDestination = '', defaultTrip = '' }: { defaultDestination?: string; defaultTrip?: string }) {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const formElement = event.currentTarget;
    const data = new FormData(formElement);
    const name = String(data.get('name') || '').trim();
    const contact = String(data.get('contact') || '').trim();
    const destination = String(data.get('destination') || '').trim();
    const packageName = String(data.get('package') || '').trim();
    const travelWindow = String(data.get('travelWindow') || '').trim();
    const travellers = String(data.get('travellers') || '').trim();
    const message = String(data.get('message') || '').trim();

    const isEmail = contact.includes('@');
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: isEmail ? contact : '',
          phone: isEmail ? '' : contact,
          destination,
          package: packageName,
          travellers,
          interests: 'Homepage enquiry',
          message: [travelWindow ? 'Preferred travel dates: ' + travelWindow : '', message].filter(Boolean).join('\n\n'),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'We could not send your enquiry. Please try again.');
      setSent(true);
      formElement.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return <div className="home-form-success" role="status"><CheckCircle2 size={22}/><div><strong>Thank you. Your enquiry has been received.</strong><p>We’ll review your travel details and get back to you. This is an enquiry, not a confirmed booking.</p></div></div>;
  }

  return (
    <form className="home-enquiry-form" onSubmit={submit}>
      {defaultTrip && <input type="hidden" name="package" value={defaultTrip}/>}
      <label>Name<input name="name" autoComplete="name" required placeholder="Your name"/></label>
      <label>WhatsApp or email<input name="contact" autoComplete="email" required placeholder="Your number or email address"/></label>
      <label>Destination or trip<input name="destination" required defaultValue={defaultDestination} placeholder="Rajasthan, Goa, Royal Rajasthan Discovery…"/></label>
      <div className="home-form-row">
        <label>Travel dates or month<input name="travelWindow" placeholder="e.g. 12–20 February 2027"/></label>
        <label>Travellers<select name="travellers" defaultValue="2"><option value="1">1 traveller</option><option value="2">2 travellers</option><option value="3">3 travellers</option><option value="4">4 travellers</option><option value="5">5 travellers</option><option value="6+">6+ travellers</option></select></label>
      </div>
      <label>What would you like us to know?<textarea name="message" rows={3} placeholder="Your interests, preferred pace, accommodation or any questions…"/></label>
      <button type="submit" className="iu-button iu-button-primary" disabled={busy}>{busy ? 'Sending enquiry…' : <>Send enquiry <ArrowRight size={16}/></>}</button>
      {error && <p className="home-form-error" role="alert">{error}</p>}
      <p className="home-form-note">An enquiry is not a booking. No payment is required at this stage. We’ll review your request and send a written quote.</p>
    </form>
  );
}
