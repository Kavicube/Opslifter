// /contact/ — the "Request a demo" form on its own page.
import SectionHead from '@/components/SectionHead';
import DemoForm from '@/components/DemoForm';
import { site, mailto } from '@/lib/content';

export const metadata = { title: 'Book a demo', description: `Book a 30-minute ${site.name} demo on your ServiceNow.` };

export default function ContactPage() {
  return (
    <section className="section soft">
      <div className="wrap contact-wrap">
        <SectionHead as="h1" eyebrow="Book a demo" title="See OpsLifter on" accent="your ServiceNow."
          intro={<>Tell us a little about your service desk and we&apos;ll walk you through OpsLifter&apos;s AI with the issues your team handles most. Prefer email? Write to <a href={mailto()}>{site.contactEmail}</a>.</>} />
        <div className="contact-card"><DemoForm contactPage /></div>
      </div>
    </section>
  );
}
