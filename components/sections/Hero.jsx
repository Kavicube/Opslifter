// Hero (now second, under Intro.jsx): heading, short sub-line, one primary CTA, trust row, and a live, clickable OpsLifter demo
// (components/demo) that walks through Self-help → AI ticket → Run SOP → Approve.
import Link from 'next/link';
import { site } from '@/lib/content';
import { PartnerBadge, ClientLogos } from '../Proof';
import { PlayIcon, ArrowIcon, Icon } from '../Icons';
import LazyDemo from '../demo/LazyDemo';

export default function Hero() {
  return (
    <section className="hero" id="live-demo">
      <div className="wrap">
        <div className="hero-copy">
          <h2 className="hero-title"><span className="h1-pre">AI assistant for ServiceNow</span>Describe it.<br /><span className="accent">Get it sorted.</span></h2>
          <p className="lead">{site.intro}{site.introStrong && <> <strong>{site.introStrong}</strong></>}</p>
          <div className="btns">
            <a className="btn btn-orange" href="/contact/" data-demo data-cta="hero_book">Book a demo <ArrowIcon size={18} /></a>
            <Link className="btn btn-line" href="/#demo" data-cta="hero_watch"><PlayIcon size={16} color="currentColor" /> Watch 3-min demo</Link>
          </div>
          <ul className="trust" aria-label="Why teams trust OpsLifter">
            {site.trust.map((x) => <li key={x}><Icon name="checkCircle" size={16} />{x}</li>)}
          </ul>
          <PartnerBadge where="hero" />
        </div>

        <div className="hero-ui">
          <LazyDemo />
        </div>
      </div>

      <ClientLogos />
    </section>
  );
}
