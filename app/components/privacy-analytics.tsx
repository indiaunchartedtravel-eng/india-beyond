'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const CONSENT_KEY = 'india-beyond-analytics-consent';
const SESSION_KEY = 'india-beyond-analytics-session';

export default function PrivacyAnalytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<'unknown' | 'yes' | 'no'>('unknown');

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === 'yes' || saved === 'no') setChoice(saved);
  }, []);

  useEffect(() => {
    if (choice !== 'yes') return;
    const path = pathname || '/';
    let session = window.sessionStorage.getItem(SESSION_KEY);
    if (!session) {
      session = window.crypto.randomUUID();
      window.sessionStorage.setItem(SESSION_KEY, session);
    }
    let referrer = '';
    try {
      if (document.referrer) referrer = new URL(document.referrer).origin;
    } catch {
      referrer = '';
    }
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ consent: true, path, referrer, session }),
      keepalive: true
    }).catch(() => undefined);
  }, [choice, pathname]);

  const saveChoice = (value: 'yes' | 'no') => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setChoice(value);
  };

  if (choice !== 'unknown') return null;

  return (
    <aside aria-label="Privacy preferences" style={{
      position: 'fixed', zIndex: 60, left: 18, right: 18, bottom: 18,
      maxWidth: 680, margin: '0 auto', padding: '16px 18px',
      background: '#fff', color: '#192d2b', border: '1px solid #e8e8e1',
      borderRadius: 8, boxShadow: '0 10px 40px #10251f22'
    }}>
      <strong style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>Your privacy matters</strong>
      <p style={{ fontSize: 12, lineHeight: 1.6, color: '#667571', margin: '0 0 12px' }}>
        Allow anonymous analytics to help us understand which destinations and tour pages are useful.
        We do not store your name, email, phone number or IP address through this feature.
      </p>
      <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
        <button onClick={() => saveChoice('yes')} style={{
          border: 0, borderRadius: 4, padding: '9px 13px',
          background: '#244c43', color: '#fff', fontSize: 11, fontWeight: 600
        }}>Allow analytics</button>
        <button onClick={() => saveChoice('no')} style={{
          border: '1px solid #d9dfd9', borderRadius: 4, padding: '9px 13px',
          background: '#fff', color: '#244c43', fontSize: 11, fontWeight: 600
        }}>Only necessary</button>
      </div>
    </aside>
  );
}
