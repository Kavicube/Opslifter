'use client';
// Live, clickable OpsLifter demo for the hero: 4 steps (Self-help → AI ticket → Run SOP → Approve).
// All data is mock data from demoData.js; nothing is sent anywhere. State is shared so each step
// carries on from the one before, but any tab can be opened directly.
import { useCallback, useEffect, useRef, useState } from 'react';
import { track } from '../Analytics';
import { Icon } from '../Icons';
import StepSelfHelp from './StepSelfHelp';
import StepTicket from './StepTicket';
import StepSop from './StepSop';
import StepApprove from './StepApprove';
import { PRIORITIES, GROUPS, INCIDENT } from './demoData';

const TABS = [
  { label: 'Self-help', role: 'Employee', where: 'Employee Center · OpsLifter chat' },
  { label: 'AI ticket', role: 'Employee', where: 'Employee Center · New incident' },
  { label: 'Run SOP', role: 'Fulfiller', where: `Agent workspace · ${INCIDENT}` },
  { label: 'Approve', role: 'Fulfiller', where: `Agent workspace · ${INCIDENT}` },
];

const initial = () => ({
  chat: [], resolved: null,               // step 1: extra chat turns, 'yes' | 'no'
  priority: PRIORITIES[2], group: GROUPS[0], submitted: false, triaged: false, // step 2
  checks: [], ran: false,                 // step 3: [{status, at}]
  decision: null, notify: 'Email', audit: [], // step 4: 'approved' | 'rejected'
});

// Timers that are cleared automatically on reset/unmount.
export function useTimers() {
  const ids = useRef([]);
  const later = useCallback((fn, ms) => { const id = setTimeout(fn, ms); ids.current.push(id); return id; }, []);
  const clear = useCallback(() => { ids.current.forEach(clearTimeout); ids.current = []; }, []);
  useEffect(() => clear, [clear]);
  return { later, clear };
}

export default function InteractiveDemo() {
  const [tab, setTab] = useState(0);
  const [s, setS] = useState(initial);
  const [run, setRun] = useState(0); // bumps on restart so step timers reset
  const tabRefs = useRef([]);
  const update = useCallback((patch) => setS((p) => ({ ...p, ...(typeof patch === 'function' ? patch(p) : patch) })), []);
  const root = useRef(null);
  const go = useCallback((i) => {
    setTab(i); track('demo_step', { step: i + 1, label: TABS[i].label });
    const top = root.current?.getBoundingClientRect().top;
    if (top !== undefined && (top < 60 || top > window.innerHeight * 0.6)) root.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);
  const restart = () => { setS(initial()); setRun((r) => r + 1); setTab(0); track('demo_restart'); };

  const onKey = (e) => {
    const k = { ArrowRight: 1, ArrowLeft: -1, Home: 'first', End: 'last' }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    const n = k === 'first' ? 0 : k === 'last' ? TABS.length - 1 : (tab + k + TABS.length) % TABS.length;
    go(n); tabRefs.current[n]?.focus();
  };

  const props = { s, update, go, restart };
  const t = TABS[tab];
  return (
    <div className="ix" ref={root}>
      <div className="seg" role="tablist" aria-label="Try each step of OpsLifter" onKeyDown={onKey}>
        {TABS.map((x, i) => (
          <button key={x.label} ref={(el) => { tabRefs.current[i] = el; }} type="button" role="tab" id={`ix-tab-${i}`}
            aria-selected={tab === i} aria-controls="ix-panel" tabIndex={tab === i ? 0 : -1}
            className={tab === i ? 'on' : ''} onClick={() => go(i)}>
            <span className="n">{`${i + 1} ·`}</span>{x.label}
          </button>
        ))}
      </div>

      <div className="ix-frame">
        <div className="ix-bar">
          <span className="ix-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="ix-where"><b>OpsLifter</b> · {t.where}</span>
          <span className={`ix-role ${t.role === 'Employee' ? 'emp' : 'ful'}`}>{t.role}</span>
          <button type="button" className="ix-reset" onClick={restart} aria-label="Restart demo" title="Restart demo"><Icon name="undo" size={15} /></button>
        </div>
        <div className="ix-panel" role="tabpanel" id="ix-panel" aria-labelledby={`ix-tab-${tab}`} key={`${tab}-${run}`}>
          {tab === 0 && <StepSelfHelp {...props} />}
          {tab === 1 && <StepTicket {...props} />}
          {tab === 2 && <StepSop {...props} />}
          {tab === 3 && <StepApprove {...props} />}
        </div>
      </div>
      <p className="ix-note">Sample data. Nothing you click here changes a real system.</p>
    </div>
  );
}
