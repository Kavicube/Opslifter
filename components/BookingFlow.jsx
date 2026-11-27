'use client';
// One-click booking: the calendar (BOOKING_URL) opens straight away, prefilled with the visitor's
// email if we have it → when a slot is booked, a confirmation shows the 3-min demo and the next step
// (the pilot call). If the calendar can't load (blocked, offline, wrong link), the visitor is sent
// to the /contact/ form instead, so a demo request is never lost.
import { useEffect, useRef, useState } from 'react';
import { bookingSrc, isBookingDone, canEmbed } from '@/lib/booking';
import { featuredVideo } from '@/lib/content';
import VideoPlayer from './VideoPlayer';
import { track } from './Analytics';
import { Icon } from './Icons';

const LOAD_TIMEOUT_MS = 10000;

export default function BookingFlow(props) {
  return canEmbed() ? <EmbeddedBooking {...props} /> : <NewTabBooking {...props} />;
}

// Microsoft Bookings can't be framed and can't redirect back or tell us a slot was booked.
// So: one button opens the calendar in a new tab, and when the visitor comes back to this tab
// the pop-up switches to the "booked" view (3-min video + next steps), with a way to reopen it.
function NewTabBooking({ source = 'Book a demo' }) {
  const [step, setStep] = useState('start'); // start | opened | back
  const src = bookingSrc();
  useEffect(() => {
    if (step !== 'opened') return undefined;
    const onBack = () => {
      if (document.visibilityState !== 'visible') return;
      setStep('back');
      track('booking_return', { source });
    };
    document.addEventListener('visibilitychange', onBack);
    return () => document.removeEventListener('visibilitychange', onBack);
  }, [step, source]);

  const open = () => { setStep('opened'); track('booking_open', { source }); };
  const link = (label) => (
    <a className="btn btn-orange" href={src} target="_blank" rel="noopener noreferrer" data-cta="booking_open" onClick={open}>
      <Icon name="calendar" size={16} /> {label}
    </a>
  );

  if (step === 'back') {
    return (
      <div className="booked" role="status">
        <span className="done-ic"><Icon name="check" size={22} stroke={2.6} /></span>
        <h3>Booked your slot? Check your inbox for the Teams invite.</h3>
        <p>While you wait, here&apos;s OpsLifter in 3 minutes:</p>
        <VideoPlayer video={featuredVideo} />
        <ol className="next-steps">
          <li><b>Demo call (30 min).</b> We show OpsLifter on issues your service desk handles most.</li>
          <li><b>Pilot call.</b> We scope a 4-week pilot on one service area, with real tickets.</li>
        </ol>
        <p className="form-note">Haven&apos;t picked a time yet? <a href={src} target="_blank" rel="noopener noreferrer" data-cta="booking_open" onClick={open}>Open the calendar again</a>.</p>
      </div>
    );
  }

  return (
    <div className="booking booking-tab">
      <p>Pick a 30-minute slot on our calendar. It opens in a new tab, and the Teams invite arrives by email.</p>
      {link(step === 'opened' ? 'Open the calendar again' : 'Open the calendar')}
      {step === 'opened' && <p className="form-note" role="status">Calendar opened in a new tab. Come back here once you&apos;ve booked.</p>}
      <p className="form-note">Prefer email? <a href="/contact/" data-cta="booking_fallback">Use the request form</a>.</p>
    </div>
  );
}

function EmbeddedBooking({ email = '', name = '', source = 'Book a demo' }) {
  const [state, setState] = useState('loading'); // loading | ready | done | failed
  const [src] = useState(() => bookingSrc({ email, name }));
  const timer = useRef(0);

  useEffect(() => {
    timer.current = setTimeout(() => setState((s) => (s === 'loading' ? 'failed' : s)), LOAD_TIMEOUT_MS);
    const onMsg = (e) => {
      if (!isBookingDone(e)) return;
      setState('done');
      track('booking_complete', { source });
    };
    window.addEventListener('message', onMsg);
    return () => { clearTimeout(timer.current); window.removeEventListener('message', onMsg); };
  }, [source]);

  if (state === 'done') {
    return (
      <div className="booked" role="status">
        <span className="done-ic"><Icon name="check" size={22} stroke={2.6} /></span>
        <h3>You&apos;re booked. Check your inbox for the invite.</h3>
        <p>While you wait, here&apos;s OpsLifter in 3 minutes:</p>
        <VideoPlayer video={featuredVideo} />
        <ol className="next-steps">
          <li><b>Demo call (30 min).</b> We show OpsLifter on issues your service desk handles most.</li>
          <li><b>Pilot call.</b> We scope a 4-week pilot on one service area, with real tickets.</li>
        </ol>
      </div>
    );
  }

  if (state === 'failed') {
    return (
      <div className="form-error" role="alert">
        <p>The booking calendar didn&apos;t load. Send us your details instead and we&apos;ll reply to set a time.</p>
        <a className="btn btn-line btn-sm" href="/contact/" data-cta="booking_fallback">Open the request form</a>
      </div>
    );
  }

  return (
    <div className="booking">
      {state === 'loading' && <p className="booking-loading" role="status"><span className="spin" aria-hidden="true" /> Loading the calendar…</p>}
      <iframe className="booking-frame" src={src} title="Pick a time for your OpsLifter demo"
        onLoad={() => { clearTimeout(timer.current); setState((s) => (s === 'loading' ? 'ready' : s)); }} />
      <p className="form-note">Can&apos;t see the calendar? <a href="/contact/" data-cta="booking_fallback">Use the request form</a>.</p>
    </div>
  );
}
