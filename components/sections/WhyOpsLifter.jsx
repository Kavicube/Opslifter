import Link from 'next/link';
// Why OpsLifter: one comparison table with ✓ / – / ✗ (cards on phones), OpsLifter column highlighted.
import SectionHead from '../SectionHead';
import { Icon } from '../Icons';

const COLS = ['Portal search', 'Typical AI service-desk tool', 'OpsLifter'];
// 2 = yes, 1 = partly, 0 = no
// Based on a review of 11 AI service-desk products (Nov 2026): what most of them do today.
const ROWS = [
  ['Ask in plain words', 0, 2, 2],
  ['Answers from your own resolved incidents', 1, 2, 2],
  ['Works inside the ServiceNow Employee Center', 1, 0, 2],
  ['Spots a duplicate open ticket and adds a note', 0, 0, 2],
  ['Ranks the right SOP, with the reason', 0, 0, 2],
  ['Runs the SOP step by step, waits for a person', 0, 1, 2],
  ['Every AI change approved by a person, with undo for record changes', 0, 1, 2],
  ['Native ServiceNow scoped app, on-prem option', 0, 0, 2],
];
const MARK = { 2: ['check', 'Yes', 'y'], 1: ['minus', 'Partly', 'p'], 0: ['x', 'No', 'n'] };
const Mark = ({ v }) => { const [i, l, c] = MARK[v]; return <span className={`mark ${c}`}><Icon name={i} size={18} stroke={2.4} /><span className="sr-only">{l}</span></span>; };

export default function WhyOpsLifter() {
  return (
    <section className="section" id="why-opslifter">
      <div className="wrap">
        <SectionHead eyebrow="Why OpsLifter" title="AI does the legwork." accent="You approve."
          intro="How OpsLifter compares with portal search and the typical AI service-desk tool, based on our review of 11 products in November 2026." />
        <div className="table-wrap compare">
          <table>
            <thead><tr><td></td>{COLS.map((c, i) => <th scope="col" key={c} className={i === 2 ? 'us' : ''}>{c}</th>)}</tr></thead>
            <tbody>
              {ROWS.map(([label, ...v]) => (
                <tr key={label}><th scope="row">{label}</th>{v.map((x, i) => <td key={i} className={i === 2 ? 'us' : ''}><Mark v={x} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="compare-cards">
          {ROWS.map(([label, ...v]) => (
            <div className="cc" key={label}>
              <b>{label}</b>
              <ul>{COLS.map((c, i) => <li key={c} className={i === 2 ? 'us' : ''}><span>{c}</span><Mark v={v[i]} /></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="legend" aria-hidden="true">
          <span><Mark v={2} /> yes</span><span className="sep">·</span>
          <span><Mark v={1} /> partly</span><span className="sep">·</span>
          <span><Mark v={0} /> no</span>
        </p>
        <p className="cmp-link"><Link href="/compare/">See OpsLifter next to Now Assist, Moveworks, Resolve, Aisera and more →</Link></p>
      </div>
    </section>
  );
}
