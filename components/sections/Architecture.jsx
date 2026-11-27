// Architecture diagram: channels → OpsLifter platform (API) → AI engine (Master Agent + specialists,
// PII masking, review & approval) → switchable AI models and your systems. Runs on AWS / Azure / GCP / on-prem.
// Edit the lists below to change the boxes.
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';
import { proof } from '@/lib/content';

const USERS = [
  ['user', 'Employees', 'Employee portal: get help, raise and track tickets'],
  ['headset', 'Fulfillers', 'Agent workspace: investigate, run SOPs, resolve'],
  ['cog', 'Platform Owners', 'Pick the model, set approval rules, curate SOPs'],
];

const PLATFORM = [
  ['lock', 'Sign-in & SSO', 'Your company account, carried into OpsLifter'],
  ['user', 'Role-based access', 'Each role sees only what it may'],
];
const CONNECTORS = ['Incidents', 'Requests', 'Changes', 'CMDB', 'Knowledge & SOPs', 'Catalog'];

const SPECIALISTS = ['Triage', 'Knowledge & SOPs', 'Ticket drafting', 'Request fulfilment', 'Ops & events', 'Data Q&A'];

// Model logos: public/brand/ai/*.svg, from Simple Icons (CC0). The marks are trademarks of Google,
// Anthropic and OpenAI, shown only to name the models OpsLifter works with. Check each brand's
// guidelines before changing colours or shapes.
const MODELS = [
  [{ logo: '/brand/ai/gemini.svg' }, 'Google Gemini'],
  [{ logo: '/brand/ai/claude.svg' }, 'Anthropic Claude'],
  [{ logo: '/brand/ai/openai.svg' }, 'OpenAI GPT'],
  ['server', 'Private / open models'],
];
// ServiceNow rows show the official ServiceNow logo once it is set in data/proof.json (servicenowLogo.src);
// until then they keep a line icon. TODO(asset): add the official ServiceNow logo (it is not in Simple Icons).
// Jira logo: public/brand/jira.svg, from Simple Icons (CC0); trademark of Atlassian.
const sn = (fallback) => (proof.servicenowLogo?.src ? { logo: proof.servicenowLogo.src } : fallback);
const SYSTEMS = [
  [sn('layers'), 'ServiceNow scoped app'],
  [sn('ticket'), 'ServiceNow ITSM'],
  [sn('cog'), 'ServiceNow ITOM'],
  [{ logo: '/brand/jira.svg' }, 'Jira and other ITSM tools (custom integration)'],
  ['briefcase', 'HR, Finance, Facilities, Procurement, Legal'],
];

// Small icon + label row, same icon tile as the boxes in the other columns.
// `icon` is a line-icon name, or { logo: '/path.svg' } for a brand logo.
const Pill = ({ icon, children }) => (
  <div className="ad-pill">
    <span className="ad-ic">{icon?.logo ? <img src={icon.logo} alt="" width="16" height="16" loading="lazy" /> : <Icon name={icon} size={16} />}</span>
    {children}
  </div>
);

// Cloud logos: public/brand/cloud/*.svg from the gilbarbara/logos set (CC0). The marks are trademarks of
// Amazon, Microsoft and Google, shown only to name the clouds OpsLifter runs on (tracker #31).
const CLOUDS = [['AWS', '/brand/cloud/aws.svg'], ['Microsoft Azure', '/brand/cloud/azure.svg'], ['Google Cloud', '/brand/cloud/google-cloud.svg'], ['On-prem', null]];

const Link2 = () => (
  <span className="ad-link" aria-hidden="true">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4" /></svg>
  </span>
);

const Box = ({ h, t, icon }) => (
  <div className="ad-box">{icon && <span className="ad-ic"><Icon name={icon} size={16} /></span>}<b>{h}</b>{t && <span>{t}</span>}</div>
);

const SECURITY = [['lock', 'SSO'], ['user', 'Role-based access'], ['mask', 'PII masking'], ['check', 'Human approval'], ['list', 'Audit log'], ['undo', 'Undo']];

