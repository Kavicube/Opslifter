// /security/ — how OpsLifter keeps people, data and changes safe. Uses only what the product does today.
import SectionHead from '@/components/SectionHead';
import { Icon } from '@/components/Icons';

export const metadata = {
  title: 'Security',
  description: 'OpsLifter runs in your environment with SSO, role-based access, PII masking, human approval, audit logs and undo on every record change.',
  alternates: { canonical: '/security/' },
};

const ITEMS = [
  ['cloud', 'Runs in your environment', 'Deploy OpsLifter in your AWS, Azure or Google Cloud account, or on-prem. Your data stays in your infrastructure.'],
  ['lock', 'Single sign-on', 'People sign in with your company account. Their role comes with them.'],
  ['user', 'Role-based access', 'The AI only gets data through the OpsLifter API, which checks what each role may see.'],
  ['mask', 'PII masking', 'Personal data is masked before any AI model sees it.'],
  ['check', 'Human approval', 'Every change is drafted, shown with what was found and why, and applied only after a person approves it.'],
  ['list', 'Audit log', 'Chats, approvals and every change are logged.'],
  ['undo', 'Undo', 'Every change made through OpsLifter is listed. Record changes can be undone in 1 click; actions like a sent email or a password reset can\'t, so they always need approval first.'],
  ['layers', 'Model-agnostic', 'Use Google Gemini, Anthropic Claude, OpenAI GPT, Amazon Bedrock, Azure AI or a private model. Switch by configuration, not code.'],
];

export default function SecurityPage() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead as="h1" eyebrow="Security" title="Your data, your rules." accent="Every change approved."
          intro="How OpsLifter keeps people, data and changes in ServiceNow safe." />
        <div className="grid g4">
          {ITEMS.map(([icon, t, d]) => (
            <div className="card" key={t}><span className="ic"><Icon name={icon} size={22} /></span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
        <p className="deliver-note">Need your security team to review OpsLifter? <a href="/contact/" data-demo data-cta="security_book">Book a call</a> and we&apos;ll walk them through it.</p>
      </div>
    </section>
  );
}
