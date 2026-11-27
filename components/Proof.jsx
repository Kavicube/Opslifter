// Proof & trust blocks. Each one is driven by data/proof.json and renders NOTHING while its data is empty.
// The only dev preview left: pilot metrics with an empty value show their "placeholder" number
// (e.g. XX%) in `npm run dev` (SHOW_PLACEHOLDERS in lib/config.js). Production builds never ship it.
//   PartnerBadge   proof.partnerBadge   { src, href, alt, width, height }   ServiceNow Partner / Store badge
//   ClientLogos    proof.logos          [{ name, src, width, height }]      4–6 client logos, grayscale
//   CustomerQuote  proof.quote          { text, name, role, company, photo, caseStudyUrl }
//   PilotMetrics   proof.pilotMetrics   [{ icon, value, label }]            3–4 real pilot results
import { proof } from '@/lib/content';
import { SHOW_PLACEHOLDERS } from '@/lib/config';
import { ArrowIcon, Icon } from './Icons';

/* ---------- ServiceNow Partner / Store badge (hero trust row + footer) ---------- */
export function PartnerBadge({ where }) {
  const b = proof.partnerBadge;
  if (b?.src) {
    const img = <img src={b.src} alt={b.alt || 'ServiceNow partner'} width={b.width || 120} height={b.height || 36} loading={where === 'hero' ? 'eager' : 'lazy'} />;
    return <span className={`partner partner-${where}`}>{b.href ? <a href={b.href} rel="noopener" target="_blank">{img}</a> : img}</span>;
  }
  // TODO(asset): official ServiceNow Partner or ServiceNow Store badge → proof.partnerBadge.src (+ href to the listing).
  // No placeholder here (removed on request): the slot stays empty until the real badge is added.
  return null;
}

/* ---------- Client logo row (under the hero) ---------- */
export function ClientLogos() {
  // TODO(content): real client logos (with written permission) → proof.logos.
  // No placeholder row (removed on request): hidden until real logos are added.
  const logos = (proof.logos || []).filter((l) => l?.src).slice(0, 6);
  if (!logos.length) return null;
  return (
    <div className="wrap logos">
      <p>Trusted by</p>
      <ul>
        {logos.map((l) => <li key={l.name}><img src={l.src} alt={l.name} width={l.width || 120} height={l.height || 28} loading="lazy" /></li>)}
      </ul>
    </div>
  );
}

/* ---------- Customer quote / case study ---------- */
export function CustomerQuote() {
  // TODO(content): an approved customer quote → proof.quote.
  // No placeholder card (removed on request): hidden until a real quote is added.
  const d = proof.quote?.text ? proof.quote : null;
  // Until a real quote exists, show the pilot snapshot: real pilot numbers in our own words, no invented speaker.
  if (!d) {
    const s = proof.pilotSnapshot;
    if (!s?.text) return null;
    return (
      <div className="quote snapshot">
        <span className="q-av snap-ic" aria-hidden="true"><Icon name="chart" size={22} /></span>
        <div>
          <p className="snap-k">{s.title}</p>
          <p className="snap-t">{s.text}</p>
        </div>
      </div>
    );
  }
  return (
    <figure className="quote">
      {d.photo
        ? <img className="q-av" src={d.photo} alt="" width="48" height="48" loading="lazy" />
        : <span className="q-av snap-ic" aria-hidden="true"><Icon name="chat" size={22} /></span>}
      <div>
        <blockquote>“{d.text}”</blockquote>
        <figcaption>{[d.name, d.role || d.title, d.company].filter(Boolean).join(' · ')}</figcaption>
        {d.caseStudyUrl && <a className="q-link" href={d.caseStudyUrl}>Read the case study <ArrowIcon size={14} /></a>}
      </div>
    </figure>
  );
}

/* ---------- Pilot results (next to the product facts) ---------- */
export function PilotMetrics() {
  const real = (proof.pilotMetrics || []).filter((m) => String(m.value ?? '').trim()).slice(0, 4);
  if (!real.length && !SHOW_PLACEHOLDERS) return null;
  // TODO(content): 3–4 real pilot numbers → proof.pilotMetrics[].value
  const items = real.length ? real : (proof.pilotMetrics || []).slice(0, 4).map((m) => ({ ...m, value: m.placeholder || 'XX', ph: true }));
  return (
    <div className="pilot">
      <p className="pilot-k">Pilot results</p>
      <ul className={`facts pilot-${items.length}`}>
        {items.map((m) => (
          <li className="fact" key={m.label}>
            <b>{m.value}</b><span>{m.label}</span>
          </li>
        ))}
      </ul>
      {real.length > 0 && proof.pilotNote && <p className="pilot-note">{proof.pilotNote}</p>}
    </div>
  );
}
