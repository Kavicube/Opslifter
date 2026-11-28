// Home page = the sections stacked in order. Re-order or remove a line to change the page.
import Intro from '@/components/sections/Intro';
import Agents from '@/components/sections/Agents';
import BeforeAfter from '@/components/sections/BeforeAfter';
import LiveDemo from '@/components/sections/LiveDemo';
import WorksWith from '@/components/sections/WorksWith';
import Calculator from '@/components/sections/Calculator';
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
import TeamsSlack from '@/components/sections/TeamsSlack';
import Departments from '@/components/sections/Departments';
import PlatformOwner from '@/components/sections/PlatformOwner';
import StickyActions from '@/components/StickyActions';
import SectionDots from '@/components/SectionDots';

export const metadata = { title: { absolute: 'OpsLifter — AI assistant for ServiceNow: IT, HR, Finance and more | CubeSimple' }, alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <Intro />
      <Agents />
      <BeforeAfter />
      <LiveDemo />
      <WorksWith />
      <Calculator />
      <Pillars />
      <Overview />
      <Challenge />
      <WhoWeServe />
      <PlatformOwner />
      <UseCases />
      <TeamsSlack />
      <Departments />
      <Benefits />
      <Architecture />
      <WhyOpsLifter />
      <Delivery />
      <Team />
      <Pricing />
      <Demo />
      <FAQ />
      {/* right-edge rail: section dots (desktop) above the TRY / CONTACT buttons */}
      <div className="side-rail">
        <SectionDots />
        <StickyActions />
      </div>
    </>
  );
}
