// /terms/ — terms of use for the website.
// REVIEW: have legal check this text (and add governing law if needed), then delete the yellow "review" note.
import Link from 'next/link';
import { site, mailto } from '@/lib/content';

export const metadata = { title: 'Terms of use', description: `Terms of use for ${site.name} (opslifter.com).`, alternates: { canonical: '/terms/' } };

export default function TermsPage() {
  return (
    <section className="section"><div className="wrap legal">
      <p className="eyebrow">Legal</p>
      <h1>Terms of use</h1>
      <p className="updated">Last updated: 25 November 2026</p>
      <p className="review">Draft for review by CubeSimple&apos;s legal team before publishing.</p>

      <h2>About these terms</h2>
      <p>These terms cover your use of opslifter.com, run by {site.legalName.replace(/\.$/, '')} (&quot;CubeSimple&quot;). By using the site you agree to them.</p>

      <h2>The information on this site</h2>
      <p>The site describes OpsLifter and how it works. We keep it accurate, but it is general information, not a contract. Prices, scope and delivery for any engagement are set out in a written agreement with CubeSimple.</p>

      <h2>Demos and screenshots</h2>
      <p>Demo videos and screenshots show OpsLifter with sample data. Features and results depend on your ServiceNow setup and the agreed scope.</p>

      <h2>Our content</h2>
      <p>The OpsLifter and CubeSimple names, logos, text, videos and images on this site belong to CubeSimple. You may share links to pages and demos, but please don&apos;t copy or reuse the content without permission. ServiceNow and other product names belong to their owners.</p>

      <h2>Using the site</h2>
      <p>Please don&apos;t misuse the site: for example, by sending spam through the demo form or trying to break into or overload it.</p>

      <h2>Links</h2>
      <p>We link to other sites, such as cubesimple.com and LinkedIn. We are not responsible for their content.</p>

      <h2>Liability</h2>
      <p>The site is provided as is. To the extent the law allows, CubeSimple is not liable for losses arising from use of the site.</p>

      <h2>Changes and contact</h2>
      <p>We may update these terms; the date above shows the latest version. Questions: <a href={mailto('Terms question')}>{site.contactEmail}</a>.</p>

      <p style={{ marginTop: 32 }}><Link href="/privacy/">Privacy notice</Link></p>
    </div></section>
  );
}
