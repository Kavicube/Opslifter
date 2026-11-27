'use client';
// Opens the FAQ answer named in the address (e.g. /#faq-is-our-data-secure) and scrolls to it,
// on page load and whenever the #hash changes. Renders nothing.
import { useEffect } from 'react';

export default function FaqHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id.startsWith('faq-')) return;
      const el = document.getElementById(id);
      if (el?.tagName !== 'DETAILS') return;
      el.open = true;
      el.scrollIntoView({ block: 'start' });
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  return null;
}
