// /videos/ — every demo as a card. (The address stays /videos/ so links already shared keep working.)
import SectionHead from '@/components/SectionHead';
import DemoCard from '@/components/VideoCard';
import { videos, site } from '@/lib/content';

export const metadata = {
  title: 'Product demos',
  description: `Every ${site.name} demo in one place. Each one has its own link to share.`,
  alternates: { canonical: '/videos/' },
};

export default function DemosPage() {
  return (
    <section className="section soft">
      <div className="wrap">
        <SectionHead as="h1" eyebrow="Product demos" title="Every OpsLifter demo," accent="one link each."
          intro="Play any demo here, or copy a link to share exactly the demo you need." />
        <div className="grid g3 demo-grid">{videos.map((v) => <DemoCard key={v.slug} video={v} />)}</div>
      </div>
    </section>
  );
}
