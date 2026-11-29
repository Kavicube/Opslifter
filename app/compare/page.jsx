// /compare/ — "How OpsLifter stacks up": one overview table (CompareMatrix) of OpsLifter and every product in
// data/compare.json, then one card per detailed 1-to-1 comparison page.
// Draft until data/compare.json "published" is true (noindex, not in the menu or sitemap).
import Link from 'next/link';
import SectionHead from '@/components/SectionHead';
import { ArrowIcon } from '@/components/Icons';
import CompareMatrix from '@/components/sections/CompareMatrix';
import compare from '@/data/compare.json';

export const metadata = {
  title: { absolute: 'How OpsLifter stacks up — AI for ServiceNow vs Now Assist, Moveworks, Resolve, Aisera & more' },
  description: 'One table: OpsLifter next to Now Assist, Moveworks, Resolve, Aisera, Leena AI and Atomicwork. Inside ServiceNow, any AI model, every change approved.',
  alternates: { canonical: '/compare/' },
  robots: compare.published ? undefined : { index: false, follow: false },
};

export default function CompareHub() {
  return (
    <section className="section cmp-hub">
      <div className="wrap">
        {!compare.published && <p className="draft-flag">Draft for review · not published</p>}
        <SectionHead as="h1" eyebrow="Compare" title="How OpsLifter" accent="stacks up."
          intro="OpsLifter next to the tools IT teams ask us about, in one table. Based on public information; tell us if something changed." />
        <CompareMatrix />
        <h2 className="cmp-sub">Read the full comparison</h2>
        <div className="grid g3 cmp-hub-cards">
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
