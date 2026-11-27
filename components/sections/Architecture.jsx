'use client';
// Architecture: an animated, responsive diagram. Pick a story (Employee / Fulfiller / Platform Owner)
// and watch one request travel through OpsLifter, step by step, with the approval point in green.
//   · ≥ 1024px: 4 columns with curved wires · 621–1023px: 2 columns (wires re-routed) · ≤ 620px: one
//     column with a vertical rail on the left that the token runs down.
//   · Wires and the token are re-measured on resize / orientation / font load / full screen (debounced),
//     without restarting the story.
//   · Only transform + opacity are animated (Web Animations API, composited). Everything pauses while the
//     section is off-screen or the browser tab is hidden. prefers-reduced-motion: no autoplay, no token,
//     stepping still works.
// Content (boxes, links, stories) lives in ./architecture-data.js. Styles: ./architecture.css (all under #architecture).
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';
import { COLUMNS, MODELS, GUARDRAILS, CLOUDS, LINKS, STAGE_OF, STAGES, OUTCOMES, STORIES } from './architecture-data';
import './architecture.css';

const STEP_MS = 2800;      // time on each step while playing
const TRAVEL_MS = 700;     // token travel between two boxes
const NEXT_STORY_MS = 1800; // pause before the next story starts
const SVGNS = 'http://www.w3.org/2000/svg';

// Layout mode from the viewport width (must match the media queries in architecture.css).
const modeFor = (w) => (w <= 620 ? 'rail' : w <= 1023 ? 'two' : 'four');

// Path between two boxes (rects relative to the stage). Side-by-side → S-curve between facing edges;
// same column → a loop out of the right edges so the wire never crosses the boxes in between.
function routePath(a, b, mode, railX) {
  if (mode === 'rail') return `M${railX},${a.cy} L${railX},${b.cy}`;
  if (b.l >= a.r - 4) { const mx = (a.r + b.l) / 2; return `M${a.r},${a.cy} C${mx},${a.cy} ${mx},${b.cy} ${b.l},${b.cy}`; }
  if (b.r <= a.l + 4) { const mx = (a.l + b.r) / 2; return `M${a.l},${a.cy} C${mx},${a.cy} ${mx},${b.cy} ${b.r},${b.cy}`; }
  const x = Math.max(a.r, b.r) + 16;
  return `M${a.r},${a.cy} C${x},${a.cy} ${x},${b.cy} ${b.r},${b.cy}`;
}

// Sample a drawn SVG path into transform keyframes (read once at draw time, never inside an animation loop).
function framesAlong(path, n = 28, trimEnd = 0) {
  const L = Math.max(0, path.getTotalLength() - trimEnd);
  const out = [];
  for (let i = 0; i <= n; i++) { const p = path.getPointAtLength((L * i) / n); out.push({ transform: `translate3d(${p.x}px,${p.y}px,0)` }); }
  return out;
}

const PauseIc = () => <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>;
const PlayIc = () => <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>;
const Chevron = ({ dir }) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={dir === 'l' ? 'M15 18l-6-6 6-6' : 'M9 6l6 6-6 6'} /></svg>;
const ReplayIc = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>;
const FullIc = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>;

