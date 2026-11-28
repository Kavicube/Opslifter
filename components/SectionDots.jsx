'use client';
// Section progress dots (home page, desktop only): one dot per section on the right edge, the current
// one highlighted. Each dot is a real link (#id), so it works with the keyboard and without JavaScript;
// the sticky-header offset comes from each section's scroll-margin-top in globals.css.
import { useEffect, useState } from 'react';

export const SECTIONS = [
  ['top', 'Top'],
  ['agents', 'AI agents'],
  ['before-after', 'Before → After'],
  ['live-demo', 'Live demo'],
  ['works-with', 'Works with'],
  ['savings', 'Savings'],
  ['pricing', 'Pricing'],
  ['faq', 'FAQ'],
  ['how-it-works', 'How it works'],
  ['challenge', 'The problem'],
  ['who-we-serve', "Who it's for"],
  ['platform-owner', 'Platform Owner'],
  ['use-cases', 'Use cases'],
  ['teams-slack', 'Teams + Slack'],
  ['departments', 'Beyond IT'],
  ['benefits', 'Results'],
  ['architecture', 'Architecture'],
  ['why-opslifter', 'Why OpsLifter'],
  ['delivery', 'How we deliver'],
  ['team', 'Who builds it'],
  ['demo', 'Demos'],
];

export default function SectionDots() {
  const [active, setActive] = useState('top');

  // Accurate anchor jumps: sections below the hero use content-visibility:auto (globals.css), so sections that
  // were never on screen only have an estimated height and an in-page jump can stop short or overshoot.
  // Just before any same-page #link is followed (nav, dots, "Book a demo", "See the FAQ" …), render every
  // section for real (html.cv-all), so the browser scrolls to the true position under the sticky header.
  useEffect(() => {
    const html = document.documentElement;
    const renderAll = () => { if (!html.classList.contains('cv-all')) { html.classList.add('cv-all'); void html.offsetHeight; } };
    if (window.location.hash.length > 1) {
      renderAll();
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
    }
    const onClick = (e) => {
      const a = e.target.closest?.('a[href*="#"]');
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname && url.hash.length > 1) renderAll();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !('IntersectionObserver' in window)) return undefined;
    // "Current" = the section crossing a thin band 35% down the viewport.
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
      const hit = SECTIONS.find(([id]) => seen.get(id));
      if (hit) setActive(hit[0]);
    }, { rootMargin: '-35% 0px -64% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="section-dots" aria-label="Page sections">
      <ol>
        {SECTIONS.map(([id, label], i) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}
              aria-label={`Section ${i + 1} of ${SECTIONS.length}: ${label}`}>
              <span className="sd-dot" aria-hidden="true" />
              <span className="sd-label" aria-hidden="true">{label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
