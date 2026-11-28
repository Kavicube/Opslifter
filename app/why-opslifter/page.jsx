// /why-opslifter/ — moved here from the home page (screen 9). Same sections, same text.
import Challenge from '@/components/sections/Challenge';
import Benefits from '@/components/sections/Benefits';
import WhyOpsLifter from '@/components/sections/WhyOpsLifter';
import PageHead from '@/components/PageHead';
import PageHash from '@/components/PageHash';

export const metadata = {
  title: 'Why OpsLifter',
  description: 'Why ServiceNow teams choose OpsLifter: the problem it solves, pilot results and how it compares.',
  alternates: { canonical: '/why-opslifter/' },
};

export default function WhyOpsLifterTopicPage() {
  return (
    <>
      <PageHead eyebrow="Why OpsLifter" title="Less waiting." accent="More fixing." intro="The problem, the results, and what makes OpsLifter different." />
      <Challenge />
      <Benefits />
      <WhyOpsLifter />
      <PageHash />
    </>
  );
}
