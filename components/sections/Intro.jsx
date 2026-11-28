// First screen: says what OpsLifter is in one line, then 3 steps (Ask → AI fixes → Person approves).
// The live, clickable demo (Hero.jsx) follows right below it.
import Link from 'next/link';
import { PlayIcon, ArrowIcon, Icon } from '../Icons';

const STEPS = [
  ['chat', 'Ask', 'Teams, Slack or portal'],
  ['sparkles', 'AI fixes', 'Inside ServiceNow'],
  ['userCheck', 'Person approves', 'Nothing runs unchecked'],
];

export default function Intro() {
  return (
    <section className="intro-top" id="top">
      <div className="wrap">
        <p className="eyebrow">AI assistant for ServiceNow</p>
        <h1>Describe it.<br /><span className="accent">Get it sorted.</span></h1>
        <p className="intro-sub">
          An AI assistant inside ServiceNow that fixes issues and requests for you. <strong>A person approves every change.</strong>
        </p>
        <div className="btns">
          <a className="btn btn-orange btn-lg" href="/contact/" data-demo data-cta="intro_book">Book a demo <ArrowIcon size={18} /></a>
          <Link className="btn btn-line btn-lg" href="/#demo" data-cta="intro_watch"><PlayIcon size={16} color="currentColor" /> Watch demo</Link>
        </div>
        <ul className="intro-chips" aria-label="Key facts">
          <li><Icon name="check" size={16} stroke={2.5} />Built on ServiceNow</li>
          <li><Icon name="check" size={16} stroke={2.5} />Works in Teams and Slack</li>
        </ul>
        <ol className="intro-steps" aria-label="How it works">
          {STEPS.map(([icon, title, sub], i) => (
            <li key={title}>
              <span className="n" aria-hidden="true">{i + 1}</span>
              <span className="ic-round"><Icon name={icon} size={30} stroke={1.8} /></span>
              <strong>{title}</strong>
              <span className="sub">{sub}</span>
            </li>
          ))}
        </ol>
        <p className="intro-depts">Works for <b>IT · HR · Finance · Facilities</b></p>
      </div>
    </section>
  );
}
