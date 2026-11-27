// Beyond IT (review section 16): one assistant across IT, HR, Finance, Facilities, Procurement and Legal.
// Copy from OpsLifter_Competitors_and_UX_Review (Nov 2026).
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';

// [icon, department, example ask, what it covers, ServiceNow app]
const DEPTS = [
  ['ticket', 'IT', 'My laptop won’t connect to VPN.', 'Incidents, catalog, SOPs.', 'ITSM'],
  ['user', 'HR', 'How many PTO days do I have?', 'Leave, payroll questions, onboarding and offboarding.', 'HR Service Delivery'],
  ['wallet', 'Finance', 'Where is my expense refund?', 'Expenses, invoices, purchase orders.', ''],
  ['building', 'Facilities', 'AC is broken in room 4B.', 'Repairs, desks, moves.', 'Workplace Service Delivery'],
  ['cart', 'Procurement', 'I need a design software license.', 'Requests, approvals, vendors.', ''],
  ['scale', 'Legal', 'Can I get an NDA for Acme?', 'Contracts, NDAs, reviews.', 'Legal Service Delivery'],
];
const SAME = ['Learns your fixes', 'Runs your SOPs', 'You approve', 'Respects ServiceNow roles', 'Portal, Teams, Slack'];

export default function Departments() {
  return (
    <section className="section" id="departments">
      <div className="wrap">
        <SectionHead eyebrow="Beyond IT" title="One assistant." accent="Every service desk."
          intro="The same AI that sorts IT issues answers HR, Finance, Facilities, Procurement and Legal, from your own resolved cases and approved SOPs. Every change still needs a person’s OK." />
        <div className="grid g3">
          {DEPTS.map(([icon, name, ask, covers, app]) => (
            <div className="card dept" key={name}>
              <span className="ic"><Icon name={icon} size={22} /></span>
              <p className="kicker">{name}</p>
              <h3>“{ask}”</h3>
              <p>{covers}{app && <span className="dept-app"> {app}</span>}</p>
            </div>
          ))}
        </div>
        <div className="strip">
          <strong>Same in every department</strong>
          <ul className="dots">{SAME.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
