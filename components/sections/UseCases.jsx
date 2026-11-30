'use client';
// Use cases as tabs (swipeable on phones): fixed layout, zoomable screenshot with numbered hotspots,
// and one "Watch" link that jumps to the right moment in the demo.
import { useState } from 'react';
import Link from 'next/link';
import SectionHead from '../SectionHead';
import ZoomImage from '../ZoomImage';
import { PlayIcon } from '../Icons';
import { getVideo, watchUrl, fmtTime } from '@/lib/content';

export const USE_CASES = [
  {
    tab: 'Self-help', kicker: 'Employee', title: 'AI self-help troubleshooting',
    text: '“I can’t sign in with RSA.” OpsLifter explains what is likely going on and gives safe steps to try, based on how similar incidents were fixed.',
    points: ['Steps taken from your resolved incidents', 'Shows which incidents the fix came from', 'Solved with no ticket when the steps work'],
    hotspots: [[33, 36], [32, 43], [43, 59]],
    image: '/screens/employee-selfhelp.jpg', alt: 'OpsLifter chat giving self-help steps for an RSA sign-in issue', video: 'end-user', t: 18,
  },
  {
    tab: 'AI tickets', kicker: 'Employee', title: 'AI-prefilled tickets, no duplicates',
    text: 'When self-help isn’t enough, the AI drafts the incident: details, problem and category picked from similar past incidents.',
    points: ['Short description and urgency filled in', 'Priority worked out for you', 'Spots an open incident and adds a note instead'],
    hotspots: [[35, 36], [54, 42], [35, 50]],
    image: '/screens/duplicate-check.jpg', alt: 'OpsLifter drafting an incident and spotting an existing open one', video: 'end-user', t: 35,
  },
  {
    tab: 'Run SOP', kicker: 'Fulfiller', title: 'AI ranks the best SOP',
    text: 'One click and the AI reads the ticket, searches your approved SOP library and ranks the best matches, with the reason for each.',
    points: ['Top SOP with its match score', 'Every step listed before it runs', 'Ask the AI why it picked this SOP', 'Run it with AI; steps that need a person wait'],
    hotspots: [[57, 39], [31, 47], [83, 41], [68, 71]],
    image: '/screens/fulfiller-sop.jpg', alt: 'Recommended SOPs ranked by AI, top match 95%', video: 'fulfiller', t: 36,
  },
  {
    tab: 'Approve & undo', kicker: 'Fulfiller', title: 'Approve, resolve, undo',
    text: 'Before anything changes, the AI shows what it found, what it will change and why. You approve, and the incident is resolved with notes written.',
    points: ['Skips steps not needed for this ticket', 'Every record change listed with undo', 'Resolved in ServiceNow, notes written'],
    hotspots: [[29, 56], [89, 76], [30, 92]],
    image: '/screens/resolved.jpg', alt: 'Resolved incident with every change listed and undo', video: 'fulfiller', t: 70,
  },
];

export default function UseCases({ withHead = true }) {
  const [i, setI] = useState(0);
  const uc = USE_CASES[i];
  return (
    <section className="section soft" id="use-cases">
      <div className="wrap">
        {withHead && <SectionHead eyebrow="Use cases" title="First message" accent="→ resolved." />}
        <div className="tabs" role="tablist" aria-label="Use cases">
          {USE_CASES.map((u, k) => (
            <button key={u.tab} type="button" role="tab" id={`uc-tab-${k}`} aria-selected={i === k} aria-controls="uc-panel"
              className={i === k ? 'on' : ''} onClick={() => setI(k)}>
              <span>0{k + 1}</span> {u.tab}
            </button>
          ))}
        </div>
        <div className="uc" role="tabpanel" id="uc-panel" aria-labelledby={`uc-tab-${i}`}>
          {/* All four texts share one grid cell (only the active one visible), so the panel is always as tall
              as the longest tab and the section never jumps when switching tabs, at any screen width. */}
          <div className="uc-copy-stack">
            {USE_CASES.map((u, k) => {
              const v = getVideo(u.video);
              const on = k === i;
              return (
                <div className={`uc-copy${on ? '' : ' ghost'}`} key={u.tab} aria-hidden={!on} inert={!on}>
                  <p className="kicker">{u.kicker}</p>
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                  <ol className="uc-points">{u.points.map((p, n) => <li key={p}><span className="hs-n">{n + 1}</span>{p}</li>)}</ol>
                  {v && (
                    <Link className="btn btn-line btn-sm" href={watchUrl(v, u.t)} data-cta="usecase_watch">
                      <PlayIcon size={14} color="currentColor" /> Watch · {fmtTime(u.t)}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
          <ZoomImage key={uc.image} src={uc.image} alt={uc.alt}>
            {uc.hotspots.map(([x, y], k) => (
              <span key={k} className="hotspot" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">{k + 1}</span>
            ))}
          </ZoomImage>
        </div>
      </div>
    </section>
  );
}
