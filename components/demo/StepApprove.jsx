'use client';
// Step 4 · Approve: what the AI found, what it will change, risk, impact and audit trail.
// "Approve & Execute" resolves the incident; "Reject / Edit" sends it back or keeps it open.
import { useState } from 'react';
import { Icon } from '../Icons';
import { useTimers } from './InteractiveDemo';
import { AGENT, USER, INCIDENT, GATE, CHANGES, CHECKS, clock } from './demoData';

export default function StepApprove({ s, update, restart }) {
  const { later } = useTimers();
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const changes = CHANGES.map((c) => (c[1] === 'Notification' ? [c[0], c[1], s.notify === 'Email' ? 'Email with new token steps' : 'Teams message with new token steps'] : c));

  const trail = [
    ...(s.submitted ? [[s.submittedAt, `${INCIDENT} created from chat (prefilled by AI)`]] : []),
    ...CHECKS.map((c, i) => (s.checks[i]?.status === 'passed' ? [s.checks[i].at, `${c.title} · passed`] : null)).filter(Boolean),
    ...s.audit,
  ];

  const approve = () => {
    setBusy(true);
    later(() => { setBusy(false); update((p) => ({ decision: 'approved', audit: [...p.audit, [clock(), `Approved by ${AGENT.name} · change executed`], [clock(), `${INCIDENT} resolved · ${USER.name} notified (${p.notify})`]] })); }, 1300);
  };
  const reject = () => { setEditing(false); update((p) => ({ decision: 'rejected', audit: [...p.audit, [clock(), `Rejected by ${AGENT.name} · nothing changed`]] })); };
  const edit = (notify) => { setEditing(false); update((p) => ({ notify, audit: [...p.audit, [clock(), `Edited by ${AGENT.name}: notify by ${notify}`]] })); };

  if (s.decision) {
    const ok = s.decision === 'approved';
    return (
      <div className="ix-final" role="status">
        <span className={`big ${ok ? 'ok' : 'no'}`}><Icon name={ok ? 'check' : 'x'} size={26} stroke={2.6} /></span>
        <h4>{ok ? `${INCIDENT} resolved` : 'Change rejected'}</h4>
        <p>{ok ? `Token seed reset, notes written and ${USER.name} notified by ${s.notify}. Every change is logged; record changes can be undone.` : 'Nothing changed in ServiceNow. The incident stays open with the AI’s findings attached.'}</p>
        <div className="ix-stats">
          {ok ? <><div><b>1</b><span>approval</span></div><div><b>4</b><span>changes, all with undo</span></div><div><b>0</b><span>hand-offs</span></div></> : <><div><b>0</b><span>changes made</span></div><div><b>Open</b><span>incident state</span></div></>}
        </div>
        <ul className="ix-trail">{trail.map(([t, e], i) => <li key={i}><code>{t}</code>{e}</li>)}</ul>
        <button type="button" className="ix-btn primary" onClick={restart}><Icon name="undo" size={14} /> Restart demo</button>
      </div>
    );
  }

  return (
    <div className="ix-approve">
      <section className="ix-card">
        <div className="ix-card-h">
          <div><p className="ix-k">Ready to make this change · {INCIDENT}</p><h4>{GATE}</h4></div>
          <span className="pill green">Risk: Low</span>
        </div>
        <p className="ix-why"><Icon name="spark" size={13} /> <b>What I found:</b> the soft-token was 184s out of sync. Resync worked, so a seed reset will stop it drifting again. The account is not locked.</p>
        <table className="ix-table">
          <thead><tr><th>Record</th><th>Field</th><th>Change</th></tr></thead>
          <tbody>{changes.map(([r, f, c]) => <tr key={f}><td>{r}</td><td>{f}</td><td><b>{c}</b></td></tr>)}</tbody>
        </table>
        <div className="ix-impact">
          <span><Icon name="user" size={13} /> 1 user affected</span>
          <span><Icon name="server" size={13} /> No service impact</span>
          <span><Icon name="undo" size={13} /> Undo available</span>
        </div>
        {editing ? (
          <div className="ix-edit">
            <p>Send it back to the AI with a change, or reject it:</p>
            <div className="ix-actions">
              <button type="button" className="ix-btn" onClick={() => edit(s.notify === 'Email' ? 'Teams' : 'Email')}>Notify by {s.notify === 'Email' ? 'Teams' : 'email'} instead</button>
              <button type="button" className="ix-btn danger" onClick={reject}>Reject · keep ticket open</button>
              <button type="button" className="ix-btn ghost" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <div className="ix-actions">
            <button type="button" className="ix-btn primary" onClick={approve} disabled={busy}>
              {busy ? <><span className="spin" aria-hidden="true" /> Executing…</> : <><Icon name="check" size={14} stroke={2.6} /> Approve &amp; Execute</>}
            </button>
            <button type="button" className="ix-btn" onClick={() => setEditing(true)} disabled={busy}><Icon name="x" size={14} /> Reject / Edit</button>
          </div>
        )}
      </section>
      <aside className="ix-log trail">
        <p className="ix-k">Audit trail</p>
        {trail.length ? <ul className="ix-trail">{trail.map(([t, e], i) => <li key={i}><code>{t}</code>{e}</li>)}</ul>
          : <p className="empty">Run steps 2 and 3 to see their entries here. Every AI action and approval is logged.</p>}
        <p className="ix-k other">Approver</p>
        <div className="ix-who"><span className="av ful">{AGENT.initials}</span><div><b>{AGENT.name}</b><small>IAM Support · Fulfiller</small></div></div>
      </aside>
    </div>
  );
}
