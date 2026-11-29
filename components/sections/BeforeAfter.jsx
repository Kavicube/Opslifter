'use client';
// "Before → After": the same VPN request on two timelines, both drawn to scale on one 3-day calendar
// (Mon 9:00 → Thu 9:00). Before: numbered bars (striped = waiting, blue = people working) with a
// numbered list underneath. After: a 3-minute sliver at the very start, with a zoom-in card attached
// to it that shows the 4 steps. Bars grow when the section scrolls into view.
// Content: data/beforeAfter.json · Styles: ./before-after.css
import { useEffect, useRef, useState } from 'react';
import d from '@/data/beforeAfter.json';
import { Icon } from '../Icons';
import './before-after.css';

function Scale() {
  return (
    <div className="bt-scale" aria-hidden="true">
      {d.days.map((day, i) => <span key={day} style={{ left: `${(100 * i) / (d.days.length - 1)}%` }}>{day}</span>)}
    </div>
  );
}

export default function BeforeAfter() {
  const ref = useRef(null);
  const [state, setState] = useState(''); // '' (no JS: everything visible) → 'anim' (hidden, ready) → 'anim in'
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setState('anim');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setState('anim in'); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { before: b, after: a } = d;
  let n = 0;
  const numbered = b.segments.map((s) => ({ ...s, n: ++n }));

  return (
    <section className={`section ba-sec bt ${state}`} id="before-after" ref={ref}>
      <div className="wrap">
        <div className="bt-head">
          <div className="section-head">
            <p className="eyebrow">{d.eyebrow}</p>
            <h2>{d.title} <span className="accent">{d.accent}</span></h2>
            <p className="intro">{d.intro}</p>
          </div>
          <ul className="bt-key" aria-hidden="true">
            <li><i className="bt-k wait" />Waiting</li>
            <li><i className="bt-k work" />People working</li>
            <li><i className="bt-k ops" />OpsLifter</li>
          </ul>
        </div>

        <div className="bt-board">
          {/* BEFORE */}
          <div className="bt-lane old">
            <div className="bt-who">
              <span className="bt-av"><Icon name="users" size={20} /></span>
              <div><b>{b.label}</b><span>{b.sub}</span></div>
              <b className="bt-sum">{b.total}</b>
            </div>
            <div className="bt-main">
              <Scale />
              <div className="bt-track" role="img" aria-label={`${b.label}: ${b.total}. ${b.segments.map((s) => `${s.label} ${s.time}`).join(', ')}. ${b.end}.`}>
                {numbered.map((s, i) => (
                  <div key={s.n} className={`bt-seg ${s.type}`} style={{ left: `${s.start}%`, width: `${s.width}%`, transitionDelay: `${0.1 + i * 0.2}s` }}>
                    {s.inline
                      ? <span className="bt-in"><Icon name={s.icon} size={15} /><span className="l">{s.label} · </span><b>{s.time}</b></span>
                      : <span className="bt-num">{s.n}</span>}
                  </div>
                ))}
                <div className="bt-end" style={{ left: `${b.endAt}%` }}><Icon name="flag" size={16} /><span>{b.end}</span></div>
              </div>
              <ol className="bt-steps">
                {numbered.map((s) => (
                  <li key={s.n} className={s.type}><span className="bt-num">{s.n}</span><span className="t">{s.label}</span><b>{s.time}</b></li>
                ))}
                <li className="end"><Icon name="flag" size={15} /><span className="t">{b.end}</span></li>
              </ol>
            </div>
          </div>

          {/* AFTER */}
          <div className="bt-lane new">
            <div className="bt-who">
              <span className="bt-av"><Icon name="sparkles" size={20} /></span>
              <div><b>{a.label}</b><span>{a.sub}</span></div>
              <b className="bt-sum">{a.total}</b>
            </div>
            <div className="bt-main">
              <Scale />
              <div className="bt-track" role="img" aria-label={`${a.label}: ${a.total}, ${a.window}.`}>
                <div className="bt-sliver" />
                <span className="bt-sliver-lbl">{a.total}, too small to see at this scale</span>
              </div>
              <div className="bt-zoom">
                <p className="bt-zoom-h"><Icon name="zoom" size={15} /> Zoomed in · {a.window}</p>
                <ol>
                  {a.steps.map((s) => (
                    <li key={s.label}><Icon name={s.icon} size={18} /><span className="t">{s.label}</span><b>{s.time}</b></li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>

        <div className="bt-totals">
          <div className="bt-tot old"><Icon name="hourglass" size={34} stroke={1.8} /><div><b>{b.total}</b><span>{b.facts}</span></div></div>
          <div className="bt-tot new"><Icon name="bolt" size={34} stroke={1.8} /><div><b>{a.total}</b><span>{a.facts}</span></div></div>
        </div>
      </div>
    </section>
  );
}
