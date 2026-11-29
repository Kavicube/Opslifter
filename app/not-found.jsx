// Shown for any address that doesn't exist. `next build` writes it to out/404.html, and Apache serves it
// for unknown URLs through `ErrorDocument 404 /404.html` in public/.htaccess (still with a 404 status).
import Link from 'next/link';

export const metadata = {
  title: 'Page not found',
  description: 'This page does not exist. Find what you need on opslifter.com.',
  robots: { index: false, follow: true },
};

const LINKS = [
  ['/how-it-works/', 'How it works'],
  ['/use-cases/', 'Use cases'],
  ['/#pricing', 'Pricing'],
  ['/videos/', 'Demos'],
];

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap not-found">
        <p className="eyebrow">404</p>
        <h1>This page <span className="accent">isn&apos;t here.</span></h1>
        <p className="intro">The link may be old or mistyped. Try one of these instead.</p>
        <div className="head-actions">
          <Link className="btn btn-orange" href="/">Go to the home page</Link>
          <Link className="btn btn-line" href="/contact/">Book a demo</Link>
        </div>
        <ul className="nf-links">
          {LINKS.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
