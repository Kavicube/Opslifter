// Platform Owner persona (review section 17): the third persona, who runs OpsLifter and picks the LLM.
// Copy from OpsLifter_Competitors_and_UX_Review (Nov 2026). The review's "not used to train models" line
// is based on each provider's published business/API terms (checked 27 Nov 2026, tracker item #27).
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';

const PERSONAS = [
  ['user', 'Employee', 'Describe it'],
  ['headset', 'Fulfiller', 'Approve it'],
  ['cog', 'Platform Owner', 'Run it'],
];
const MODELS = [
  [{ logo: '/brand/ai/gemini.svg' }, 'Google Gemini (default)'],
  [{ logo: '/brand/ai/claude.svg' }, 'Anthropic Claude'],
  [{ logo: '/brand/ai/openai.svg' }, 'OpenAI GPT'],
  [{ logo: '/brand/cloud/aws.svg' }, 'Amazon Bedrock'],
  [{ logo: '/brand/cloud/azure.svg' }, 'Azure AI'],
  ['server', 'Self-hosted / on-prem model'],
];
const CARDS = [
  ['route', 'Pick per use case', 'Use one model for self-help, another for ticket drafting or SOP runs.'],
  ['key', 'Bring your own key', 'Plug in the AI contract you already have.'],
  ['cloud', 'Data rules stay yours', 'Choose the cloud, region and tenant. The business AI services of Google, Anthropic, OpenAI, AWS and Microsoft don’t train on your data by default.'],
  ['shield', 'Same guardrails', 'Whatever model you pick, every change is approved and logged, and record changes can be undone.'],
];
const DOES = ['Pick the LLM', 'Set approval rules by role', 'Curate the SOP library', 'Turn departments on', 'Connect Teams / Slack', 'See results: resolved by AI, time saved', 'Audit and undo log'];

export default function PlatformOwner() {
  return (
    <section className="section soft" id="platform-owner">
      <div className="wrap">
        <SectionHead eyebrow="Platform Owner" title="Your AI." accent="Your model."
          intro="The Platform Owner picks which LLM OpsLifter uses, for the whole instance or per department. Switch any time. Approvals, audit and undo stay the same." />
        <ol className="personas" aria-label="Three personas">
          {PERSONAS.map(([icon, who, verb], i) => (
            <li key={who} className={i === 2 ? 'on' : undefined}><span className="ic"><Icon name={icon} size={18} /></span><b>{who}</b><span>{verb}</span></li>
          ))}
        </ol>
        <div className="po-grid">
          <div className="po-models">
            <p className="kicker">Your choice of model</p>
            {MODELS.map(([i, m]) => (
              <div className="ad-pill" key={m}>
                <span className="ad-ic">{i?.logo ? <img src={i.logo} alt="" width="16" height="16" loading="lazy" /> : <Icon name={i} size={16} />}</span>{m}
              </div>
            ))}
            <p className="po-does-h">What the Platform Owner does</p>
            <ul className="dots">{DOES.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="grid g2">
            {CARDS.map(([icon, h, t]) => (
              <div className="card" key={h}><span className="ic"><Icon name={icon} size={22} /></span><h3>{h}</h3><p>{t}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
