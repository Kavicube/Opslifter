// Booking calendar helpers for Microsoft Bookings, Calendly, Cal.com and HubSpot Meetings (BOOKING_URL in lib/config.js).
import { BOOKING_URL } from './config';

export const hasBooking = () => Boolean(BOOKING_URL);

// Microsoft Bookings refuses to load inside another site (frame-ancestors), so it opens in a new tab.
export function canEmbed() {
  try { return !/(^|\.)(bookings\.cloud\.microsoft|outlook\.office(365)?\.com)$/.test(new URL(BOOKING_URL).hostname); }
  catch { return false; }
}

// The embed link, with name/email filled in. All three tools accept ?name=&email=
// (HubSpot also reads firstname). Calendly only sends "booked" messages with embed_domain set.
export function bookingSrc({ name = '', email = '' } = {}) {
  try {
    const u = new URL(BOOKING_URL);
    if (!canEmbed()) return u.toString(); // Microsoft Bookings: no prefill parameters
    if (email) u.searchParams.set('email', email);
    if (name) { u.searchParams.set('name', name); if (/hubspot/.test(u.hostname)) u.searchParams.set('firstname', name.split(' ')[0]); }
    if (/calendly\.com$/.test(u.hostname)) { u.searchParams.set('embed_domain', window.location.hostname); u.searchParams.set('embed_type', 'Inline'); }
    if (/cal\.com$/.test(u.hostname)) u.searchParams.set('embed', 'true');
    return u.toString();
  } catch { return BOOKING_URL; }
}

// True when a postMessage from the booking iframe says a meeting was booked.
export function isBookingDone(e) {
  let origin = '';
  try { origin = new URL(BOOKING_URL).origin; } catch { return false; }
  if (e.origin !== origin) return false;
  let d = e.data;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch { return false; } }
  if (!d || typeof d !== 'object') return false;
  return d.event === 'calendly.event_scheduled'                          // Calendly
    || ['bookingSuccessful', 'bookingSuccessfulV2'].includes(d.type)      // Cal.com
    || Boolean(d.meetingBookSucceeded);                                   // HubSpot Meetings
}
