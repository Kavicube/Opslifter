// All mock data for the interactive hero demo. Sample data only, no real people or systems.
export const USER = { name: 'Alex Morgan', initials: 'AM' };
export const AGENT = { name: 'Jordan Lee', initials: 'JL' };
export const INCIDENT = 'INC0075301';
export const QUERY = "I'm facing issues with my RSA authentication";

export const PAST_CHATS = ['Outlook keeps asking for my password', 'Request: second monitor', 'VPN drops every hour'];

export const SELF_HELP_STEPS = [
  ['Close and reopen your authenticator app.', 'Fully close it on your phone, then open it again and retry sign-in.'],
  ['Restart your phone and check its clock.', 'Wait 10 seconds before turning it back on. The time must be set automatically.'],
  ['Sign out of the authenticator and back in.', 'This refreshes your token credentials.'],
];
export const SOURCE_INCIDENTS = ['INC6407630', 'INC6384322'];

// Quick prompts for the chat box, with the simulated AI reply for each.
export const SAMPLE_PROMPTS = [
  { q: 'Outlook won’t open', a: 'Outlook often hangs on a corrupt add-in. Try starting it in safe mode (hold Ctrl while opening). That fixed 8 of 10 similar incidents last month.' },
  { q: 'Reset my password', a: 'I can do that. You’ll get a reset link on your registered phone; it expires in 15 minutes. Want me to send it?' },
  { q: 'I need a new laptop', a: 'I found the “Standard laptop” catalog item and filled in your details. Pick a model and I’ll submit the request for approval.' },
];
export const FALLBACK_REPLY = 'Thanks. I searched similar resolved incidents and approved SOPs. Here’s the most likely fix — and if it doesn’t work, I can prepare a prefilled incident for you.';

export const PRIORITIES = ['P1 - Critical', 'P2 - High', 'P3 - Moderate', 'P4 - Low'];
export const GROUPS = ['IAM Support', 'Global Helpdesk - Tier 2', 'Infosec-Engineering'];

export const TICKET_FIELDS = {
  short: 'RSA Authentication Failure',
  category: 'Identity & Access',
  subcategory: 'RSA Token',
  urgency: '2 - Medium',
  description: 'User cannot sign in with RSA SecurID: passcode rejected since this morning. Self-help tried: app restart, phone restart, sign out/in — not resolved. Device: iPhone, clock set automatically.',
};
export const HANDOFF = [
  'Passcode rejected on sign-in since 08:10',
  'Tried 3 self-help steps from INC6407630 and INC6384322',
  'No other open incident for this user',
  'Impact: one user, can’t reach VPN',
];

export const SIMILAR = [
  { id: 'INC6407630', note: 'Token clock drift after phone update — resync fixed it', match: 92 },
  { id: 'INC6384322', note: 'Soft-token seed out of sync — seed reset', match: 88 },
  { id: 'INC6311090', note: 'AD account locked after failed passcodes', match: 61 },
];
export const ROOT_CAUSE = { text: 'Soft-token out of sync with the RSA server (clock drift)', confidence: 87 };

export const SOP = {
  id: 'SOP-104', title: 'RSA Token Resync & PIN Reset', match: 95,
  why: 'Matches the symptoms (passcode rejected, recent phone change) and fixed 12 of 13 similar incidents.',
  others: [['SOP-117', 'Re-register RSA SecurID on a new device', 78], ['SOP-052', 'Unlock an Active Directory account', 61]],
};
export const CHECKS = [
  { title: 'Verify AD account lock status', log: ['ldap query sAMAccountName=amorgan', 'lockoutTime=0 · badPwdCount=2', 'Account active, not locked'] },
  { title: 'Check RSA server sync state', log: ['GET /rsa/am/v1/tokens/000412887', 'token drift = +184s (limit 60s)', 'Token out of sync'] },
  { title: 'Trigger soft-token resync', log: ['POST /tokens/000412887/resync', 'next-code window matched', 'Resync complete · drift 0s'] },
];
export const GATE = 'Reset token seed & notify end user';

export const CHANGES = [
  ['RSA token 000412887', 'Seed', 'Reset'],
  [INCIDENT, 'State', 'In progress → Resolved'],
  [INCIDENT, 'Resolution notes', 'Written by AI'],
  ['Alex Morgan', 'Notification', 'Email with new token steps'],
];

export const pad = (n) => String(n).padStart(2, '0');
export const clock = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
