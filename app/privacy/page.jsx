// /privacy/ — what this website does with personal data. Describes only what the site really does.
// REVIEW: have legal check this text, then delete the yellow "review" note below.
import Link from 'next/link';
import { site, mailto } from '@/lib/content';

export const metadata = { title: 'Privacy', description: `How ${site.name} (opslifter.com) handles your personal data.`, alternates: { canonical: '/privacy/' } };

export default function PrivacyPage() {
  return (
    <section className="section"><div className="wrap legal">
      <p className="eyebrow">Legal</p>
      <h1>Privacy notice</h1>
      <p className="updated">Last updated: 25 November 2026</p>
      <p className="review">Draft for review by CubeSimple&apos;s legal team before publishing.</p>

      <h2>Who we are</h2>
      <p>This website, opslifter.com, is run by {site.legalName.replace(/\.$/, '')} (&quot;CubeSimple&quot;, &quot;we&quot;). For any privacy question, email <a href={mailto('Privacy question')}>{site.contactEmail}</a>.</p>

      <h2>What we collect</h2>
      <ul>
        <li><b>Demo requests.</b> When you book a demo we collect what you type: your name, work email, company and, if you add one, a message.</li>
        <li><b>Emails you send us.</b> If you write to {site.contactEmail}, we receive your email address and message.</li>
        <li><b>Server logs.</b> Our hosting provider records standard technical data such as IP address, browser type and the pages requested, to run and protect the site.</li>
      </ul>

      <h2>How we use it</h2>
      <p>We use demo-request details only to contact you about the demo you asked for and to follow up on it. We do not sell your data, and we do not show ads on this site.</p>

      <h2>Where it goes</h2>
      <ul>
        <li>Demo requests are sent by email to the OpsLifter team at CubeSimple, and a backup copy is kept in a log on our web hosting server so a request is not lost if an email fails.</li>
        <li>The site is hosted by GoDaddy. Our email is handled by our email provider.</li>
        <li>Fonts, images and demo videos are served from opslifter.com itself.</li>
      </ul>

      <h2>Cookies and analytics</h2>
      <p>The site does not set its own tracking cookies. When Google Analytics is turned on, it measures which pages and buttons people use, and it loads only if you click &quot;Accept analytics&quot; in the cookie banner. Until then nothing is sent to Google and no analytics cookies are set. Google Analytics does not get your name or email. You can change your choice at any time with &quot;Cookie settings&quot; at the bottom of every page.</p>
      <p>If you book a demo through our booking calendar, the calendar provider receives the name and email you enter there, to send you the invite.</p>

      <h2>How long we keep it</h2>
      <p>We keep demo-request details only as long as we need them to arrange and follow up on your demo, or as required by law.</p>

      <h2>Your choices</h2>
      <p>You can ask us to show you, correct or delete the personal data we hold about you. Email <a href={mailto('Privacy request')}>{site.contactEmail}</a>.</p>

      <h2>Links to other sites</h2>
      <p>Links to other sites, such as cubesimple.com or LinkedIn, are covered by those sites&apos; own privacy notices.</p>

      <p style={{ marginTop: 32 }}><Link href="/terms/">Terms of use</Link></p>
    </div></section>
  );
}
