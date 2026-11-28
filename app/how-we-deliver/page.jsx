// /how-we-deliver/ — moved here from the home page (screen 9). Same sections, same text.
import Delivery from '@/components/sections/Delivery';
import Team from '@/components/sections/Team';
import PageHead from '@/components/PageHead';
import PageHash from '@/components/PageHash';

export const metadata = {
  title: 'How we deliver OpsLifter',
  description: 'How CubeSimple delivers OpsLifter: a 4-week pilot, then go-live, by an experienced ServiceNow team.',
  alternates: { canonical: '/how-we-deliver/' },
};

export default function HowWeDeliverPage() {
  return (
    <>
      <PageHead eyebrow="How we deliver" title="Pilot first." accent="Then go live." intro="How CubeSimple sets up OpsLifter with you, and who does the work." />
      <Delivery />
      <Team />
      <PageHash />
    </>
  );
}
