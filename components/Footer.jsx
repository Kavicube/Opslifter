// Footer: inline "Book a demo" band, a 4-column grid (brand · Product · Resources · Company)
// and a bottom bar. Privacy / Terms links appear once those pages exist (set legalLinks below).
import Link from 'next/link';
import { site, videos, watchUrl, mailto, proof } from '@/lib/content';
import { MailIcon, LinkedInIcon, PlayIcon, Icon } from './Icons';
import FooterCta from './FooterCta';
import Logo from './Logo';
import { PartnerBadge } from './Proof';
import { CookieSettingsLink } from './CookieConsent';
import compare from '@/data/compare.json';

const PRODUCT = [['How it works', '/how-it-works/'], ["Who it's for", '/who-its-for/'], ['Why OpsLifter', '/why-opslifter/'], ['Use cases', '/use-cases/'], ['Teams + Slack', '/who-its-for/#teams-slack'], ['Architecture', '/how-it-works/#architecture'], ['How we deliver', '/how-we-deliver/'], ['Pricing', '/#pricing']];
const RESOURCES = [['All demos', '/videos/'], ...videos.map((v) => [`${v.short} demo`, watchUrl(v)]), ['Security', '/security/'], ...(compare.published ? [['Compare', '/compare/']] : []), ['FAQ', '/#faq']];
// TODO(page): no /cookies/ page exists yet. When one is added (app/cookies/page.jsx), add ['Cookies', '/cookies/'] here.
const legalLinks = [['Privacy', '/privacy/'], ['Terms', '/terms/']];

export default function Footer() {
  return (
    <footer className="site-footer">
      <FooterCta />
      <div className="foot-main"><div className="wrap foot-grid">
        <div className="foot-brand">
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo loading="lazy" />
          </Link>
          <p>The AI assistant on ServiceNow for IT, HR, Finance and more. Every AI change approved by a person.</p>
          <div className="foot-social">
            <a href={site.linkedin} aria-label={`${site.company} on LinkedIn`} rel="noopener" target="_blank"><LinkedInIcon /></a>
            <a href={mailto('OpsLifter enquiry')} aria-label={`Email ${site.contactEmail}`}><MailIcon size={18} /></a>
            <Link href="/videos/" aria-label="Watch the demos"><PlayIcon size={16} color="currentColor" /></Link>
          </div>
          {/* Partner badge: the official image once proof.partnerBadge.src is set (TODO(asset)); until then the
              "ServiceNow partner" text label. Remove partnerBadge from data/proof.json to hide both. */}
          {proof.partnerBadge?.src
            ? <PartnerBadge where="footer" />
            : proof.partnerBadge?.label && <p className="partner-text"><Icon name="checkCircle" size={16} />{proof.partnerBadge.label}</p>}
        </div>
        {/* Column labels are not headings: the navs are already named by aria-label. */}
        <nav aria-label="Product"><p className="foot-h">Product</p><ul>{PRODUCT.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></nav>
        <nav aria-label="Resources"><p className="foot-h">Resources</p><ul>{RESOURCES.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></nav>
        <nav aria-label="Company">
          <p className="foot-h">Company</p>
          <ul>
            <li><a href={site.companyUrl}>{site.company}</a></li>
            <li><a href="https://jobs.cubesimple.com">Jobs</a></li>
            <li><a href="/contact/" data-demo data-cta="footer_link_book">Book a demo</a></li>
            <li><a href={mailto('OpsLifter enquiry')}>{site.contactEmail}</a></li>
          </ul>
        </nav>
      </div></div>
      <div className="foot-bar"><div className="wrap">
        <small>&copy; {site.year} {site.legalName} All rights reserved.</small>
        <span className="foot-legal">
          {legalLinks.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          <CookieSettingsLink />
          <a href={site.companyUrl}>A {site.company} product</a>
        </span>
      </div></div>
    </footer>
  );
}
