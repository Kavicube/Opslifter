'use client';
// Cookie banner for analytics. Shown only when GA4 is configured (lib/config.js) and the visitor
// hasn't chosen yet. "Reject" is as easy as "Accept". The footer's "Cookie settings" link reopens it.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { GA4_MEASUREMENT_ID } from '@/lib/config';
import { getConsent, setConsent } from './Analytics';

export const OPEN_CONSENT_EVENT = 'opslifter:open-consent';

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!GA4_MEASUREMENT_ID) return;
    if (!getConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);
  if (!open) return null;
  const choose = (v) => { setConsent(v); setOpen(false); };
  return (
    <div className="consent" role="region" aria-label="Cookie choice">
      <p>We&apos;d like to use Google Analytics cookies to see which pages help people. No ads, and nothing is set unless you accept. <Link href="/privacy/">Privacy notice</Link></p>
      <div className="consent-btns">
        <button type="button" className="btn btn-line btn-sm" onClick={() => choose('denied')}>Reject</button>
        <button type="button" className="btn btn-line btn-sm consent-ok" onClick={() => choose('granted')}>Accept analytics</button>
      </div>
    </div>
  );
}

// Small text button for the footer.
export function CookieSettingsLink() {
  if (!GA4_MEASUREMENT_ID) return null;
  return <button type="button" className="foot-link-btn" onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT))}>Cookie settings</button>;
}
