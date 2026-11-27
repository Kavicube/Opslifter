// Home page = the sections stacked in order. Re-order or remove a line to change the page.
import Hero from '@/components/sections/Hero';
import Pillars from '@/components/sections/Pillars';
import Overview from '@/components/sections/Overview';
import Challenge from '@/components/sections/Challenge';
import WhoWeServe from '@/components/sections/WhoWeServe';
import Benefits from '@/components/sections/Benefits';
import UseCases from '@/components/sections/UseCases';
import Architecture from '@/components/sections/Architecture';
import WhyOpsLifter from '@/components/sections/WhyOpsLifter';
import Delivery from '@/components/sections/Delivery';
import Pricing from '@/components/sections/Pricing';
import Demo from '@/components/sections/Demo';
import FAQ from '@/components/sections/FAQ';
import Team from '@/components/sections/Team';
import StickyActions from '@/components/StickyActions';

export const metadata = { title: { absolute: 'OpsLifter — AI assistant for ServiceNow ITSM | CubeSimple' }, alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <Overview />
      <Challenge />
      <WhoWeServe />
      <UseCases />
      <Benefits />
      <Architecture />
      <WhyOpsLifter />
      <Delivery />
      <Team />
      <Pricing />
      <Demo />
      <FAQ />
      <StickyActions />
    </>
  );
}
