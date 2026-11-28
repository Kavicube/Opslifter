'use client';
// Dark / light switch in the header. Dark is the default. The choice is saved in the browser
// (localStorage "theme") and applied before the page paints by the small script in app/layout.jsx.
import { useEffect, useState } from 'react';

const Sun = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
);
const Moon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
);

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark');
  useEffect(() => { setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'); }, []);

  const pick = (t) => {
    setTheme(t);
    if (t === 'light') document.documentElement.dataset.theme = 'light';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem('theme', t); } catch (e) { /* private mode: ignore */ }
  };

  return (
    <div className="theme-toggle" role="group" aria-label="Colour theme">
      <button type="button" aria-label="Light theme" aria-pressed={theme === 'light'} onClick={() => pick('light')}><Sun /></button>
      <button type="button" aria-label="Dark theme" aria-pressed={theme === 'dark'} onClick={() => pick('dark')}><Moon /></button>
    </div>
  );
}
