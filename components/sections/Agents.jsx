'use client';
// "Meet your AI agents": pick a team and a goal, the cards below filter instantly (no form, no email).
// The list lives in data/agents.json; the heading count is the length of that list.
import { useState } from 'react';
import data from '@/data/agents.json';
import { Icon } from '../Icons';

const { teams, goals, agents } = data;

export default function Agents() {
  const [team, setTeam] = useState('all');
  const [goal, setGoal] = useState('all');
  const [more, setMore] = useState(false); // phones: first 6 only until "Show all" (CSS hides the rest; desktop shows all)
  const shown = agents.filter((a) => (team === 'all' || a.team === team) && (goal === 'all' || a.goals.includes(goal)));
  const reset = () => { setTeam('all'); setGoal('all'); };

  return (
    <section className="section agents-sec" id="agents">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Ready-made AI agents</p>
          <h2>Meet your <span className="accent">{agents.length} AI agents.</span></h2>
          <p className="intro">Switch on what you need. A person approves every change.</p>
        </div>

        <div className="agent-pick" role="group" aria-label="Find your agents">
          <label>
            <span>My team</span>
            <select value={team} onChange={(e) => setTeam(e.target.value)}>
              <option value="all">All teams</option>
              {teams.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </label>
          <label>
            <span>My goal</span>
            <select value={goal} onChange={(e) => setGoal(e.target.value)}>
              <option value="all">All goals</option>
              {goals.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
            </select>
          </label>
          <p className="agent-count" aria-live="polite">
            <b>{shown.length}</b> of {agents.length} agents
            {(team !== 'all' || goal !== 'all') && <button type="button" className="link-btn" onClick={reset}>Show all</button>}
          </p>
        </div>

        <ul className={`agent-grid${!more && shown.length > 6 ? ' clip' : ''}`}>
          {shown.map((a) => (
            <li key={a.name} className="agent-card">
              <span className="agent-ic"><Icon name={a.icon} size={24} stroke={1.8} /></span>
              <span><b>{a.name}</b><span>{a.sub}</span></span>
            </li>
          ))}
        </ul>
        {!more && shown.length > 6 && (
          <button type="button" className="btn btn-line agent-more" onClick={() => setMore(true)} data-cta="agents_more">Show all {shown.length} agents</button>
        )}
        {shown.length === 0 && <p className="agent-none">No agent for this mix yet. <button type="button" className="link-btn" onClick={reset}>Show all</button></p>}
      </div>
    </section>
  );
}
