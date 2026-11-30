'use client';
// "How OpsLifter stacks up": one table with OpsLifter and every product in data/compare.json (same rows and
// cell codes as the 1-to-1 pages). Desktop: all columns. Phones: pick one product, see OpsLifter next to it.
import { useState } from 'react';
import Link from 'next/link';
import compare from '@/data/compare.json';

// Cell codes (see data/compare.json _howTo): Y yes · N no · P partly · Q not stated publicly · YA yes (add-on)
const CELL = {
  Y: ['y', '✓', 'Yes'], YA: ['y', '✓', 'Yes (add-on)'], P: ['p', '◐', 'Partly'],
  N: ['n', '✗', 'No'], Q: ['q', '?', 'Not stated publicly'],
};
const Mark = ({ v, long }) => {
  const [c, s, t] = CELL[v] || ['q', '?', 'Not stated publicly'];
  return <span className={`cm-${c}`} title={t}>{s}{long && <em>{t}</em>}{!long && <span className="sr-only">{t}</span>}</span>;
};
const SHORT = { 'servicenow-now-assist': 'Now Assist', 'resolve-espressive': 'Resolve', 'build-vs-buy': 'Build it yourself' };
const name = (p) => SHORT[p.slug] || p.name;

export default function CompareMatrix() {
  const { rows, opslifter, pages, asOf } = compare;
  const [pick, setPick] = useState(pages[0].slug);
  const one = pages.find((p) => p.slug === pick) || pages[0];
  return (
    <div className="cm">
      {/* Desktop and tablet: everything in one table */}
      <div className="cm-wide">
        <table className="cm-table">
          <thead>
            <tr>
              <td />
              <th scope="col" className="us">OpsLifter</th>
              {pages.map((p) => <th scope="col" key={p.slug}><Link href={`/compare/${p.slug}/`}>{name(p)}</Link></th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r}>
                <th scope="row">{r}</th>
                <td className="us"><Mark v={opslifter[i]} /></td>
                {pages.map((p) => <td key={p.slug}><Mark v={p.them[i]} /></td>)}
              </tr>
            ))}
            <tr className="cm-price">
              <th scope="row">Pricing</th>
              <td className="us">{compare.opslifterPrice}</td>
              {pages.map((p) => <td key={p.slug}>{p.price || "—"}</td>)}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Phones: OpsLifter next to one product at a time */}
      <div className="cm-narrow">
        <label className="cm-pick">
          <span>Compare OpsLifter with</span>
          <select value={pick} onChange={(e) => setPick(e.target.value)}>
            {pages.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </select>
        </label>
        <table className="cm-table cm-two">
          <thead><tr><td /><th scope="col" className="us">OpsLifter</th><th scope="col">{name(one)}</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r}><th scope="row">{r}</th><td className="us"><Mark v={opslifter[i]} /></td><td><Mark v={one.them[i]} /></td></tr>
            ))}
          </tbody>
        </table>
        <Link className="btn btn-line cm-more" href={`/compare/${one.slug}/`}>Full comparison with {name(one)} →</Link>
      </div>

      <p className="cm-legend"><Mark v="Y" long /> <Mark v="P" long /> <Mark v="N" long /> <Mark v="Q" long /> · Based on public information as of {asOf}; sources and check dates are listed on each vendor page. Product names are trademarks of their owners.</p>
    </div>
  );
}
