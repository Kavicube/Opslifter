'use client';
// Step 2 · AI ticket: chat handoff on the left, AI-prefilled ServiceNow incident on the right.
// Priority and group can be changed; "Submit & Run AI Triage" shows similar tickets and the likely cause.
import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icons';
import { useTimers } from './InteractiveDemo';
import { USER, INCIDENT, HANDOFF, TICKET_FIELDS, PRIORITIES, GROUPS, SIMILAR, ROOT_CAUSE, clock } from './demoData';

const AiTag = () => <span className="ai-tag" title="Filled in by AI"><Icon name="spark" size={11} /> AI</span>;

export default function StepTicket({ s, update, go }) {
  const [busy, setBusy] = useState(false);
  const { later } = useTimers();
  const submit = () => {
    setBusy(true);
    later(() => { update({ submitted: true, submittedAt: clock() }); }, 600);
    later(() => { setBusy(false); update({ triaged: true }); }, 1600);
  };
  const locked = s.submitted;
  const enrichRef = useRef(null);
  useEffect(() => {
    const el = enrichRef.current, box = el?.closest('.ix-card');
    if (el && box) box.scrollTo({ top: el.offsetTop - box.offsetTop - 12, behavior: 'smooth' });
  }, [s.triaged]);

  return (
    <div className="ix-split">
      <aside className="ix-handoff">
        <p className="ix-k">From the chat</p>
        <div className="ix-who"><span className="av">{USER.initials}</span><div><b>{USER.name}</b><small>Employee · Finance</small></div></div>
        <ul className="ix-list">{HANDOFF.map((h) => <li key={h}><Icon name="check" size={13} stroke={2.6} />{h}</li>)}</ul>
        <p className="ix-dup"><Icon name="shield" size={14} /> Duplicate check: no open incident for this issue</p>
      </aside>

      <section className="ix-card">
        <div className="ix-card-h">
          <div><p className="ix-k">{s.submitted ? INCIDENT : 'New incident · draft'}</p><h4>{TICKET_FIELDS.short}</h4></div>
          <span className={`pill ${s.submitted ? 'blue' : 'gray'}`}>{s.submitted ? 'New · Submitted' : 'Draft'}</span>
        </div>
        <div className="ix-fields">
          <div className="f"><span>Category</span><b>{TICKET_FIELDS.category} <AiTag /></b></div>
          <div className="f"><span>Subcategory</span><b>{TICKET_FIELDS.subcategory} <AiTag /></b></div>
          <label className="f"><span>Priority</span>
            <select value={s.priority} disabled={locked} onChange={(e) => update({ priority: e.target.value })}>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
          </label>
          <label className="f"><span>Assignment group</span>
            <select value={s.group} disabled={locked} onChange={(e) => update({ group: e.target.value })}>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select>
          </label>
          <div className="f"><span>Caller</span><b>{USER.name}</b></div>
          <div className="f"><span>Urgency</span><b>{TICKET_FIELDS.urgency} <AiTag /></b></div>
          <div className="f wide"><span>Description <AiTag /></span><p>{TICKET_FIELDS.description}</p></div>
        </div>

        {!s.triaged ? (
          <div className="ix-actions">
            <button type="button" className="ix-btn primary" onClick={submit} disabled={busy}>
              {busy ? <><span className="spin" aria-hidden="true" /> {s.submitted ? 'AI triage running…' : 'Submitting…'}</> : <><Icon name="spark" size={14} /> Submit &amp; Run AI Triage</>}
            </button>
            <span className="hint">Try changing the priority or group first.</span>
          </div>
        ) : (
          <div className="ix-enrich" role="status" ref={enrichRef}>
            <p className="ix-k"><Icon name="spark" size={12} /> AI triage</p>
            <div className="cause"><span>Suggested root cause</span><b>{ROOT_CAUSE.text}</b><em>{ROOT_CAUSE.confidence}% confidence</em></div>
            <p className="sub">Similar resolved incidents</p>
            <ul>{SIMILAR.map((x) => <li key={x.id}><code>{x.id}</code><span>{x.note}</span><em>{x.match}%</em></li>)}</ul>
            <p className="routed">Routed to <b>{s.group}</b> · {s.priority}</p>
            <button type="button" className="ix-btn primary" onClick={() => go(2)}>Continue: run the SOP <Icon name="route" size={14} /></button>
          </div>
        )}
      </section>
    </div>
  );
}
