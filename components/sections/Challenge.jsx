// The problem: today's 5 hand-offs vs OpsLifter's 1 approval.
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';

const TODAY = [['Search', 'Hunt the portal for a form'], ['Fill a form', 'Guess category and team'], ['Wait', 'Queue, even for easy fixes'], ['Bounce', 'Mis-routed between teams'], ['Re-solve', 'Fix a known issue again']];
const NEXT = [['chat', 'Describe', 'In plain words'], ['spark', 'AI fix or ticket', 'From your past fixes'], ['check', 'Approve', 'A person says OK']];

export default function Challenge() {
  return (
    <section className="section soft" id="challenge">
      <div className="wrap">
        <SectionHead eyebrow="The problem" title="5 hand-offs" accent="→ 1 approval."
          intro="The fix often already exists in your ServiceNow, in last month's resolved incident or an approved SOP. Nobody finds it in time." />
        <div className="ba">
          <div className="ba-row today">
            <p className="ba-label">Today</p>
            <ol>{TODAY.map(([t, s], i) => <li key={t}><span className="n">0{i + 1}</span><b>{t}</b><small>{s}</small></li>)}</ol>
          </div>
          <div className="ba-row next">
            <p className="ba-label">OpsLifter</p>
            <ol>{NEXT.map(([ic, t, s]) => <li key={t}><Icon name={ic} size={20} /><b>{t}</b><small>{s}</small></li>)}</ol>
          </div>
        </div>
        <p className="keyline">The employee gets the fix first. The fulfiller starts at the answer.</p>
      </div>
    </section>
  );
}
