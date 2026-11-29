// /use-cases/ — the use cases on their own page (for search and for sharing).
import SectionHead from '@/components/SectionHead';
import UseCases from '@/components/sections/UseCases';

export const metadata = {
  title: 'AI use cases for ServiceNow ITSM',
  description: 'AI self-help, AI-prefilled tickets with duplicate checks, AI-ranked SOPs and human-approved changes with undo, on ServiceNow.',
  alternates: { canonical: '/use-cases/' },
};

export default function UseCasesPage() {
  return (
    <>
      <section className="page-head"><div className="wrap">
        <SectionHead as="h1" eyebrow="Use cases" title="AI for ServiceNow ITSM," accent="first message to resolved."
          intro="Four things OpsLifter does for employees and fulfillers. Each links to the moment in the demo where you can see it." />
      </div></section>
      <UseCases withHead={false} />
    </>
  );
}