export default function Architecture() {
  return (
    <section className="section" id="architecture">
      <div className="wrap">
        <SectionHead eyebrow="Architecture" title="Plugs into" accent="your ServiceNow."
          intro="A Master Agent routes each request to a specialist agent. Personal data is masked, and every change waits for a person's approval." />

        <div className="ad" role="img" aria-label="OpsLifter architecture: users and channels connect to the OpsLifter platform, which connects to the AI engine (Master Agent, specialist agents, PII masking, review and approval). The engine uses switchable AI models and reads and writes your ServiceNow through connectors. Runs on AWS, Azure, Google Cloud or on-prem.">
          <div className="ad-col">
            <p className="ad-k">Users &amp; channels</p>
            {USERS.map(([i, h, t]) => <Box key={h} icon={i} h={h} t={t} />)}
            <p className="ad-note">ServiceNow portal and service desk · Microsoft Teams · Slack</p>
          </div>

          <Link2 />

          <div className="ad-col">
            <p className="ad-k">OpsLifter platform · API</p>
            {PLATFORM.map(([i, h, t]) => <Box key={h} icon={i} h={h} t={t} />)}
            <div className="ad-box"><span className="ad-ic"><Icon name="plug" size={16} /></span><b>Connectors</b>
              <div className="ad-chips">{CONNECTORS.map((c) => <i key={c}>{c}</i>)}</div>
            </div>
            <Box icon="list" h="History & audit" t="Chats, approvals, every change logged" />
          </div>

          <Link2 />

          <div className="ad-col ad-engine">
            <p className="ad-k">OpsLifter AI engine</p>
            <div className="ad-box ad-master"><span className="ad-ic"><Icon name="route" size={16} /></span><b>Master Agent</b><span>Understands each request, plans the steps and routes it to the right specialist</span></div>
            <div className="ad-box"><span className="ad-ic"><Icon name="spark" size={16} /></span><b>Specialist agents</b><span>25 ready-made agents for ITSM and ITOM</span>
              <div className="ad-chips">{SPECIALISTS.map((c) => <i key={c}>{c}</i>)}</div>
            </div>
            <Box icon="mask" h="PII masking" t="Personal data is masked before any model sees it" />
            <Box icon="check" h="Review & approval" t="Every change is drafted, reviewed and approved by a person before it is applied" />
          </div>

          <Link2 />

          <div className="ad-col ad-right">
            <div className="ad-group">
              <p className="ad-k">Your choice of LLM · Gemini default</p>
              {MODELS.map(([i, m]) => <Pill key={m} icon={i}>{m}</Pill>)}
            </div>
            <div className="ad-group">
              <div className="ad-k-row">
                <p className="ad-k">Your systems</p>
                {/* ServiceNow logo slot. TODO(asset): set proof.servicenowLogo = { src, alt } in data/proof.json to the
                    official ServiceNow logo (per ServiceNow brand guidelines). Hidden until then. No Google-only logo. */}
                {proof.servicenowLogo?.src && <img className="ad-logo" src={proof.servicenowLogo.src} alt={proof.servicenowLogo.alt || 'ServiceNow'} height="20" loading="lazy" />}
              </div>
              {SYSTEMS.map(([i, m]) => <Pill key={m} icon={i}>{m}</Pill>)}
            </div>
          </div>

          <ul className="ad-sec" aria-label="Security built in">
            {SECURITY.map(([i, l]) => <li key={l}><Icon name={i} size={16} />{l}</li>)}
          </ul>
          <div className="ad-env">
            <strong>Runs in your environment</strong>
            {CLOUDS.map(([c, logo]) => <span key={c} className="tag cloud-tag">{logo ? <img src={logo} alt="" height="16" loading="lazy" /> : <Icon name="server" size={14} />}{c}</span>)}
            <small>Your infrastructure, your data. Model-agnostic: switch models by configuration, not code.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
