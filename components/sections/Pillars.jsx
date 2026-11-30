// Value strip under the hero: four reasons, each with an icon.
import { Icon } from '../Icons';

const PILLARS = [
  ['layers', 'Native to ServiceNow', 'Inside your Employee Center and service desk. No new tool.'],
  ['book', 'Learns your own fixes', 'Answers from your resolved incidents and approved SOPs.'],
  ['route', 'One AI, both sides', 'Employee reports, fulfiller resolves. No lost context.'],
  ['shield', 'You approve every change', 'Nothing changes without your OK. Every record change has undo.'],
];

export default function Pillars() {
  return (
    <section className="pillars" aria-label="Why OpsLifter">
      <div className="wrap">
        <h2 className="sr-only">Why OpsLifter</h2>
        <div className="pillar-grid">
          {PILLARS.map(([icon, title, text]) => (
            <div className="pillar" key={title}>
              <span className="ic"><Icon name={icon} size={22} /></span>
              <h3>{title}</h3><p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
