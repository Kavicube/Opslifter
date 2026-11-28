// /how-it-works/ — moved here from the home page (screen 9). Same sections, same text.
import Pillars from '@/components/sections/Pillars';
import Overview from '@/components/sections/Overview';
import Architecture from '@/components/sections/Architecture';
import PageHead from '@/components/PageHead';
import PageHash from '@/components/PageHash';

export const metadata = {
  title: 'How OpsLifter works',
  description: 'How OpsLifter works inside ServiceNow: 3 steps, 4 pillars and the architecture, with a person approving every change.',
  alternates: { canonical: '/how-it-works/' },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHead eyebrow="How it works" title="Describe it." accent="We do the rest." intro="How OpsLifter works inside your ServiceNow, step by step." />
      <Pillars />
      <Overview />
      <Architecture />
      <PageHash />
    </>
  );
}
