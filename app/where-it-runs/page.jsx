// /where-it-runs/ — where OpsLifter can be hosted: AWS, Azure, Google Cloud or on-prem. Content: data/hosting.json.
// Desktop: one table (platforms across). Phones: one card per platform.
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import { Icon } from '@/components/Icons';
import d from '@/data/hosting.json';

export const metadata = {
  title: 'Where OpsLifter runs: AWS, Azure, Google Cloud or on-prem',
  description: 'Run OpsLifter in your own AWS, Azure or Google Cloud account, or on-prem on VMs or Kubernetes. Any AI model. Run it yourself or let CubeSimple manage it.',
  alternates: { canonical: '/where-it-runs/' },
};

const cell = (r, i) => (r.all ? r.all : r.cells[i]);
const Head = ({ p }) => (
  <span className="wr-p">{p.logo ? <img src={p.logo} alt="" width="28" height="28" /> : <span className="wr-fb"><Icon name={p.icon} size={18} /></span>}{p.name}</span>
);

export default function WhereItRunsPage() {
  return (
    <>
      <PageHead eyebrow="Where it runs" title="Your cloud." accent="Or your data centre."
        intro="OpsLifter runs inside your own environment. Pick the platform; everything else stays the same." />
      <section className="section wr-sec">
        <div className="wrap">
          <div className="wr-wide">
            <table className="wr-table">
              <thead><tr><td />{d.platforms.map((p) => <th scope="col" key={p.key}><Head p={p} /></th>)}</tr></thead>
              <tbody>
                {d.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row"><Icon name={r.icon} size={18} />{r.label}</th>
                    {r.all ? <td colSpan={d.platforms.length} className="wr-all">{r.all}</td>
                      : d.platforms.map((p, i) => <td key={p.key}>{cell(r, i)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Phones: what is the same everywhere once, then one short card per platform with only what differs */}
          <div className="wr-cards">
            <div className="wr-card wr-all-card">
              <h3>On every platform</h3>
              <dl>{d.rows.filter((r) => r.all).map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.all}</dd></div>)}</dl>
            </div>
            {d.platforms.map((p, i) => (
              <div className="wr-card" key={p.key}>
                <h3><Head p={p} /></h3>
                <dl>{d.rows.filter((r) => !r.all).map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{cell(r, i)}</dd></div>)}</dl>
              </div>
            ))}
          </div>
          <div className="wr-same">
            <b>The same on every platform</b>
            <ul>{d.same.map((s) => <li key={s}><Icon name="check" size={16} stroke={2.6} />{s}</li>)}</ul>
          </div>
          <div className="btns wr-cta">
            <a className="btn btn-orange" href="/contact/" data-demo data-cta="hosting_book">Talk to us about your setup</a>
            <Link className="btn btn-line" href="/security/">Security details</Link>
          </div>
        </div>
      </section>
    </>
  );
}
