// How it works: 3 numbered steps, 1 approval, on top of your ServiceNow.
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';

const STEPS = [
  { icon: 'chat', who: 'Employee', title: 'Describe it', text: 'Ask in plain words. Get proven fixes first, an AI-prefilled ticket only when needed.', tags: ['Self-help', 'Report', 'Request', 'Track'] },
  { icon: 'spark', who: 'OpsLifter AI', title: 'Match + draft', text: 'Searches your resolved incidents and SOP library, then drafts the fix, ticket or change.', tags: ['Incidents', 'SOPs', 'Catalog'], dark: true },
  { icon: 'check', who: 'Fulfiller', title: 'Approve it', text: 'Open a ticket the AI already investigated. Run the SOP step by step and approve each change.', tags: ['Investigate', 'Run SOP', 'Resolve'] },
];

export default function Overview() {
  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <SectionHead eyebrow="Step by step" title="3 steps." accent="1 approval."
          intro="OpsLifter sits on top of the ServiceNow you already run and takes an IT issue from the first message to resolved." />
        <ol className="how">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`how-step${s.dark ? ' dark' : ''}`}>
              <span className="how-n">{i + 1}</span>
              <span className="ic"><Icon name={s.icon} size={22} /></span>
              <p className="kicker">{s.who}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="dots">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </li>
          ))}
        </ol>
        <div className="platform">
          <span className="ic"><Icon name="db" size={18} /></span>
          <strong>Your ServiceNow</strong>
          <ul className="dots">{['Incidents & requests', 'Resolved-incident history', 'SOP library', 'Service catalog'].map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="how-lane">
          <span className="ic"><Icon name="cog" size={18} /></span>
          <p className="kicker">Platform Owner · Run it</p>
          <span>Pick the model, set approval rules, curate SOPs, watch results.</span>
        </div>
      </div>
    </section>
  );
}
