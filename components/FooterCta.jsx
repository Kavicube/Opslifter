'use client';
// Last call to action: type a work email and press Book a demo.
//   · BOOKING_URL set (lib/config.js) → the booking calendar opens in a pop-up, prefilled with the email.
//   · Not set → the email is kept in sessionStorage (never in the URL, so it can't leak into server logs
//     or analytics), then /contact/ opens, fills it in and clears it.
// Without JavaScript the form still goes to /contact/, but sends nothing: the input has no name.
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { hasBooking } from '@/lib/booking';
import { Icon } from './Icons';
import { PREFILL_KEY } from './DemoForm';

export default function FooterCta() {
  const [email, setEmail] = useState('');
  const router = useRouter();
  const submit = (e) => {
    e.preventDefault();
    if (hasBooking()) {
      window.dispatchEvent(new CustomEvent('open-demo', { detail: { email: email.trim(), source: 'Book a demo (footer email box)' } }));
      return;
    }
    try { sessionStorage.setItem(PREFILL_KEY, email.trim()); } catch { /* storage blocked: the form just starts empty */ }
    router.push('/contact/');
  };
  return (
    <div className="foot-cta"><div className="wrap">
      <div className="foot-cta-box">
        <div>
          <h2>Describe it. <span>Let AI sort it.</span></h2>
          <p>See OpsLifter on your ServiceNow · 30-minute call</p>
        </div>
        <form className="inline-form" onSubmit={submit} action="/contact/" method="get">
          <label className="sr-only" htmlFor="cta-email">Work email</label>
          {/* No name attribute on purpose: nothing typed here is ever put in a URL. */}
          <input id="cta-email" type="email" required placeholder="Work email" autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn btn-orange" type="submit" data-cta="footer_book">Book a demo</button>
          <small>{hasBooking() ? <><Icon name="calendar" size={14} /> Pick a time right after.</> : "We'll reply to set a time."}</small>
        </form>
      </div>
    </div></div>
  );
}
