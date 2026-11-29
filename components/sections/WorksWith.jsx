// "Works with": OpsLifter as a hub inside ServiceNow, with four groups of tools around it
// (Ask from · Works in · Runs on · Thinks with). Dashed lines connect each group to the hub.
// On phones the hub sits on top and the groups stack. Content: data/worksWith.json.
import d from '@/data/worksWith.json';
import { Icon } from '../Icons';
import Logo from '../Logo';

function Mark({ it }) {
  if (it.logo) return <img src={it.logo} alt="" width="34" height="34" loading="lazy" />;
  return (
    <span className="ww-fb" style={{ background: it.color }} aria-hidden="true">
      {it.icon ? <Icon name={it.icon} size={20} /> : it.fallback}
    </span>
  );
}

// Phones (screen < 1024px): the same tools as logos circling the hub ("orbit"), with 4 small group cards below.
// Positions are worked out here: first ring of 7, outer ring with the rest.
function Orbit() {
  // one circle per logo: Amazon Bedrock / Azure AI share the AWS / Azure logo, so they are not repeated here
  const seen = new Set();
  const items = d.groups.flatMap((g) => g.items).filter((it) => { const k = it.logo || it.name; if (seen.has(k)) return false; seen.add(k); return true; });
  const inner = items.slice(0, 7), outer = items.slice(7);
  const place = (list, r, turn) => list.map((it, k) => {
    const a = -Math.PI / 2 + (2 * Math.PI * k) / list.length + turn;
    return { it, x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) };
  });
  const dots = [...place(inner, 31, 0), ...place(outer, 45, 0.2)];
  return (
    <div className="ww-orbit">
      <div className="ww-orb-ring">
        <span className="ww-orb-r r1" /><span className="ww-orb-r r2" />
        <div className="ww-orb-core"><Logo loading="lazy" /><span>{d.hub}</span></div>
        {dots.map(({ it, x, y }) => (
          <span key={it.name} className="ww-orb-dot" style={{ left: `${x}%`, top: `${y}%` }} title={it.name}><Mark it={it} /></span>
        ))}
      </div>
      <ul className="ww-orb-legend">
        {d.groups.map((g) => (
          <li key={g.title}><p><Icon name={g.icon} size={16} /><b>{g.title}</b></p><span>{g.items.map((i) => i.name).join(' · ')}</span></li>
        ))}
      </ul>
    </div>
  );
}

export default function WorksWith() {
  return (
    <section className="section ww-sec" id="works-with">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2>{d.title} <span className="accent">{d.accent}</span></h2>
          <p className="intro">{d.intro}</p>
        </div>
        <Orbit />
        <div className="ww-hub">
          <svg className="ww-lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M330 140 C 420 140, 430 230, 450 250" /><path d="M670 140 C 580 140, 570 230, 550 250" />
            <path d="M330 460 C 420 460, 430 370, 450 350" /><path d="M670 460 C 580 460, 570 370, 550 350" />
          </svg>
          <div className="ww-core">
            <Logo loading="lazy" />
            <span>{d.hub}</span>
          </div>
          {d.groups.map((g, i) => (
            <div key={g.title} className={`ww-grp g${i}`}>
              <p className="ww-gh"><Icon name={g.icon} size={22} /><b>{g.title}</b><span>{g.sub}</span></p>
              <ul>
                {g.items.map((it) => (
                  <li key={it.name}><Mark it={it} /><span>{it.name}</span>{it.tag && <em>{it.tag}</em>}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
