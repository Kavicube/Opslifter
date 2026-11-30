// Results: 4 product facts that are true today, a "Pilot results" row (real numbers from
// data/proof.json, hidden while empty), 6 benefit cards (static text, edit the lists below) and a
// customer quote (data/proof.json, hidden while empty). In `npm run dev` the empty blocks show as
// labelled placeholders; a production build never ships them. See components/Proof.jsx.
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';
import { PilotMetrics, CustomerQuote } from '../Proof';

const FACTS = [
  ['25', 'ready-made AI agents for ITSM and ITOM'],
  ['100%', 'of AI changes approved by a person'],
  ['1-click', 'undo on every record change'],
  ['Any', 'AI model, in your cloud or on-prem'],
];

const BENEFITS = [
  ['ticket', 'More issues solved with no ticket', 'Safe, proven steps from how similar incidents were fixed. Many issues end right there.'],
  ['bolt', 'Faster resolution', 'Investigation and SOP runs are done by AI, so fulfillers start at the answer.'],
  ['clock', 'Hours back for the service desk', 'Fewer duplicates, fewer hand-filled forms, no re-solving known fixes.'],
  ['route', 'Cleaner, better-routed tickets', 'AI prefills category, urgency and details from similar past incidents.'],
  ['shield', 'Full control', "Nothing changes in ServiceNow without an OK. Every change is listed; record changes can be undone."],
  ['loop', 'The loop always closes', 'Employees ask for status any time and see what was done and who fixed it.'],
];

export default function Benefits() {
  return (
    <section className="section navy" id="benefits">
      <div className="wrap">
        <SectionHead eyebrow="Results" title="What it's" accent="worth to IT." />
        <div className="facts">
          {FACTS.map(([v, l]) => (
            <div className="fact" key={l}><b>{v}</b><span>{l}</span></div>
          ))}
        </div>
        <PilotMetrics />
        <div className="grid g3 benefits">
          {BENEFITS.map(([icon, title, text]) => (
            <div className="benefit" key={title}><span className="ic"><Icon name={icon} size={24} /></span><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
        <CustomerQuote />
      </div>
    </section>
  );
}
