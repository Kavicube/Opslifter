'use client';
// Google Analytics 4 with Consent Mode v2. Nothing loads and nothing is sent until the visitor
// accepts analytics cookies in the cookie banner (components/CookieConsent.jsx).
//   · Consent defaults to "denied" for every storage type; accepting grants analytics_storage only
//     (no ads on this site, so the ad_* signals stay denied).
//   · Events: cta_click {cta} for every [data-cta] click, demo_form_submit, booking_complete,
//     video_play {video_name}. Call track(name, params) from anywhere.
// The measurement ID lives in lib/config.js (GA4_MEASUREMENT_ID).
import { useEffect } from 'react';
import { GA4_MEASUREMENT_ID } from '@/lib/config';

export const CONSENT_KEY = 'opslifter:analytics-consent'; // 'granted' | 'denied'
export const CONSENT_EVENT = 'opslifter:consent';

export function getConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}
export function setConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value); } catch { /* private mode: choice lasts for this page only */ }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

let loaded = false;
function loadGa() {
  if (loaded || !GA4_MEASUREMENT_ID) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
  window.gtag('consent', 'update', { analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(s);
}
function revoke() {
  if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: 'denied' });
}

// Sends an event only after consent (silently does nothing otherwise).
export function track(event, params = {}) {
  if (typeof window === 'undefined' || !loaded || getConsent() !== 'granted') return;
  window.gtag('event', event, params);
}

export default function Analytics() {
  useEffect(() => {
    if (!GA4_MEASUREMENT_ID) return;
    if (getConsent() === 'granted') loadGa();
    const onConsent = (e) => (e.detail === 'granted' ? loadGa() : revoke());
    const onClick = (e) => {
      const t = e.target.closest?.('[data-cta]');
      if (t) track('cta_click', { cta: t.dataset.cta });
    };
    window.addEventListener(CONSENT_EVENT, onConsent);
    document.addEventListener('click', onClick, true);
    return () => { window.removeEventListener(CONSENT_EVENT, onConsent); document.removeEventListener('click', onClick, true); };
  }, []);
  return null;
}
