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

export default function WorksWith() {
  return (
    <section className="section ww-sec" id="works-with">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">{d.eyebrow}</p>
          <h2>{d.title} <span className="accent">{d.accent}</span></h2>
          <p className="intro">{d.intro}</p>
        </div>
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
