// /who-its-for/ — moved here from the home page (screen 9). Same sections, same text.
import WhoWeServe from '@/components/sections/WhoWeServe';
import PlatformOwner from '@/components/sections/PlatformOwner';
import TeamsSlack from '@/components/sections/TeamsSlack';
import Departments from '@/components/sections/Departments';
import PageHead from '@/components/PageHead';
import PageHash from '@/components/PageHash';

export const metadata = {
  title: 'Who OpsLifter is for',
  description: 'OpsLifter helps employees, fulfillers and ServiceNow Platform Owners, in Microsoft Teams, Slack and beyond IT.',
  alternates: { canonical: '/who-its-for/' },
};

export default function WhoItsForPage() {
  return (
    <>
      <PageHead eyebrow="Who it's for" title="One AI." accent="Everyone in the loop." intro="Employees, fulfillers and Platform Owners. IT, HR, Finance and more." />
      <WhoWeServe />
      <PlatformOwner />
      <TeamsSlack />
      <Departments />
      <PageHash />
    </>
  );
}
