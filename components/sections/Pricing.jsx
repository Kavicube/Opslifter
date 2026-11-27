// Pricing comes from data/pricing.json: two one-time setup plans (cloud / on-prem) + add-ons.
// The featured plan gets a badge and the orange button; the others stay outline.
// Every CTA carries its plan (/contact/?plan=…) so the request says which option the visitor picked.
import SectionHead from '../SectionHead';
import pricing from '@/data/pricing.json';
import { Icon } from '../Icons';

export default function Pricing() {
  const { plans, includes, addons, pilot } = pricing;
  return (
    <section className="section soft" id="pricing">
      <div className="wrap">
        <SectionHead eyebrow="Pricing" title="One-time setup." accent="Yours to keep."
          intro="Pay once to set up OpsLifter in your environment, and own the code." />
        <div className="grid g3 pricing">
          {plans.map((p) => (
            <div className={`card price${p.featured ? ' featured' : ''}`} key={p.name}>
              {p.featured && p.badge && <span className="price-badge">{p.badge}</span>}
              <p className="kicker">{p.tag}</p>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <p className="amount">{p.price} <span>{p.per}</span></p>
              <ul className="ticks">{includes.map((i) => <li key={i}>{i}</li>)}</ul>
              {/* Orange = the one primary action, so the featured plan's button says "Book a demo". */}
              <a className={`btn ${p.featured ? 'btn-orange' : 'btn-line'} btn-sm`} href={`/contact/?plan=${p.plan}`} data-demo data-cta={`pricing_${p.plan}`}>{p.featured ? 'Book a demo' : 'Get a quote'}</a>
            </div>
          ))}
          <div className="card price">
            <p className="kicker">{addons.tag}</p>
            <h3>{addons.name}</h3>
            <p>{addons.summary}</p>
            <p className="amount">Quoted <span>per scope</span></p>
            <ul className="ticks">{addons.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <a className="btn btn-line btn-sm" href={`/contact/?plan=${addons.plan}`} data-demo data-cta="pricing_addons">Get a quote</a>
          </div>
        </div>
        <div className="pilot-strip">
          <span className="ic"><Icon name="calendar" size={20} /></span>
          {/* TODO(content): set pilot.price in data/pricing.json (e.g. "$X fixed fee"). Hidden while empty. */}
          <div><b>Start with a 4-week pilot{pilot?.price ? <span className="pilot-price"> · {pilot.price}</span> : null}</b><span>One service area, real tickets, results reviewed with you before you scale.</span></div>
          <a className="btn btn-line btn-sm" href="/contact/?plan=pilot" data-demo data-cta="pricing_pilot">Start a pilot</a>
        </div>
        <p className="deliver-note">Questions about cost? <a href="/#faq">See the FAQ</a>.</p>
      </div>
    </section>
  );
}
