// Pick your role: each persona links to the demo or section made for it (play icon on demo links;
// video lengths are not shown here, removed on request; they still show on the demo thumbnails).
import Link from 'next/link';
import SectionHead from '../SectionHead';
import { Icon, ArrowIcon, PlayIcon } from '../Icons';
import { getVideo } from '@/lib/content';

// [icon, kicker, title, text, link label, video slug | section href]
const ROLES = [
  ['user', 'Employees', 'Anyone who needs IT help', 'No forms or categories to learn. Just tell the AI the problem.', 'For employees', 'end-user'],
  ['headset', 'Fulfillers', 'Service desk agents', 'The AI investigates and has the right SOP ready to run.', 'For fulfillers', 'fulfiller'],
  ['chart', 'IT leaders', 'IT & service desk heads', 'Fewer tickets, faster resolution and full control over every change.', 'End-to-end', 'end-to-end'],
  ['cog', 'Platform Owners', 'ServiceNow platform teams', 'AI on the instance you already run: your data, your SOPs, your approval rules, your choice of model.', 'Run it', '/#platform-owner'],
];

export default function WhoWeServe() {
  return (
    <section className="section" id="who-we-serve">
      <div className="wrap">
        <SectionHead eyebrow="Who it's for" title="Pick your" accent="role." />
        <div className="grid g4">
          {ROLES.map(([icon, kicker, title, text, label, target]) => {
            const video = target.startsWith('/') ? null : getVideo(target);
            const href = video ? `/videos/${video.slug}/` : target;
            return (
              <Link className="card role" href={href} key={kicker}>
                <span className="ic"><Icon name={icon} size={22} /></span>
                <p className="kicker">{kicker}</p><h3>{title}</h3><p>{text}</p>
                <span className="more">
                  {video
                    ? <><PlayIcon size={14} color="currentColor" /> {label} <ArrowIcon size={16} /></>
                    : <>{label} <ArrowIcon size={16} /></>}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
