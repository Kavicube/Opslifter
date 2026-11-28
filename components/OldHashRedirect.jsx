'use client';
// Home page only. Sections that moved to their own pages keep their old links working:
// opslifter.com/#architecture -> /how-it-works/#architecture (map in data/explore.json "moved"). Renders nothing.
import { useEffect } from 'react';
import d from '@/data/explore.json';

export default function OldHashRedirect() {
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const to = id && !id.startsWith('_') ? d.moved[id] : null;
      if (!to) return;
      if (to.startsWith('/#')) { document.getElementById(to.slice(2))?.scrollIntoView({ block: 'start' }); return; }
      window.location.replace(to);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);
  return null;
}
