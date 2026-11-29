// Content for the animated architecture diagram (components/sections/Architecture.jsx).
// Edit the boxes, links and stories here; the component only renders and animates them.
// Sample story, no real data: Emma (employee), Frank (fulfiller), Adham (Platform Owner) are invented names.

// Columns of the diagram, left → right (desktop) / top → bottom (phones). `n` ids are used by links and stories.
export const COLUMNS = [
  {
    id: 'users', title: 'Users & channels',
    foot: 'ServiceNow portal & service desk · Microsoft Teams · Slack',
    nodes: [
      { n: 'emp', icon: 'user', h: 'Employees', t: 'Employee Center, Teams, Slack' },
      { n: 'ful', icon: 'headset', h: 'Fulfillers', t: 'Agent workspace: investigate, run SOPs, resolve' },
      { n: 'own', icon: 'cog', h: 'Platform Owners', t: 'Pick the model, set approval rules, curate SOPs' },
    ],
  },
  {
    id: 'platform', title: 'OpsLifter platform · API',
    nodes: [
      { n: 'sso', icon: 'lock', h: 'Sign-in & SSO', t: 'Your company account, carried into OpsLifter' },
      { n: 'rbac', icon: 'user', h: 'Role-based access', t: 'Each role sees only what it may' },
      { n: 'conn', icon: 'plug', h: 'Connectors', chips: [['Incidents', 'Incidents'], ['Requests', 'Requests'], ['Changes', 'Changes'], ['CMDB', 'CMDB'], ['KB', 'Knowledge & SOPs'], ['Catalog', 'Catalog']] },
      { n: 'audit', icon: 'list', h: 'History & audit', t: 'Chats, approvals, every change logged' },
    ],
  },
  {
    id: 'engine', title: 'OpsLifter AI engine', engine: true,
    nodes: [
      { n: 'master', icon: 'route', h: 'Master Agent', t: 'Understands each request, plans the steps, routes it to the right specialist', lead: true },
      { n: 'spec', icon: 'spark', h: 'Specialist agents', t: '25 ready-made agents for ITSM and ITOM', chips: [['Triage', 'Triage'], ['KS', 'Knowledge & SOPs'], ['Draft', 'Ticket drafting'], ['Fulfil', 'Request fulfilment'], ['Ops', 'Ops & events'], ['QA', 'Data Q&A']] },
      { n: 'pii', icon: 'mask', h: 'PII masking', t: 'Personal data is masked before any model sees it' },
      { n: 'appr', icon: 'check', h: 'Review & approval', t: 'Every change is drafted, reviewed and approved by a person', approve: true },
    ],
  },
  {
    id: 'right', stack: [
      {
        id: 'llm', title: 'Your choice of LLM · Gemini default',
        nodes: [{ n: 'llm', models: true }],
      },
      {
        id: 'systems', title: 'Your systems',
        nodes: [
          { n: 'snow', icon: 'layers', h: 'ServiceNow', t: 'Scoped app · ITSM · ITOM' },
          { n: 'dept', icon: 'briefcase', h: 'HR, Finance & more', t: 'Facilities, Procurement, Legal · Jira and other ITSM' },
        ],
      },
    ],
  },
];

// Model logos: public/brand/ai/*.svg (Simple Icons, CC0). Trademarks of Google, Anthropic and OpenAI. Bedrock and Azure AI reuse the cloud logos below.
export const MODELS = [
  { m: 'gemini', label: 'Google Gemini', logo: '/brand/ai/gemini.svg' },
  { m: 'claude', label: 'Anthropic Claude', logo: '/brand/ai/claude.svg' },
  { m: 'gpt', label: 'OpenAI GPT', logo: '/brand/ai/openai.svg' },
  { m: 'bedrock', label: 'Amazon Bedrock', logo: '/brand/cloud/aws.svg' },
  { m: 'azure', label: 'Azure AI', logo: '/brand/cloud/azure.svg' },
  { m: 'priv', label: 'Private / open models', icon: 'server' },
];

export const GUARDRAILS = [['sso', 'lock', 'SSO'], ['rbac', 'user', 'Role-based access'], ['pii', 'mask', 'PII masking'], ['appr', 'check', 'Human approval'], ['audit', 'list', 'Audit log'], ['undo', 'undo', 'Undo']];

// Cloud logos: public/brand/cloud/*.svg (gilbarbara/logos, CC0). Trademarks of Amazon, Microsoft and Google.
export const CLOUDS = [['AWS', '/brand/cloud/aws.svg'], ['Microsoft Azure', '/brand/cloud/azure.svg'], ['Google Cloud', '/brand/cloud/google-cloud.svg'], ['On-prem', null]];

// Always-on links between boxes (the faint flowing wires). Third value = approval link (green).
export const LINKS = [
  ['emp', 'sso'], ['ful', 'sso'], ['own', 'rbac'], ['sso', 'rbac'], ['rbac', 'master'], ['master', 'spec'], ['spec', 'pii'],
  ['pii', 'llm'], ['spec', 'conn'], ['conn', 'snow'], ['appr', 'snow', 1], ['appr', 'audit', 1], ['llm', 'appr'], ['conn', 'dept'], ['master', 'appr', 1],
];

