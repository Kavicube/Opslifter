// /compare/<competitor>/ — one comparison page per entry in data/compare.json. DRAFT until "published".
import { notFound } from 'next/navigation';
import SectionHead from '@/components/SectionHead';
import { Icon, ArrowIcon, PlayIcon } from '@/components/Icons';
import { site } from '@/lib/content';
import compare from '@/data/compare.json';

const CELL = {
  Y: ['cmp-yes', '✓ Yes'], N: ['cmp-no', '✗ No'], P: ['cmp-part', 'Partly'],
  Q: ['cmp-q', 'Not stated publicly'], YA: ['cmp-yes', '✓ Yes (add-on)'],
};
const Cell = ({ v }) => { const [c, t] = CELL[v] || ['', v]; return <td className={c}>{t}</td>; };

export function generateStaticParams() {
  return compare.pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = compare.pages.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: { absolute: `${p.seo} — AI for ServiceNow | OpsLifter` },
    description: p.lead,
    alternates: { canonical: `/compare/${p.slug}/` },
    robots: compare.published ? undefined : { index: false, follow: false },
  };
}

export default async function ComparePage({ params }) {
  const { slug } = await params;
  const p = compare.pages.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <section className="section">
        <div className="wrap">
          {!compare.published && <p className="draft-flag">Draft for review · not published</p>}
          <SectionHead as="h1" eyebrow="Compare" title={p.title} accent={p.accent} intro={p.lead}
            right={<>
              <a className="btn btn-orange" href="/contact/" data-demo data-cta={`compare_${p.slug}_book`}>Book a demo <ArrowIcon size={18} /></a>
              <a className="btn btn-line" href="/videos/" data-cta={`compare_${p.slug}_watch`}><PlayIcon size={16} color="currentColor" /> Watch 3-min demo</a>
            </>} />
          <div className="table-scroll">
            <table className="cmp-table">
              <caption className="sr-only">{p.name} compared with OpsLifter</caption>
              <thead><tr><th scope="col">At a glance</th><th scope="col">{p.name}</th><th scope="col">OpsLifter</th></tr></thead>
              <tbody>
                {compare.rows.map((r, i) => (
                  <tr key={r}><th scope="row">{r}</th><Cell v={p.them[i]} /><Cell v={compare.opslifter[i]} /></tr>
                ))}
                {(p.extra || []).map(([r, a, b]) => <tr key={r}><th scope="row">{r}</th><td>{a}</td><td>{b}</td></tr>)}
                {p.price && <tr><th scope="row">Pricing</th><td>{p.price}</td><td>{compare.opslifterPrice}</td></tr>}
                {p.owner && <tr><th scope="row">Owned by</th><td>{p.owner}</td><td>CubeSimple · independent</td></tr>}
              </tbody>
            </table>
          </div>
          {(compare.sources?.[p.slug] || []).length > 0 && (
            <div className="cmp-src">
              <p><b>Sources</b> · checked {compare.checkedOn}</p>
              <ul>{compare.sources[p.slug].map((t) => {
                const m = t.match(/^(https?:\/\/\S+)\s*(.*)$/);
                return <li key={t}>{m ? <><a href={m[1]} target="_blank" rel="noopener nofollow">{m[1].replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}</a> {m[2]}</> : t}</li>;
              })}</ul>
            </div>
          )}
          <p className="cmp-foot">Based on public information as of {compare.asOf}. Product names are trademarks of their owners. Spot something out of date? Tell us at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <SectionHead eyebrow="Why teams pick OpsLifter" title="See OpsLifter" accent="on your ServiceNow."
            intro="30-minute call · real tickets · no slides" />
          <div className="grid g4">
            {p.why.map(([h, t]) => <div className="card" key={h}><span className="ic"><Icon name="checkCircle" size={22} /></span><h3>{h}</h3><p>{t}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
