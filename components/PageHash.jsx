'use client';
// Topic pages: when the address has a #section, render every section for real first (html.cv-all, see
// content-visibility in globals.css) so the browser lands on the true position under the sticky header.
import { useEffect } from 'react';

export default function PageHash() {
  useEffect(() => {
    const jump = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id && document.getElementById(id);
      if (!el) return;
      document.documentElement.classList.add('cv-all');
      requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
    };
    jump();
    window.addEventListener('hashchange', jump);
    return () => window.removeEventListener('hashchange', jump);
  }, []);
  return null;
}
