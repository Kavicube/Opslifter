'use client';
// "Try it. Pick your level." The interactive demo in three levels: Easy (Emma fixes it herself),
// Medium (AI writes the ticket), Wow (AI runs the checks, Frank approves the change).
// Before Start, a faded, static preview of the Easy level sits behind the Start button (no demo code runs).
// Text: data/liveDemo.json. Sample data only.
import { useState } from 'react';
import Link from 'next/link';
import d from '@/data/liveDemo.json';
import { Icon, PlayIcon } from '../Icons';

const Facts = ({ list }) => list.map(([icon, b, s]) => (
  <div className="ld-fact" key={b}><Icon name={icon} size={22} stroke={1.8} /><div><b>{b}</b><span>{s}</span></div></div>
));

export default function LiveDemo() {
  const [started, setStarted] = useState(false);
  const [level, setLevel] = useState(0);
  const [done, setDone] = useState([false, false, false]);
  const finish = (i) => setDone((p) => p.map((v, j) => (j === i ? true : v)));
  const go = (i) => { setLevel(i); setStarted(true); };
  const restart = () => setDone([false, false, false]);

  const { easy: E, medium: M, wow: W } = d;
  const facts = [E.facts, M.facts, W.facts][level];
  const who = level === 2 ? 'Fulfiller · Frank' : 'Employee · Emma';
  const where = level === 2 ? 'Agent workspace' : 'in Teams';

  return (
    <section className="section demo-sec" id="live-demo">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2>{d.title} <span className="accent">{d.accent}</span></h2>
          <p className="intro">{started ? d.intro : 'Choose a level, then press Start.'}</p>
        </div>

        <div className="ld-levels" role="tablist" aria-label="Demo level">
          {d.levels.map((l, i) => (
            <button key={l.name} type="button" role="tab" aria-selected={level === i} className={`ld-lv${level === i ? ' on' : ''}`}
              onClick={() => setLevel(i)}>
              <span className="n">{done[i] ? <Icon name="check" size={16} stroke={3} /> : i + 1}</span>
              <span className="t"><b>{l.name}</b><span>{l.sub}</span></span>
              <span className="tm">{l.time}</span>
            </button>
          ))}
        </div>

        {!started ? (
          <div className="ld-cover">
            {/* real preview of the Easy level (Emma in Teams), faded behind the Start button */}
            <div className="ld-prev" aria-hidden="true">
              <div className="ld-wh"><span className="ld-tile"><Icon name="chat" size={14} /></span><b>OpsLifter</b><span className="mut">in Teams</span><span className="ld-who">Employee · Emma</span></div>
              <div className="ld-body">
                <div className="ld-m u">{E.ask}<small>Emma · 9:02</small></div>
                <div className="ld-m ai">Try these 3:
                  <ol className="ld-steps">{E.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                  <small>{E.source}</small>
                </div>
              </div>
            </div>
            <div className="ld-cc">
              <button type="button" className="ld-play" onClick={() => go(level)} aria-label={`Start the ${d.levels[level].name} demo`}>
                <PlayIcon size={40} color="currentColor" />
              </button>
              <p className="ld-start">Start the demo</p>
              <p className="ld-note">Loads only when you click. Page stays fast.</p>
              <ul className="ld-meta">
                <li><Icon name="clock" size={15} />30 sec to 2 min</li>
                <li><Icon name="shield" size={15} />Sample data</li>
                <li><Icon name="play" size={15} /><Link href="/videos/">Prefer a video?</Link></li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="ld-stage">
            <div className="ld-win">
              <div className="ld-wh"><span className="ld-tile"><Icon name="chat" size={14} /></span><b>OpsLifter</b><span className="mut">{where}</span><span className="ld-who">{who}</span></div>
              <div className="ld-body" aria-live="polite">
                {level === 0 && (<>
                  <div className="ld-m u">{E.ask}<small>Emma · 9:02</small></div>
                  <div className="ld-m ai">Try these 3:
                    <ol className="ld-steps">{E.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                    <small>{E.source}</small>
                  </div>
                  {!done[0] ? (
                    <div className="ld-ask"><b>Fixed?</b>
                      <button type="button" className="btn btn-orange btn-sm" onClick={() => finish(0)}><Icon name="check" size={16} stroke={3} /> Yes</button>
                      <button type="button" className="btn btn-line btn-sm" onClick={() => setLevel(1)}>No</button>
                    </div>
                  ) : <div className="ld-ok"><Icon name="checkCircle" size={20} />{E.done}</div>}
                </>)}

                {level === 1 && (<>
                  <div className="ld-m u">{M.ask}<small>Emma · 9:04</small></div>
                  <div className="ld-m ai">{M.reply}<small>OpsLifter · 9:04</small></div>
                  <div className="ld-ticket">
                    <div className="ld-tt"><Icon name="ticket" size={20} /><b>{M.title}</b><span className="ld-aib">AI draft</span></div>
                    {M.fields.map(([k, v]) => <div className="ld-fd" key={k}><span>{k}</span><b>{v}<span className="ld-aib">AI</span></b></div>)}
                  </div>
                  {!done[1] ? (
                    <div className="ld-ask"><button type="button" className="btn btn-orange btn-sm" onClick={() => finish(1)}>Send ticket</button><span className="mut">Emma can edit any field</span></div>
                  ) : <div className="ld-ok"><Icon name="checkCircle" size={20} />{M.done}</div>}
                </>)}

                {level === 2 && (<>
                  <div className="ld-frank"><span className="ld-av">F</span><div><b>{W.who}</b><span>{W.whoSub}</span></div></div>
                  <div className="ld-sop">
                    {W.checks.map((c) => <div className="ld-sr" key={c}><Icon name="check" size={18} stroke={2.6} />{c}<span className="ld-st ok">Done</span></div>)}
                    <div className="ld-sr"><Icon name={done[2] ? 'check' : 'lock'} size={18} stroke={2.4} />{W.change}<span className={`ld-st ${done[2] ? 'ok' : 'wait'}`}>{done[2] ? 'Done' : 'Needs your OK'}</span></div>
                  </div>
                  {!done[2] ? (
                    <div className="ld-ask"><button type="button" className="btn btn-orange btn-sm" onClick={() => finish(2)}><Icon name="check" size={16} stroke={3} /> Approve</button>
                      <span className="mut ld-undo"><Icon name="undo" size={15} />1-click undo</span></div>
                  ) : <div className="ld-ok"><Icon name="checkCircle" size={20} />{W.done}</div>}
                </>)}
              </div>
            </div>
            <aside className="ld-side">
              <p className="ld-sh">What just happened</p>
              <Facts list={facts} />
              {level < 2
                ? <button type="button" className="ld-next" onClick={() => setLevel(level + 1)}>Next: {d.levels[level + 1].name}<Icon name="arrowRight" size={18} /></button>
                : <button type="button" className="ld-next" onClick={() => { restart(); setLevel(0); }}>Start again<Icon name="undo" size={18} /></button>}
              <Link className="ld-video" href="/videos/"><Icon name="play" size={16} />Prefer a video?</Link>
            </aside>
          </div>
        )}
        <p className="ld-sample">Sample data. Nothing you click here changes a real system.</p>
      </div>
    </section>
  );
}