export default function Architecture() {
  const [storyIdx, setStoryIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [layoutTick, setLayoutTick] = useState(0); // bumps when the layout must be re-measured
  const [mode, setMode] = useState('four');

  const story = STORIES[storyIdx];
  const steps = story.steps;
  const cur = steps[step];
  const active = inView && pageVisible;

  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const stageRef = useRef(null);
  const baseRef = useRef(null);
  const wiresRef = useRef(null);
  const tokenRef = useRef(null);
  const particlesRef = useRef(null);
  const barRef = useRef(null);
  const tabsRef = useRef([]);
  const anims = useRef({ particles: [], token: null, bar: null });
  const lastDrawn = useRef({ story: -1, step: -1 }); // what the token showed last, to know when to animate

  /* ---------- derived state (rendered by React) ---------- */
  const visited = useMemo(() => {
    const seen = {}; const chips = new Set(); const guards = new Set(); let model = 'gemini';
    steps.slice(0, step + 1).forEach((s, k) => {
      (seen[s.n] ||= []).push(k + 1);
      (s.c || []).forEach((c) => chips.add(c));
      (s.g || []).forEach((g) => guards.add(g));
      if (s.m) model = s.m;
    });
    return { seen, chips, guards, model };
  }, [steps, step]);
  const curStage = STAGE_OF[cur.n];
  const outcomesOn = OUTCOMES.map((_, j) => step >= Math.floor((steps.length * (j + 1)) / 3) - 1);
  const colOf = useMemo(() => {
    const m = {};
    COLUMNS.forEach((c) => (c.stack || [c]).forEach((g) => g.nodes.forEach((n) => { m[n.n] = g.id; })));
    return m;
  }, []);
  const activeGroup = colOf[cur.n];

  /* ---------- environment: reduced motion, layout mode, visibility ---------- */
  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyRm = () => { setReduce(rm.matches); if (rm.matches) setPlaying(false); };
    applyRm();
    rm.addEventListener?.('change', applyRm);

    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => { setMode(modeFor(window.innerWidth)); setLayoutTick((x) => x + 1); }, 150);
    };
    setMode(modeFor(window.innerWidth));
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    document.addEventListener('fullscreenchange', onResize);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    document.fonts?.ready.then(() => setLayoutTick((x) => x + 1));

    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);

    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      if (e.isIntersecting) setLayoutTick((x) => x + 1); // section may have been skipped by content-visibility
    }, { threshold: 0, rootMargin: '-10% 0px -10% 0px' });
    if (sectionRef.current) io.observe(sectionRef.current);

    return () => {
      rm.removeEventListener?.('change', applyRm);
      clearTimeout(t);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      document.removeEventListener('fullscreenchange', onResize);
      document.removeEventListener('visibilitychange', onVis);
      ro?.disconnect(); io.disconnect();
    };
  }, []);

  /* ---------- measuring ---------- */
  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return null;
    const sb = stage.getBoundingClientRect();
    if (!sb.width) return null;
    const rects = {};
    stage.querySelectorAll('[data-n]').forEach((el) => {
      const r = el.getBoundingClientRect();
      rects[el.dataset.n] = { l: r.left - sb.left, r: r.right - sb.left, t: r.top - sb.top, b: r.bottom - sb.top, cx: r.left - sb.left + r.width / 2, cy: r.top - sb.top + r.height / 2 };
    });
    return { rects, w: sb.width, h: sb.height, railX: 11 };
  }, []);

  /* ---------- base wires + flowing particles (redrawn on layout changes only) ---------- */
  useLayoutEffect(() => {
    const base = baseRef.current, holder = particlesRef.current;
    if (!base || !holder) return;
    anims.current.particles.forEach((a) => a.cancel());
    anims.current.particles = [];
    base.replaceChildren(); holder.replaceChildren();
    const m = measure();
    if (!m) return;
    base.setAttribute('viewBox', `0 0 ${m.w} ${m.h}`);

    const addParticle = (path, k, ok, dur) => {
      if (reduce) return;
      const dot = document.createElement('i');
      dot.className = `arc-dot${ok ? ' ok' : ''}`;
      holder.appendChild(dot);
      const frames = framesAlong(path, 20).map((f, i, all) => ({ ...f, opacity: i === 0 || i === all.length - 1 ? 0 : 1 }));
      const a = dot.animate(frames, { duration: dur, iterations: Infinity, delay: -((k * 397) % dur), easing: 'linear' });
      a.pause();
      anims.current.particles.push(a);
    };

    if (mode === 'rail') {
      const ys = Object.values(m.rects).map((r) => r.cy);
      const top = Math.min(...ys), bottom = Math.max(...ys);
      const p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', `M${m.railX},${top} L${m.railX},${bottom}`);
      p.setAttribute('class', 'arc-bwire rail');
      base.appendChild(p);
      Object.entries(m.rects).forEach(([n, r]) => {
        const c = document.createElementNS(SVGNS, 'circle');
        c.setAttribute('cx', m.railX); c.setAttribute('cy', r.cy); c.setAttribute('r', 4);
        c.setAttribute('class', 'arc-bdot'); c.dataset.d = n; base.appendChild(c);
      });
      [0, 1, 2].forEach((k) => addParticle(p, k * 3, false, 6000));
    } else {
      LINKS.forEach(([f, t, ok], k) => {
        const A = m.rects[f], B = m.rects[t];
        if (!A || !B) return;
        const p = document.createElementNS(SVGNS, 'path');
        p.setAttribute('d', routePath(A, B, mode, m.railX));
        p.setAttribute('class', `arc-bwire${ok ? ' ok' : ''}`);
        p.dataset.f = f; p.dataset.t = t;
        base.appendChild(p);
        addParticle(p, k, ok, 2600);
      });
    }
    lastDrawn.current = { story: -1, step: -1 }; // force the token / trail to re-place without animating
  }, [layoutTick, mode, reduce, measure]);

  /* ---------- trail of visited wires + token (on every step change or layout change) ---------- */
  useLayoutEffect(() => {
    const wires = wiresRef.current, token = tokenRef.current, base = baseRef.current;
    if (!wires || !token || !base) return;
    const m = measure();
    if (!m) return;
    wires.setAttribute('viewBox', `0 0 ${m.w} ${m.h}`);
    wires.replaceChildren();

    // light the base wires / rail dots that touch the current box
    base.querySelectorAll('.arc-bwire').forEach((w) => w.classList.toggle('lit', showAll || w.dataset.f === cur.n || w.dataset.t === cur.n));
    base.querySelectorAll('.arc-bdot').forEach((d) => d.classList.toggle('lit', d.dataset.d === cur.n));

    // trail: one wire per transition up to the current step; older ones faded
    let lastPath = null;
    for (let j = 1; j <= step; j++) {
      const A = m.rects[steps[j - 1].n], B = m.rects[steps[j].n];
      if (!A || !B) continue;
      const p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', routePath(A, B, mode, m.railX));
      p.setAttribute('class', `arc-wire${steps[j].green ? ' green' : ''}${j < step ? ' old' : ''}`);
      wires.appendChild(p);
      if (j === step) lastPath = p;
    }

    // token: docks on the edge of the current box where its wire arrives (so it never covers the text);
    // on phones it sits on the rail next to the box.
    const R = m.rects[cur.n];
    let to = mode === 'rail' ? { x: m.railX, y: R.cy } : { x: R.l, y: R.cy };
    const DOCK = 16; // px before the box edge, so the token sits in the gap beside the box
    if (lastPath && mode !== 'rail') { const L = lastPath.getTotalLength(); const e = lastPath.getPointAtLength(Math.max(0, L - DOCK)); to = { x: e.x, y: e.y }; }
    else if (mode !== 'rail') to = { x: R.l - DOCK, y: R.cy };
    const prevShown = lastDrawn.current;
    const advancedByOne = prevShown.story === storyIdx && prevShown.step === step - 1;
    anims.current.token?.cancel();
    token.style.transform = `translate3d(${to.x}px,${to.y}px,0)`;
    if (lastPath && advancedByOne && !reduce) {
      lastPath.classList.add('enter');
      anims.current.token = token.animate(framesAlong(lastPath, 32, DOCK), { duration: TRAVEL_MS, easing: 'cubic-bezier(.45,0,.2,1)' });
    }
    lastDrawn.current = { story: storyIdx, step };
  }, [storyIdx, step, layoutTick, mode, showAll, reduce, measure, steps, cur]);

  /* ---------- run / pause the particles ---------- */
  useEffect(() => {
    anims.current.particles.forEach((a) => (active && !reduce ? a.play() : a.pause()));
  }, [active, reduce, layoutTick, mode]);

  /* ---------- autoplay timer + progress bar (scaleX, composited) ---------- */
  useEffect(() => {
    const bar = barRef.current;
    anims.current.bar?.cancel();
    if (!playing || !active || reduce || showAll) { if (bar) bar.style.transform = 'scaleX(0)'; return undefined; }
    const last = step >= steps.length - 1;
    if (bar) anims.current.bar = bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: STEP_MS, fill: 'forwards' });
    const id = setTimeout(() => {
      if (!last) setStep((s) => s + 1);
      else { setStoryIdx((i) => (i + 1) % STORIES.length); setStep(0); }
    }, last ? STEP_MS + NEXT_STORY_MS : STEP_MS);
    return () => { clearTimeout(id); anims.current.bar?.cancel(); };
  }, [playing, active, reduce, showAll, step, storyIdx, steps.length]);

  /* ---------- actions ---------- */
  const goTo = (k) => { setShowAll(false); setPlaying(false); setStep(Math.max(0, Math.min(steps.length - 1, k))); };
  const pickStory = (i, focus) => {
    setShowAll(false); setStoryIdx(i); setStep(0); setPlaying(!reduce);
    if (focus) tabsRef.current[i]?.focus();
  };
  const onTabKey = (e, i) => {
    const n = STORIES.length;
    const k = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault(); pickStory(k, true);
  };
  const togglePlay = () => { if (reduce) return; setShowAll(false); setPlaying((p) => !p); };
  const replay = () => { setShowAll(false); setStep(0); setPlaying(!reduce); lastDrawn.current = { story: -1, step: -1 }; };
  const pickStage = (st) => { const k = steps.findIndex((x) => STAGE_OF[x.n] === st); goTo(k < 0 ? 0 : k); };
  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else cardRef.current?.requestFullscreen?.();
  };

  const playLabel = playing && !reduce ? 'Pause the story' : 'Play the story';
  const dimmed = !showAll; // while a story is shown, boxes that are not part of the current step are dimmed

  const renderNode = (node, group) => {
    const seen = visited.seen[node.n];
    const isActive = !showAll && cur.n === node.n;
    const cls = ['arc-node', node.lead && 'lead', node.approve && 'approve', seen && 'seen', isActive && 'active', isActive && cur.green && 'green'].filter(Boolean).join(' ');
    if (node.models) {
      return (
        <div className={cls} data-n={node.n} key={node.n}>
          {seen && <span className="arc-badge" aria-hidden="true">{seen.join(',')}</span>}
          <ul className="arc-models">
            {MODELS.map((mo) => (
              <li key={mo.m} className={visited.model === mo.m ? 'sel' : ''}>
                <span className="arc-ic logo">{mo.logo ? <img src={mo.logo} alt="" width="14" height="14" loading="lazy" /> : <Icon name={mo.icon} size={14} />}</span>
                {mo.label}
                <span className="arc-tick">active</span>
              </li>
            ))}
          </ul>
        </div>
      );
    }
    return (
      <div className={cls} data-n={node.n} key={node.n}>
        {seen && <span className="arc-badge" aria-hidden="true">{seen.join(',')}</span>}
        <h3><span className="arc-ic"><Icon name={node.icon} size={14} /></span>{node.h}</h3>
        {node.t && <p>{node.t}</p>}
        {node.chips && (
          <div className="arc-chips">
            {node.chips.map(([k, l]) => <span key={k} className={`arc-chip${visited.chips.has(k) && !showAll ? ' hot' : ''}`}>{l}</span>)}
          </div>
        )}
      </div>
    );
  };
  const renderGroup = (g) => (
    <div key={g.id} className={`arc-col${g.engine ? ' engine' : ''}${dimmed && activeGroup !== g.id ? ' dim' : ''}`}>
      <p className="arc-colh">{g.title}</p>
      {g.nodes.map((n) => renderNode(n, g))}
      {g.foot && <p className="arc-foot">{g.foot}</p>}
    </div>
  );

  return (
    <section className="section" id="architecture" ref={sectionRef}>
      <div className="wrap">
        <SectionHead eyebrow="Architecture" title="Plugs into" accent="your ServiceNow."
          intro="A Master Agent routes each request to a specialist agent. Personal data is masked, and every change waits for a person's approval." />

        <div className="arc-card" ref={cardRef}>
          {/* Controls: story tabs + transport */}
          <div className="arc-ctrl">
            <div className="arc-tabs" role="tablist" aria-label="Choose a story">
              {STORIES.map((s, i) => (
                <button key={s.id} type="button" role="tab" id={`arc-tab-${s.id}`} aria-controls="arc-panel"
                  aria-selected={i === storyIdx} tabIndex={i === storyIdx ? 0 : -1} aria-label={`${i + 1} ${s.label}`}
                  ref={(el) => { tabsRef.current[i] = el; }} className="arc-tab"
                  onClick={() => pickStory(i)} onKeyDown={(e) => onTabKey(e, i)}>
                  <span className="n" aria-hidden="true">{i + 1}</span>{' '}
                  <span className="l-long" aria-hidden="true">{s.label}</span>
                  <span className="l-short" aria-hidden="true">{s.short}</span>
                </button>
              ))}
            </div>
            <div className="arc-transport">
              <button type="button" className="arc-btn" onClick={() => goTo(step - 1)} disabled={step === 0} aria-label="Previous step"><Chevron dir="l" /></button>
              <button type="button" className="arc-btn primary" onClick={togglePlay} disabled={reduce} aria-label={playLabel} aria-pressed={playing && !reduce}>{playing && !reduce ? <PauseIc /> : <PlayIc />}</button>
              <button type="button" className="arc-btn" onClick={() => goTo(step + 1)} disabled={step === steps.length - 1} aria-label="Next step"><Chevron dir="r" /></button>
              <button type="button" className="arc-btn" onClick={replay} aria-label="Replay this story from the start"><ReplayIc /></button>
              <button type="button" className="arc-btn" onClick={toggleFull} aria-label="Show the diagram full screen"><FullIc /></button>
            </div>
          </div>

          {/* Caption: step number, text, progress, speech bubble */}
          <div className={`arc-cap${cur.green && !showAll ? ' green' : ''}`}>
            <span className="arc-num" aria-hidden="true">{showAll ? '·' : step + 1}</span>
            <div className="arc-txt" aria-live="polite" aria-atomic="true">
              <b>{showAll ? 'The whole platform at a glance' : <><span className="sr-only">Step {step + 1} of {steps.length}: </span>{cur.t}</>}</b>
              <small>{showAll ? 'Every link that a request can travel' : cur.s}</small>
            </div>
            {cur.say && !showAll && <p key={`${storyIdx}-${step}`} className="arc-say">{cur.say}</p>}
            <span className="arc-prog" aria-hidden="true"><i ref={barRef} /></span>
          </div>

          {/* Diagram */}
          <div className={`arc-stage${dimmed ? ' playing' : ''}`} ref={stageRef} id="arc-panel" role="tabpanel" aria-labelledby={`arc-tab-${story.id}`}>
            <svg className="arc-base" ref={baseRef} aria-hidden="true" preserveAspectRatio="none" />
            <svg className="arc-wires" ref={wiresRef} aria-hidden="true" preserveAspectRatio="none" />
            <div className="arc-particles" ref={particlesRef} aria-hidden="true" />
            <div className={`arc-token${cur.green ? ' green' : ''}${showAll ? ' off' : ''}`} ref={tokenRef} aria-hidden="true">
              <Icon name={cur.green ? 'check' : 'chat'} size={16} stroke={2.4} />
            </div>
            <div className="arc-grid">
              {COLUMNS.map((c) => (c.stack
                ? <div className="arc-stack" key={c.id}>{c.stack.map(renderGroup)}</div>
                : renderGroup(c)))}
            </div>
          </div>

          <ul className="arc-guard" aria-label="Guardrails built in">
            {GUARDRAILS.map(([k, ic, l]) => <li key={k} className={visited.guards.has(k) && !showAll ? 'hot' : ''}><Icon name={ic} size={15} />{l}</li>)}
          </ul>
          <div className="arc-env">
            <strong>Runs in your environment</strong>
            {CLOUDS.map(([c, logo]) => <span key={c} className="arc-cloud">{logo ? <span className="arc-logo"><img src={logo} alt="" height="14" loading="lazy" /></span> : <Icon name="server" size={14} />}{c}</span>)}
            <small>Your infrastructure, your data. Model-agnostic: switch models by configuration, not code.</small>
          </div>

          <div className="arc-stages">
            {STAGES.map(([k, h, t], i) => (
              <button key={k} type="button" className={`arc-stg${!showAll && curStage === k ? ' on' : ''}`} onClick={() => pickStage(k)}
                aria-label={`${i + 1} ${h} ${t}`}>
                <span className="k" aria-hidden="true">{i + 1}</span><span><b>{h}</b><small>{t}</small></span>
              </button>
            ))}
            <button type="button" className={`arc-stg all${showAll ? ' on' : ''}`} aria-pressed={showAll} aria-label="Show all"
              onClick={() => { setPlaying(false); setShowAll((v) => !v); }}>Show all</button>
          </div>
          <ul className="arc-outs" aria-label="Outcomes">
            {OUTCOMES.map((o, j) => <li key={o} className={outcomesOn[j] || showAll ? 'on' : ''}>{o}</li>)}
          </ul>
        </div>

        <ol className="arc-steps" aria-label={`Steps in “${story.label}”`}>
          {steps.map((s, k) => (
            <li key={`${story.id}-${k}`} className={!showAll && k === step ? 'cur' : !showAll && k < step ? 'past' : ''}>
              <button type="button" onClick={() => goTo(k)} aria-current={!showAll && k === step ? 'step' : undefined}
                aria-label={`${k + 1} ${s.t}`}>
                <span className="k" aria-hidden="true">{k + 1}</span><span aria-hidden="true">{s.t}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="arc-note">Sample story, no real data.</p>
      </div>
    </section>
  );
}
