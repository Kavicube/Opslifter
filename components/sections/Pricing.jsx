// Pricing (home page, right after the savings calculator): 3 simple cards — 4-week pilot · Cloud · On-prem —
// then one line of what every setup includes, plus add-ons. Content: data/pricing.json.
// Every button carries its plan (/contact/?plan=…) so the request says which option the visitor picked.
import pricing from '@/data/pricing.json';
import { Icon } from '../Icons';

export default function Pricing() {
  const { plans, includes, addons, pilot } = pricing;
  const icons = { cloud: 'cloud', onprem: 'server' };
  return (
    <section className="section price-sec" id="pricing">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Price</p>
          <h2>Pay once. <span className="accent">Own the code.</span></h2>
          <p className="intro">One-time setup. Start small with a 4-week pilot. Running costs (AI model fees and hosting) are paid monthly to your cloud and AI provider.</p>
        </div>
        <div className="pc-grid">
          <div className="pc-card">
            <p className="pc-name"><Icon name="flag" size={20} />4-week pilot</p>
            {/* TODO(content): set pilot.price in data/pricing.json (e.g. "$X fixed fee"). Shows "Price on request" (smaller) while empty. */}
            {pilot?.price ? <p className="pc-price">{pilot.price}</p> : <p className="pc-price pc-ask">Price on request</p>}
            <p className="pc-per">4 weeks · one service area · real tickets</p>
            <p className="pc-sum">See your own results before you buy.</p>
            <a className="btn btn-line" href="/contact/?plan=pilot" data-demo data-cta="pricing_pilot">Start a pilot</a>
          </div>
          {plans.map((p) => (
            <div className={`pc-card${p.featured ? ' featured' : ''}`} key={p.name}>
              <p className="pc-name"><Icon name={icons[p.plan] || 'layers'} size={20} />{p.name}{p.featured && p.badge && <span className="pc-badge">{p.badge}</span>}</p>
              <p className="pc-price">{p.price}</p>
              <p className="pc-per">{p.per}</p>
              <p className="pc-sum">{p.summary}</p>
              <a className={`btn ${p.featured ? 'btn-orange' : 'btn-line'}`} href={`/contact/?plan=${p.plan}`} data-demo data-cta={`pricing_${p.plan}`}>{p.featured ? 'Book a demo' : 'Talk to us'}</a>
            </div>
          ))}
        </div>
        <ul className="pc-inc">
          {includes.map((i) => <li key={i}><Icon name="check" size={18} stroke={2.6} />{i}</li>)}
          <li className="pc-add">+ <a href={`/contact/?plan=${addons.plan}`} data-demo data-cta="pricing_addons">add-ons quoted</a>: Teams, Slack, more departments</li>
        </ul>
        <p className="pc-where">Cloud or on-prem? <a href="/where-it-runs/" data-cta="pricing_where">See where it runs →</a></p>
      </div>
    </section>
  );
}
