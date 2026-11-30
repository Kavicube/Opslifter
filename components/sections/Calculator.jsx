'use client';
// Savings calculator: 3 sliders (tickets, minutes, cost per hour) → saving per year, hours, payback, people freed.
// Maths is shown on the page ("How we count"). Rates live in data/calculator.json. No form, no gate.
import { useState } from 'react';
import d from '@/data/calculator.json';

const fmt = (f, v) => (f === 'usd' ? `$${v}` : f === 'min' ? `${v} min` : v.toLocaleString('en-US'));
const money = (v) => (v >= 1e6 ? `$${(v / 1e6).toFixed(1)}M` : `$${Math.round(v / 1000)}K`);

export default function Calculator() {
  const [val, setVal] = useState(() => Object.fromEntries(d.inputs.map((i) => [i.key, i.value])));
  const { tickets, minutes, rate } = val;

  const aiHours = (tickets * d.aiSolved * minutes) / 60;
  const fastHours = (tickets * (1 - d.aiSolved) * d.faster * minutes) / 60;
  const hours = aiHours + fastHours;
  const perMonth = hours * rate;
  const perYear = perMonth * 12;
  const payback = perMonth > 0 ? d.setup / perMonth : 0;
  const people = hours / d.hoursPerPerson;
  const aiPct = hours > 0 ? (aiHours / hours) * 100 : 0;
  const pct = (n) => Math.round(n * 100);

  return (
    <section className="section calc-sec" id="savings">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2>{d.title} <span className="accent">{d.accent}</span></h2>
          <p className="intro">{d.intro}</p>
        </div>
        <div className="calc-grid">
          <div className="calc-in">
            {d.inputs.map((i) => {
              const p = ((val[i.key] - i.min) / (i.max - i.min)) * 100;
              return (
                <label key={i.key} className="calc-row">
                  <span className="calc-lbl"><span>{i.label}</span><b>{fmt(i.fmt, val[i.key])}</b></span>
                  <input type="range" min={i.min} max={i.max} step={i.step} value={val[i.key]}
                    style={{ '--p': `${p}%` }}
                    onChange={(e) => setVal((s) => ({ ...s, [i.key]: Number(e.target.value) }))} />
                  <span className="calc-rng"><span>{fmt(i.fmt, i.min)}</span><span>{i.maxLabel || fmt(i.fmt, i.max)}</span></span>
                </label>
              );
            })}
            <p className="calc-how"><b>How we count:</b> {pct(d.aiSolved)}% of issues solved by AI self-help (no ticket raised), the rest fixed {pct(d.faster)}% faster. Hours × cost per hour × 12.</p>
          </div>
          <div className="calc-out" aria-live="polite">
            <p className="calc-k">You could save</p>
            <p className="calc-big">{money(perYear)}</p>
            <p className="calc-k">a year · ~{Math.round(hours).toLocaleString('en-US')} hours a month</p>
            <div className="calc-bar" aria-hidden="true"><span style={{ width: `${aiPct}%` }} /><span /></div>
            <ul className="calc-leg">
              <li><i className="a" />Solved by AI self-help · {Math.round(aiHours).toLocaleString('en-US')}h</li>
              <li><i className="b" />Faster fixes · {Math.round(fastHours).toLocaleString('en-US')}h</li>
            </ul>
            <div className="calc-kp">
              <div><b>{payback < 1 ? '< 1' : payback.toFixed(1)} months</b><span>to pay back the ${d.setup / 1000}K setup, before running costs</span></div>
              <div><b>{people.toFixed(1)} people</b><span>of time freed each month</span></div>
            </div>
            <div className="btns">
              <a className="btn btn-orange" href="/contact/" data-demo data-cta="calc_book">Book a demo</a>
              <a className="btn btn-line" href="/contact/?plan=pilot" data-demo data-cta="calc_pilot">Start a 4-week pilot</a>
            </div>
          </div>
        </div>
        <p className="calc-note">An estimate, not a promise. Savings and payback are before monthly running costs (AI model fees and hosting, paid to your cloud and AI provider). <a href="/contact/" data-demo data-cta="calc_runcost">Ask us for a running-cost estimate</a> for your setup. Your pilot shows your real numbers.</p>
      </div>
    </section>
  );
}
