// /compare/ — hub of side-by-side comparisons. DRAFT until data/compare.json "published" is true:
// noindex, not in the menu or sitemap (legal + ServiceNow alliance review first, tracker #23).
import Link from 'next/link';
import SectionHead from '@/components/SectionHead';
import { ArrowIcon } from '@/components/Icons';
import compare from '@/data/compare.json';

export const metadata = {
  title: { absolute: 'Compare OpsLifter — AI for ServiceNow vs Now Assist, Moveworks, Resolve & more' },
  description: 'Side-by-side comparisons of OpsLifter with leading AI service-desk tools. Inside ServiceNow, any AI model, every change approved.',
  alternates: { canonical: '/compare/' },
  robots: compare.published ? undefined : { index: false, follow: false },
};

export default function CompareHub() {
  return (
    <section className="section cmp-hub">
      <div className="wrap">
        {!compare.published && <p className="draft-flag">Draft for review · not published</p>}
        <SectionHead eyebrow="Compare" title="How OpsLifter" accent="compares."
          intro="Honest, side-by-side comparisons with the tools IT teams ask us about. Based on public information; tell us if something changed." />
        <div className="grid g3">
          {compare.pages.map((p) => (
            <Link className="card" href={`/compare/${p.slug}/`} key={p.slug}>
              <p className="kicker">{p.card}</p>
              <h3>{p.hub}</h3>
              <span className="more">Read the comparison <ArrowIcon size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
