'use client';
// Step 1 · Self-help: employee chat with steps from past incidents, Yes/No, and a test input.
import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icons';
import { useTimers } from './InteractiveDemo';
import { USER, QUERY, PAST_CHATS, SELF_HELP_STEPS, SOURCE_INCIDENTS, SAMPLE_PROMPTS, FALLBACK_REPLY } from './demoData';

export default function StepSelfHelp({ s, update, go }) {
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const { later } = useTimers();
  const end = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const box = end.current?.parentElement;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
  }, [s.chat.length, typing]);

  const ask = (q, a) => {
    const msg = q.trim(); if (!msg || typing) return;
    const reply = a || SAMPLE_PROMPTS.find((p) => p.q === msg)?.a || FALLBACK_REPLY;
    update((p) => ({ chat: [...p.chat, { from: 'user', text: msg }] }));
    setText(''); setTyping(true);
    later(() => { setTyping(false); update((p) => ({ chat: [...p.chat, { from: 'ai', text: reply }] })); }, 1100);
  };

  const answer = (v) => update((p) => ({ resolved: v, chat: [...p.chat, { from: 'user', text: v === 'yes' ? 'Yes, that fixed it' : 'No, still not working' }, { kind: v }] }));

  return (
    <div className="ix-chat">
      <aside className="ix-side" aria-label="Conversations">
        <button type="button" className="ix-new" tabIndex={-1}><Icon name="chat" size={14} /> New issue / chat</button>
        <p className="ix-side-h">Active</p>
        <div className="ix-conv on"><Icon name="chat" size={13} /><span>{QUERY}</span></div>
        <p className="ix-side-h">Past conversations</p>
        {PAST_CHATS.map((c) => <div className="ix-conv" key={c}><span>{c}</span></div>)}
      </aside>

      <section className="ix-main">
        <div className="ix-msgs" aria-live="polite">
          <div className="msg user"><span className="av">{USER.initials}</span><p>{QUERY}</p></div>
          <div className="msg ai">
            <span className="av ai"><Icon name="spark" size={14} /></span>
            <div className="bubble">
              <p className="lead-in">Here’s what fixed this for others. Try these steps:</p>
              <ol className="ix-steps">{SELF_HELP_STEPS.map(([b, d]) => <li key={b}><b>{b}</b> <em>{d}</em></li>)}</ol>
              <p className="src">Solution based on incidents: {SOURCE_INCIDENTS.map((i) => <code key={i}>{i}</code>)}</p>
              {!s.resolved && (
                <div className="ix-yn">
                  <span>Did this resolve your issue?</span>
                  <button type="button" className="ix-btn primary" onClick={() => answer('yes')}>Yes</button>
                  <button type="button" className="ix-btn" onClick={() => answer('no')}>No</button>
                </div>
              )}
            </div>
          </div>

          {s.chat.map((m, i) => m.kind === 'yes' ? (
            <div key={i} className="ix-done" role="status">
              <span className="ok"><Icon name="check" size={18} stroke={2.6} /></span>
              <div><b>Ticket deflected — resolved in 45 seconds</b><span>No incident was needed. The fix is logged against {SOURCE_INCIDENTS[0]} so it ranks higher next time.</span></div>
            </div>
          ) : m.kind === 'no' ? (
            <div key={i} className="msg ai">
              <span className="av ai"><Icon name="spark" size={14} /></span>
              <div className="bubble">
                <p>Sorry that didn’t work. Your token may need to be reset by IT support. I can prepare the incident for you with everything filled in.</p>
                <div className="ix-yn"><button type="button" className="ix-btn primary" onClick={() => go(1)}><Icon name="ticket" size={14} /> Create Incident</button></div>
              </div>
            </div>
          ) : (
            <div key={i} className={`msg ${m.from}`}>
              <span className={`av${m.from === 'ai' ? ' ai' : ''}`}>{m.from === 'ai' ? <Icon name="spark" size={14} /> : USER.initials}</span>
              {m.from === 'ai' ? <div className="bubble"><p>{m.text}</p></div> : <p>{m.text}</p>}
            </div>
          ))}
          {typing && <div className="msg ai"><span className="av ai"><Icon name="spark" size={14} /></span><div className="bubble typing" aria-label="OpsLifter is typing"><i /><i /><i /></div></div>}
          <span ref={end} />
        </div>

        <div className="ix-input">
          <div className="ix-chips" aria-label="Try a sample prompt">
            {SAMPLE_PROMPTS.map((p) => <button key={p.q} type="button" onClick={() => ask(p.q, p.a)} disabled={typing}>{p.q}</button>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <label className="sr-only" htmlFor="ix-text">Describe the issue</label>
            <input id="ix-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe the issue, or reply to the assistant…" autoComplete="off" />
            <button type="submit" className="ix-send" aria-label="Send" disabled={!text.trim() || typing}><Icon name="arrowUp" size={16} stroke={2.4} /></button>
          </form>
        </div>
      </section>
    </div>
  );
}
