// "Pick a topic": the last section of the home page. One card per topic page (same list as the header menu).
// Content: data/explore.json.
import Link from 'next/link';
import d from '@/data/explore.json';
import { Icon } from '../Icons';

export default function Explore() {
  return (
    <section className="section explore-sec" id="explore">
      <div className="wrap">
        <div className="section-head center">
          <p className="eyebrow">Want more?</p>
          <h2>Pick a topic. <span className="accent">Read more.</span></h2>
          <p className="intro">Each one opens its own short page.</p>
        </div>
        <ul className="ex-grid">
          {d.pages.map((p) => (
            <li key={p.href}>
              <Link className="ex-card" href={p.href} data-cta={`explore_${p.href.replace(/\//g, '')}`}>
                <span className="ex-ic"><Icon name={p.icon} size={24} /></span>
                <b>{p.title}</b>
                <span className="ex-t">{p.text}</span>
                <span className="ex-go">Open <Icon name="arrowRight" size={16} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
