'use client';
// Moving background for the first screen (behind the headline). Decorative only (aria-hidden).
// Desktop (≥1024px) gets the wide 16:9 clip, phones/tablets the tall 4:5 clip.
// Before JS runs, and for people who turn motion off (prefers-reduced-motion), the still poster
// shows instead (set as a CSS background in intro-video.css). Files: public/video/hero-*.mp4 / .jpg
import { useEffect, useState } from 'react';

export default function HeroVideo() {
  const [mode, setMode] = useState(null); // null = poster only
  useEffect(() => {
    const wide = window.matchMedia('(min-width:1024px)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pick = () => setMode(still.matches ? null : wide.matches ? 'desktop' : 'phone');
    pick();
    wide.addEventListener('change', pick);
    still.addEventListener('change', pick);
    return () => { wide.removeEventListener('change', pick); still.removeEventListener('change', pick); };
  }, []);
  return (
    <div className="iv-bg" aria-hidden="true">
      {mode && (
        <video key={mode} src={`/video/hero-${mode}.mp4`} poster={`/video/hero-${mode}.jpg`}
          autoPlay muted loop playsInline preload="auto" tabIndex={-1} />
      )}
    </div>
  );
}
