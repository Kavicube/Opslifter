'use client';
// Step 3 · Run SOP: the AI-matched SOP and its checks. "Run Automated Checks" runs each check
// Pending → Running → Passed with log output, then stops at the approval gate.
import { useState } from 'react';
import { Icon } from '../Icons';
import { useTimers } from './InteractiveDemo';
import { INCIDENT, TICKET_FIELDS, SOP, CHECKS, GATE, clock } from './demoData';

const LABEL = { pending: 'Pending', running: 'Running', passed: 'Passed' };

export default function StepSop({ s, update, go }) {
  const { later } = useTimers();
  const [log, setLog] = useState(() => (s.ran ? CHECKS.flatMap((c, i) => c.log.map((l) => `[${s.checks[i]?.at || ''}] ${l}`)) : []));
  const status = (i) => s.checks[i]?.status || 'pending';
  const running = s.checks.some((c) => c?.status === 'running');
  const done = s.ran && !running;

  const start = () => {
    if (running) return;
    setLog([]); update({ checks: [], ran: true });
    CHECKS.forEach((c, i) => {
      const t0 = i * 1500;
      later(() => update((p) => { const a = [...p.checks]; a[i] = { status: 'running', at: clock() }; return { checks: a }; }), t0 + 100);
      c.log.forEach((line, k) => later(() => setLog((L) => [...L, `[${clock()}] ${line}`]), t0 + 400 + k * 350));
      later(() => update((p) => { const a = [...p.checks]; a[i] = { status: 'passed', at: clock() }; return { checks: a }; }), t0 + 1400);
    });
    later(() => setLog((L) => [...L, `[${clock()}] Paused at approval gate: ${GATE}`]), CHECKS.length * 1500 + 100);
  };

  return (
    <div className="ix-split sop">
      <section className="ix-card">
        <div className="ix-card-h">
          <div><p className="ix-k">{INCIDENT} · {TICKET_FIELDS.short}</p><h4><span className="sop-id">{SOP.id}</span> {SOP.title}</h4></div>
          <span className="pill green">{SOP.match}% match</span>
        </div>
        <p className="ix-why"><Icon name="chat" size={13} /> <b>Why this SOP:</b> {SOP.why}</p>

        <ol className="ix-checks">
          {CHECKS.map((c, i) => (
            <li key={c.title} className={status(i)}>
              <span className="st" aria-hidden="true">{status(i) === 'passed' ? <Icon name="check" size={13} stroke={3} /> : status(i) === 'running' ? <span className="spin" /> : i + 1}</span>
              <span className="t">{c.title}</span>
              <span className={`pill ${status(i) === 'passed' ? 'green' : status(i) === 'running' ? 'blue' : 'gray'}`}>{LABEL[status(i)]}{s.checks[i]?.at && status(i) === 'passed' ? ` · ${s.checks[i].at}` : ''}</span>
            </li>
          ))}
          <li className={`gate${done ? ' ready' : ''}`}>
            <span className="st" aria-hidden="true"><Icon name="lock" size={13} /></span>
            <span className="t">{GATE}</span>
            <span className={`pill ${done ? 'amber' : 'gray'}`}>{done ? 'Needs your approval' : 'Approval gate'}</span>
          </li>
        </ol>

        <div className="ix-actions">
          {!done ? (
            <button type="button" className="ix-btn primary" onClick={start} disabled={running}>
              {running ? <><span className="spin" aria-hidden="true" /> Running checks…</> : <><Icon name="play" size={14} /> Run Automated Checks</>}
            </button>
          ) : (
            <button type="button" className="ix-btn primary" onClick={() => go(3)}>Review &amp; approve <Icon name="check" size={14} /></button>
          )}
          <span className="hint">{done ? 'Reads ran on their own. The change waits for a person.' : 'Reads run automatically; changes wait for approval.'}</span>
        </div>
      </section>

      <aside className="ix-log" aria-label="Run log">
        <p className="ix-k">Run log</p>
        <pre aria-live="polite">{log.length ? log.join('\n') : 'Waiting to start…'}</pre>
        <p className="ix-k other">Other matches</p>
        <ul className="ix-other">{SOP.others.map(([id, t, m]) => <li key={id}><code>{id}</code> {t} <em>{m}%</em></li>)}</ul>
      </aside>
    </div>
  );
}
