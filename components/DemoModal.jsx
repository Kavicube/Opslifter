'use client';
// Pop-up for "Book a demo". Any link or button with data-demo opens it (the link still goes to
// /contact/ without JavaScript). Other code can open it with the "open-demo" event ({ email, source }).
//   · BOOKING_URL set (lib/config.js) → the booking calendar opens straight away (BookingFlow).
//   · Not set, or a "Contact" request → the request form (DemoForm), and the team replies by email.
import { useEffect, useRef, useState } from 'react';
import DemoForm, { PLANS, planFromUrl } from './DemoForm';
import BookingFlow from './BookingFlow';
import { hasBooking, canEmbed } from '@/lib/booking';

export default function DemoModal() {
  const ref = useRef(null);
  const [key, setKey] = useState(0);
  const [email, setEmail] = useState('');
  const [source, setSource] = useState('Book a demo');
  useEffect(() => {
    const open = (prefill = '', src = 'Book a demo') => { setEmail(prefill); setSource(src); setKey((k) => k + 1); ref.current?.showModal(); };
    const onClick = (e) => {
      const t = e.target.closest('[data-demo]');
      if (!t || !ref.current) return;
      e.preventDefault();
      // Pricing links carry ?plan=…; keep that intent in the request when the pop-up opens instead of /contact/.
      const plan = t.getAttribute('href') ? planFromUrl(t.getAttribute('href')) : '';
      const base = t.dataset.cta ? `Book a demo (${t.dataset.cta})` : 'Book a demo';
      open('', plan ? `${base} · plan: ${PLANS[plan]}` : base);
    };
    const onEvent = (e) => open(e.detail?.email || '', e.detail?.source || 'Book a demo (footer email box)');
    document.addEventListener('click', onClick);
    window.addEventListener('open-demo', onEvent);
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('open-demo', onEvent); };
  }, []);
  const close = () => ref.current && ref.current.close();
  const contact = source.startsWith('Contact');
  const booking = hasBooking() && !contact;
  return (
    <dialog ref={ref} className={`demo-dialog${booking && canEmbed() ? ' wide' : ''}`} aria-labelledby="demo-title" onClick={(e) => { if (e.target === ref.current) close(); }}>
      <div className="demo-box">
        <button type="button" className="demo-x" aria-label="Close" onClick={close}>×</button>
        <p className="eyebrow">{contact ? 'Contact us' : 'Book a demo'}</p>
        <h2 id="demo-title">{booking ? <>Pick a time for your <span className="accent">30-min demo.</span></> : <>See OpsLifter on <span className="accent">your ServiceNow.</span></>}</h2>
        {booking
          ? <BookingFlow key={key} email={email} source={source} />
          : <DemoForm key={key} onDone={close} email={email} source={source} />}
      </div>
    </dialog>
  );
}
