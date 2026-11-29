'use client';
// "Before → After": the same request on two timelines, drawn to scale. The old way is a long bar
// (striped = waiting); the OpsLifter way is a sliver, with a zoom-in card showing its steps.
// Bars grow left to right when the section scrolls into view. Content: data/beforeAfter.json.
import { useEffect, useRef, useState } from 'react';
import d from '@/data/beforeAfter.json';
import { Icon } from '../Icons';

export default function BeforeAfter() {
  const ref = useRef(null);
  const [state, setState] = useState(''); // '' (no JS: everything visible) → 'anim' (hidden, ready) → 'anim in'
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setState('anim');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setState('anim in'); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { before: b, after: a } = d;
  return (
    <section className={`section ba-sec ${state}`} id="before-after" ref={ref}>
      <div className="wrap">
        <div className="ba-head">
          <div className="section-head">
            <p className="eyebrow">{d.eyebrow}</p>
            <h2>{d.title} <span className="accent">{d.accent}</span></h2>
            <p className="intro">{d.intro}</p>
          </div>
          <ul className="ba-key" aria-hidden="true">
            <li><i className="k-wait" />Waiting</li>
            <li><i className="k-work" />People working</li>
            <li><i className="k-ops" />OpsLifter</li>
          </ul>
        </div>

        <div className="ba-board">
          <div className="ba-row ba-cal" aria-hidden="true">
            <span />
            <div className="ba-days">{d.days.map(([day, t]) => <div key={day}><b>{day}</b><span>{t}</span></div>)}</div>
          </div>

          <div className="ba-row">
            <div className="ba-who"><span className="ba-av">{d.person}</span><div><b>{b.label}</b><span>{b.sub}</span></div></div>
            <div className="ba-track" role="img" aria-label={`${b.label}: ${b.total}, ${b.facts}`}>
              {b.segments.map((s, i) => (
                <div key={i} className={`ba-seg ${s.type}`} style={{ left: `${s.start}%`, width: `${s.width}%`, transitionDelay: `${0.15 + i * 0.18}s` }}>
                  {s.label && <span className="ba-lbl"><Icon name={s.icon} size={14} />{s.label}</span>}
                  <span className="ba-seg-in">{s.time || <Icon name={s.icon} size={14} />}</span>
                </div>
              ))}
              <div className="ba-end" style={{ left: `${b.endAt}%` }}><Icon name="flag" size={18} /><span>{b.end}</span></div>
            </div>
            {/* Phones only: the bar labels as a short readable list (the bar above shows the scale). */}
            <ul className="ba-sm" aria-hidden="true">
              {b.segments.filter((s) => s.label).map((s) => (
                <li key={s.label} className={s.type}><Icon name={s.icon} size={14} /><span>{s.label}</span><b>{s.time}</b></li>
              ))}
              <li className="end"><Icon name="flag" size={14} /><span>Fixed</span><b>{b.end}</b></li>
            </ul>
          </div>

          <div className="ba-row ba-after">
            <div className="ba-who"><span className="ba-av">{d.person}</span><div><b>{a.label}</b><span>{a.sub}</span></div></div>
            <div className="ba-track" role="img" aria-label={`${a.label}: ${a.total}, ${a.facts}`}>
              <div className="ba-sliver" />
              <svg className="ba-link" width="260" height="118" aria-hidden="true"><path d="M10 59 C 80 59, 160 79, 250 59" /></svg>
              <div className="ba-lens">
                <p className="ba-lens-h"><Icon name="zoom" size={16} /> Zoom in · {a.window}</p>
                <ol>
                  {a.steps.map((s) => (
                    <li key={s.label}><Icon name={s.icon} size={18} /><b>{s.label}</b><span className="ba-t">{s.time}</span></li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>

        <div className="ba-totals">
          <div className="ba-tot old"><Icon name="frown" size={40} stroke={1.6} /><div><b>{b.total}</b><span>{b.facts}</span></div></div>
          <div className="ba-tot new"><Icon name="smile" size={40} stroke={1.6} /><div><b>{a.total}</b><span>{a.facts}</span></div></div>
        </div>
      </div>
    </section>
  );
}
