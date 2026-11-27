// Site switches, in one place. Change a value here and rebuild (npm run build).

// Booking calendar. Paste the public booking link from Calendly, Cal.com or HubSpot Meetings, e.g.
//   'https://calendly.com/cubesimple/opslifter-demo'  ·  'https://cal.com/cubesimple/opslifter'
//   'https://meetings.hubspot.com/cubesimple/opslifter'
// Empty = no calendar: "Book a demo" opens the request form and the team replies by email.
// TODO(config): set the real booking link.
export const BOOKING_URL = 'https://bookings.cloud.microsoft/book/OpsLifterDemo@cubesimple.com/';

// Google Analytics 4 measurement ID, e.g. 'G-ABC123DEF4'. Empty = no analytics and no cookie banner.
// GA4 only loads after the visitor accepts analytics cookies (Consent Mode v2, denied by default).
// TODO(config): set the real GA4 measurement ID.
export const GA4_MEASUREMENT_ID = '';

// Placeholders for content we don't have yet (client logos, customer quote, pilot metrics,
// partner badge). They show ONLY in local development (npm run dev), clearly marked, so the
// layout can be reviewed. A production build (npm run build) never ships them: each block stays
// hidden until real content is added in data/proof.json. Set to false to hide them in dev too.
export const SHOW_PLACEHOLDERS_IN_DEV = true;
export const SHOW_PLACEHOLDERS = SHOW_PLACEHOLDERS_IN_DEV && process.env.NODE_ENV !== 'production';
