// "How we deliver": 5 steps from kickoff to value. Edit the STEPS list to change the text.

const STEPS = [
  ['Discover', 'Map your ServiceNow landscape and ITSM/ITOM pain points; pick high-impact use cases.'],
  ['Deploy', 'OpsLifter in your environment (AWS, Azure, GCP or on-prem) with PII masking and role-based access from day one.'],
  ['Activate', '25 ready-made AI agents tuned to your workflows; every change reviewed and approved before it’s applied.'],
  ['Go Live', 'Pilot in weeks 1–4 on one service area. Phase 1 live by week 8, fully live by week 12.'],
  ['Own It', 'Developer training and full code ownership; add modules and integrations as you grow.'],
];

export default function Delivery() {
  return (
    <section className="section" id="delivery">
      <div className="wrap">
        {/* No heading here: the /how-we-deliver/ page title (PageHead) introduces this section. */}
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