// Which of the 4 stages each box belongs to.
export const STAGE_OF = { emp: 'ask', ful: 'ask', own: 'ask', sso: 'secure', rbac: 'secure', conn: 'secure', audit: 'secure', master: 'think', spec: 'think', pii: 'think', appr: 'think', llm: 'act', snow: 'act', dept: 'act' };
export const STAGES = [
  ['ask', 'Ask', 'Plain words, any channel'],
  ['secure', 'Secure & connect', 'SSO, roles, your ServiceNow data'],
  ['think', 'Think & approve', 'Agents plan, mask, a person approves'],
  ['act', 'Act', 'Your model answers, ServiceNow updated'],
];
export const OUTCOMES = ['Fewer tickets', 'Faster fixes', 'Full control'];

// Stories. n = box · t/s = caption · c = chips to light · g = guardrails to light · say = speech bubble
// green = approval step · m = model to select.
export const STORIES = [
  {
    id: 'employee', label: 'Employee asks', short: 'Employee',
    steps: [
      { n: 'emp', t: 'Emma asks in plain words', s: 'In the Employee Center, Teams or Slack — no forms', say: '“I can’t sign in with RSA.”' },
      { n: 'sso', t: 'She is signed in with her company account', s: 'SSO — no new password', g: ['sso'] },
      { n: 'rbac', t: 'OpsLifter checks what she may see', s: 'Role-based access', g: ['rbac'] },
      { n: 'master', t: 'Master Agent understands and plans', s: '“Sign-in issue → find proven fixes first”' },
      { n: 'spec', t: 'Knowledge & SOPs agent takes it', s: '1 of 25 ready-made agents', c: ['KS'] },
      { n: 'conn', t: 'Reads your ServiceNow history', s: 'Resolved incidents + approved SOPs', c: ['Incidents', 'KB'] },
      { n: 'pii', t: 'Personal data is masked', s: 'Names, emails, IDs hidden before the model sees anything', g: ['pii'] },
      { n: 'llm', t: 'Your chosen model writes the answer', s: 'Gemini by default — your choice' },
      { n: 'emp', t: 'Emma gets 3 safe steps — fixed, no ticket', s: 'If it fails, OpsLifter drafts the ticket for her', say: '“3 people fixed this last week. Try these steps…”', green: true },
      { n: 'audit', t: 'Everything is logged', s: 'Chat + sources in History & audit', g: ['audit'] },
    ],
  },
  {
    id: 'fulfiller', label: 'Fulfiller resolves', short: 'Fulfiller',
    steps: [
      { n: 'ful', t: 'Frank opens the ticket', s: 'Agent workspace · INC0075301 · RSA sign-in', say: '“What’s the fix?”' },
      { n: 'sso', t: 'Signed in, role checked', s: 'SSO + role-based access', g: ['sso', 'rbac'] },
      { n: 'master', t: 'Master Agent plans the work', s: 'Investigate → pick SOP → run → approve' },
      { n: 'spec', t: 'Triage + SOP agents investigate', s: 'Already done before Frank reads it', c: ['Triage', 'KS'] },
      { n: 'conn', t: 'Pulls incident, CMDB and SOP library', s: 'From your ServiceNow', c: ['Incidents', 'CMDB', 'KB'] },
      { n: 'pii', t: 'Personal data masked', s: 'Before any model call', g: ['pii'] },
      { n: 'llm', t: 'Model ranks the best SOP — with the reason', s: '“Reset RSA token · 94% match”' },
      { n: 'appr', t: 'Frank reviews and approves', s: 'Sees what will change and why — nothing happens without his OK', say: '“Approve step 3: reset token.”', green: true, g: ['appr'] },
      { n: 'snow', t: 'ServiceNow is updated', s: 'Token reset · incident resolved · notes written', green: true },
      { n: 'audit', t: 'Logged — and undo is one click away', s: 'Every change listed with undo', g: ['audit', 'undo'] },
    ],
  },
  {
    id: 'owner', label: 'Platform Owner sets up', short: 'Owner',
    steps: [
      { n: 'own', t: 'Adham runs the platform', s: 'Platform Owner', say: '“Use Claude for HR.”' },
      { n: 'rbac', t: 'Admin role verified', s: 'Only Platform Owners can change settings', g: ['sso', 'rbac'] },
      { n: 'llm', t: 'She picks the model per department', s: 'IT: Gemini · HR: Claude · switch any time', m: 'claude' },
      { n: 'appr', t: 'She sets approval rules', s: 'Who approves what — by role and risk', green: true, g: ['appr'] },
      { n: 'conn', t: 'She curates the SOP library', s: 'Approved SOPs only', c: ['KB', 'Catalog'] },
      { n: 'dept', t: 'She turns on HR, Finance & more', s: 'Same AI, same guardrails, new service desks' },
      { n: 'audit', t: 'Every setting change is logged', s: 'Audit trail + undo', g: ['audit', 'undo'] },
    ],
  },
];
