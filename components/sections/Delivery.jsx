// "How we deliver": 5 steps from kickoff to value. Edit the STEPS list to change the text.
import SectionHead from '../SectionHead';

const STEPS = [
  ['Discover', 'Map your ServiceNow landscape and ITSM/ITOM pain points; pick high-impact use cases.'],
  ['Deploy', 'OpsLifter in your environment (AWS, Azure, GCP or on-prem) with PII masking and role-based access from day one.'],
  ['Activate', '25 ready-made AI agents tuned to your workflows; every change reviewed and approved before it’s applied.'],
  ['Go Live', 'Start with a 4-week pilot, measure results, scale across teams.'],
  ['Own It', 'Developer training and full code ownership; add modules and integrations as you grow.'],
];

export default function Delivery() {
  return (
    <section className="section" id="delivery">
      <div className="wrap">
        <SectionHead eyebrow="How we deliver" title="From kickoff" accent="to value in weeks."
          right={<a className="btn btn-orange btn-sm" href="/contact/" data-demo data-cta="delivery_book">Book a demo</a>} />
        <div className="steps steps-5">
          {STEPS.map(([title, text], i) => (
            <div className="step" key={title}>
              <span className="bar" aria-hidden="true" style={{ opacity: 1 - i * 0.15 }} />
              <span className="phase">Step 0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
