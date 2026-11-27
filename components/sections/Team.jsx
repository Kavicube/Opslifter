// Proof & trust: who builds and stands behind OpsLifter. Facts are from cubesimple.com.
import SectionHead from '../SectionHead';
import { Icon, ArrowIcon } from '../Icons';
import { site } from '@/lib/content';

const POINTS = [
  ['layers', 'ServiceNow is our core work', 'CubeSimple is an AI-native ServiceNow partner: consulting and implementation, reselling, and running ServiceNow as a service provider.'],
  ['spark', 'We build AI products, not just projects', 'OpsLifter sits alongside Ops Assist AI, our product for asking your data anything across your platforms.'],
  ['headset', 'Telecom service desks', 'Built with know-how from telecom (ILEC and broadband) IT operations, where volume and uptime matter most.'],
  ['hand', 'Hand it over, or we run it', 'Every setup includes developer training and full code ownership. Prefer not to run it? CubeSimple can, as your ServiceNow partner.'],
];

export default function Team() {
  return (
    <section className="section" id="team">
      <div className="wrap">
        <SectionHead eyebrow="Who builds it" title="Built by CubeSimple," accent="simplified to scale."
          intro="The team behind OpsLifter works on ServiceNow every day." />
        <div className="grid g4">
          {POINTS.map(([icon, t, d]) => (
            <div className="card" key={t}><span className="ic"><Icon name={icon} size={22} /></span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
        <p className="deliver-note"><a href={site.companyUrl}>About CubeSimple <ArrowIcon size={14} /></a> &nbsp;·&nbsp; <a href={site.linkedin} rel="noopener" target="_blank">CubeSimple on LinkedIn</a></p>
      </div>
    </section>
  );
}
