'use client';
// The "Book a demo" request form: 3 required fields + an optional note. Sends to /demo-request.php on
// the GoDaddy hosting, which emails the team. After sending: the booking calendar (if BOOKING_URL is
// set in lib/config.js) prefilled with name + email, otherwise the 3-min demo link.
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { site, featuredVideo, watchUrl } from '@/lib/content';
import { track } from './Analytics';
import { PlayIcon, Icon } from './Icons';
import BookingFlow from './BookingFlow';
import { hasBooking } from '@/lib/booking';

// sessionStorage key the footer email box uses to hand the email to /contact/ without a query string.
export const PREFILL_KEY = 'opslifter:prefill-email';

// Pricing buttons link to /contact/?plan=… (a plan name in the URL is fine; personal data is not).
// Only these values are accepted, so the URL can't inject arbitrary text into the request email.
export const PLANS = { cloud: 'Cloud', onprem: 'On-prem', addons: 'Add-ons', pilot: '4-week pilot' };
export const planFromUrl = (url) => {
  try { const p = new URL(url, window.location.href).searchParams.get('plan'); return PLANS[p] ? p : ''; } catch { return ''; }
};


export default function DemoForm({ onDone, email = '', source: sourceProp = 'Contact page', contactPage = false }) {
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const started = useRef(0);
  const emailRef = useRef(null);
  const [source, setSource] = useState(sourceProp);
  const [who, setWho] = useState({ name: '', email: '' });
  useEffect(() => { started.current = Math.floor(Date.now() / 1000); }, []);

  // /contact/ only: take the email handed over by the footer (then delete it) and the plan from ?plan=.
  useEffect(() => {
    if (!contactPage) return;
    try {
      const saved = sessionStorage.getItem(PREFILL_KEY);
      if (saved) {
        if (emailRef.current && !emailRef.current.value) emailRef.current.value = saved;
        sessionStorage.removeItem(PREFILL_KEY);
      }
    } catch { /* storage blocked: nothing to prefill */ }
    const plan = planFromUrl(window.location.href);
    if (plan) setSource(`${sourceProp} · plan: ${PLANS[plan]}`);
  }, [contactPage, sourceProp]);

  const [mail, setMail] = useState('');
  const [via, setVia] = useState('');

  // If the server can't send (e.g. local preview has no PHP), offer the same details as a ready-made email.
  const mailFallback = (d) => {
    const body = [`Form: ${source}`, `Name: ${d.get('name')}`, `Email: ${d.get('email')}`, `Company: ${d.get('company')}`, '', 'Message:', d.get('message') || '-'].join('\n');
    const subject = `OpsLifter ${source.startsWith('Contact') ? 'contact request' : 'demo request'}: ${d.get('company')}`;
    return `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setState('sending'); setError(''); setMail('');
    const data = new FormData(form);
    data.append('t', String(started.current));
    setWho({ name: String(data.get('name') || ''), email: String(data.get('email') || '') });
    const fail = (msg) => { setState('error'); setError(msg); setMail(mailFallback(data)); };
    // Local preview (npm run dev on your laptop) has no PHP, so it sends through the live
    // handler on opslifter.com instead. The browser can't read that reply, so it's treated as sent.
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
    if (local && site.liveFormUrl) {
      try {
        await fetch(site.liveFormUrl, { method: 'POST', body: data, mode: 'no-cors' });
        setVia('live'); setState('sent'); form.reset(); track('demo_form_submit', { source, local: true });
      } catch {
        fail('We couldn’t reach opslifter.com from this preview. Please send it by email instead.');
      }
      return;
    }
    try {
      const res = await fetch('/demo-request.php', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const type = res.headers.get('content-type') || '';
      if (!type.includes('json')) {
        // No PHP here: local preview (npm run dev / serve) or a host without PHP.
        fail('This preview can’t send forms. The form sends from the live site (opslifter.com). You can send the same details by email instead.');
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { setState('sent'); form.reset(); track('demo_form_submit', { source }); }
      else fail(json.error || `We couldn’t send that just now. Please send it by email instead.`);
    } catch {
      fail('We couldn’t reach the server. Please send it by email instead.');
    }
  }

  if (state === 'sent') {
    return (
      <div className="form-done" role="status">
        <span className="done-ic"><Icon name="check" size={22} stroke={2.6} /></span>
        <h3>{source.startsWith('Contact') ? 'Thanks, we\u2019ve got your message.' : 'Thanks, we\u2019ve got your request.'}</h3>
        {via === 'live' && <p className="form-note">Local preview: sent through opslifter.com to {site.contactEmail}.</p>}
        {hasBooking() ? (
          <>
            <p>Pick a time that suits you, and we&apos;ll send the invite.</p>
            <BookingFlow name={who.name} email={who.email} source={source} />
          </>
        ) : (
          <>
            <p>Our team will reply shortly to set a time for your 30-minute demo.</p>
            <div className="btns">
              <Link className="btn btn-line" href={watchUrl(featuredVideo)} onClick={onDone} data-cta="form_watch"><PlayIcon size={14} color="currentColor" /> Watch the 3-min demo</Link>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <form className="demo-form" onSubmit={submit} noValidate>
      <div className="form-row">
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Work email<input ref={emailRef} name="email" type="email" autoComplete="email" required defaultValue={email} /></label>
      </div>
      <label>Company<input name="company" autoComplete="organization" required /></label>
      <label>What should AI take off your service desk? <span className="opt">(optional)</span><textarea name="message" rows="3" /></label>
      <input type="hidden" name="source" value={source} />
      <label className="hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {state === 'error' && (
        <div className="form-error" role="alert">
          <p>{error}</p>
          {mail && <a className="btn btn-line btn-sm" href={mail} data-cta="form_mail_fallback"><Icon name="chat" size={16} /> Send by email to {site.contactEmail}</a>}
        </div>
      )}
      <button className="btn btn-orange" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Book a demo'}
      </button>
      <p className="form-note">30-minute call. We only use your details to arrange the demo.</p>
    </form>
  );
}
