// Home page = the sections stacked in order. Re-order or remove a line to change the page.
import Intro from '@/components/sections/Intro';
import Agents from '@/components/sections/Agents';
import BeforeAfter from '@/components/sections/BeforeAfter';
import LiveDemo from '@/components/sections/LiveDemo';
import WorksWith from '@/components/sections/WorksWith';
import Calculator from '@/components/sections/Calculator';
import Pricing from '@/components/sections/Pricing';
import FAQ from '@/components/sections/FAQ';
import Explore from '@/components/sections/Explore';
import OldHashRedirect from '@/components/OldHashRedirect';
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
      <Pricing />
      <FAQ />
      <Explore />
      <OldHashRedirect />
      {/* right-edge rail: section dots (desktop) above the TRY / CONTACT buttons */}
      <div className="side-rail">
        <SectionDots />
        <StickyActions />
      </div>
    </>
  );
}
