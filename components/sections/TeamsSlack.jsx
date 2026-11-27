// Teams + Slack (review section 15): employees ask in chat, fulfillers approve in the thread,
// ServiceNow stays the system of record. Copy from OpsLifter_Competitors_and_UX_Review (Nov 2026).
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';

const CARDS = [
  ['chat', 'Ask in plain words', 'DM OpsLifter or @mention it in any channel. No portal, no forms.'],
  ['sparkles', 'Fixes first', 'Proven steps from your resolved incidents. An AI-prefilled ticket only when needed.'],
  ['check', 'Approve in one tap', 'Fulfillers see what the AI found, what it will change and why. Approve, edit or skip.'],
  ['bell', 'Status, pushed', 'Updates land in the thread: who fixed it, when. The loop always closes.'],
];
const STEPS = ['Ask in Teams or Slack', 'AI searches your ServiceNow history and SOPs', 'AI fixes it or drafts the ticket', 'A person approves in chat', 'ServiceNow updated, with undo'];
const FULFILLER = ['Alerts already investigated', 'Run the SOP from the message', 'Approve each step', 'Close with notes written for you'];
const TRUST = [['lock', 'Company SSO'], ['user', 'Role-based approvals'], ['list', 'Audit log in ServiceNow'], ['undo', 'Undo']];

export default function TeamsSlack() {
  return (
    <section className="section soft" id="teams-slack">
      <div className="wrap">
        <SectionHead eyebrow="Teams + Slack" title="Describe it in chat." accent="Get it sorted in ServiceNow."
          intro="Employees ask OpsLifter in Microsoft Teams or Slack. Fulfillers approve AI changes in the thread. ServiceNow stays your system of record." />
        <div className="grid g4">
          {CARDS.map(([icon, h, t]) => (
            <div className="card" key={h}><span className="ic"><Icon name={icon} size={22} /></span><h3>{h}</h3><p>{t}</p></div>
          ))}
        </div>
        <ol className="flow-steps" aria-label="How it works in chat">
          {STEPS.map((s, i) => <li key={s}><span className="n">{i + 1}</span>{s}</li>)}
        </ol>
        <div className="strip">
          <strong>Your queue, in your chat.</strong>
          <ul className="dots">{FULFILLER.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <ul className="trust-strip" aria-label="Built-in controls">
          {TRUST.map(([i, l]) => <li key={l}><Icon name={i} size={16} />{l}</li>)}
        </ul>
      </div>
    </section>
  );
}
