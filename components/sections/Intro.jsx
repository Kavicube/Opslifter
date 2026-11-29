// First screen: says what OpsLifter is in one line, over a moving background (HeroCanvas, drawn live: tickets fly
// into the OpsLifter hub and leave fixed), then 3 steps (Ask → AI fixes → Person approves),
// then a thin strip with the 3 pilot numbers. Layout of the video band: ./intro-video.css
// The live, clickable demo (Hero.jsx) follows right below it.
import Link from 'next/link';
import { PlayIcon, ArrowIcon, Icon } from '../Icons';
import { proof } from '@/lib/content';
import { PartnerBadge, ClientLogos } from '../Proof';
import HeroCanvas from './HeroCanvas';
import './intro-video.css';

// Thin proof strip under the first screen: the pilot numbers from data/proof.json (hidden while empty).
const NUMS = (proof.pilotMetrics || []).filter((m) => m.value);

const STEPS = [
  ['chat', 'Ask', 'Teams, Slack or portal'],
  ['sparkles', 'AI fixes', 'Inside ServiceNow'],
  ['userCheck', 'Person approves', 'Nothing runs unchecked'],
];

export default function Intro() {
  return (
    <section className="intro-top" id="top">
      <div className="iv-band">
      <HeroCanvas />
      <div className="wrap iv-copy">
        <p className="eyebrow">AI assistant for ServiceNow</p>
        <h1>Describe it.<br /><span className="accent">Get it sorted.</span></h1>
        <p className="intro-sub">
          An AI assistant inside ServiceNow that fixes issues and requests for you. <strong>A person approves every change.</strong>
        </p>
        <div className="btns">
          <a className="btn btn-orange btn-lg" href="/contact/" data-demo data-cta="intro_book">Book a demo <ArrowIcon size={18} /></a>
          <Link className="btn btn-line btn-lg" href="/videos/" data-cta="intro_watch"><PlayIcon size={16} color="currentColor" /> Watch demo</Link>
        </div>
        <ul className="intro-chips" aria-label="Key facts">
          <li><Icon name="check" size={16} stroke={2.5} />Built on ServiceNow</li>
          <li><Icon name="check" size={16} stroke={2.5} />Works in Teams and Slack</li>
        </ul>
      </div>
      </div>
      <div className="wrap iv-rest">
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
        <PartnerBadge where="hero" />
      </div>
      <ClientLogos />
      {NUMS.length > 0 && (
        <div className="proof-strip">
          <div className="wrap">
            <ul>
              {NUMS.map((m) => <li key={m.label}><b>{m.value}</b><span>{m.short || m.label}</span></li>)}
            </ul>
            <a href="/why-opslifter/#benefits" className="proof-src">4-week pilot · US Pharma</a>
          </div>
        </div>
      )}
    </section>
  );
}
