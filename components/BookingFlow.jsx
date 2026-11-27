'use client';
// One-click booking: the calendar (BOOKING_URL) opens straight away, prefilled with the visitor's
// email if we have it → when a slot is booked, a confirmation shows the 3-min demo and the next step
// (the pilot call). If the calendar can't load (blocked, offline, wrong link), the visitor is sent
// to the /contact/ form instead, so a demo request is never lost.
import { useEffect, useRef, useState } from 'react';
import { bookingSrc, isBookingDone } from '@/lib/booking';
import { featuredVideo } from '@/lib/content';
import VideoPlayer from './VideoPlayer';
import { track } from './Analytics';
import { Icon } from './Icons';

const LOAD_TIMEOUT_MS = 10000;

export default function BookingFlow({ email = '', name = '', source = 'Book a demo' }) {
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
