// /videos/<slug>/ — one page per demo, so each demo has its own shareable link.
// [slug] in the folder name means "this part of the URL changes".
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionHead from '@/components/SectionHead';
import VideoPlayer from '@/components/VideoPlayer';
import DemoCard from '@/components/VideoCard';
import CopyLinkButton from '@/components/CopyLinkButton';
import { ArrowIcon } from '@/components/Icons';
import { videos, getVideo, watchUrl, absoluteUrl } from '@/lib/content';

// Tells Next.js which pages to create at build time: one per entry in data/videos.json.
export function generateStaticParams() {
  return videos.map((v) => ({ slug: v.slug }));
}

// Title, description and preview image for email / Teams link previews.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) return {};
  return {
    title: v.title,
    description: v.description,
    alternates: { canonical: watchUrl(v) },
    openGraph: { title: v.title, description: v.description, url: watchUrl(v), images: [{ url: v.poster, width: 1920, height: 1080 }] },
  };
}

export default async function VideoPage({ params }) {
  const { slug } = await params;
  const video = getVideo(slug);
  if (!video) notFound();
  const others = videos.filter((v) => v !== video);
  const label = [video.kicker, video.duration].filter(Boolean).join(' · ');

  return (
    <>
      <section className="watch-top">
        <div className="wrap">
          <p className="crumbs"><Link href="/videos/">All demos</Link> &nbsp;/&nbsp; {video.title}</p>
          <VideoPlayer video={video} chapters readUrlTime />
        </div>
      </section>
      <section className="watch-meta">
        <div className="wrap">
          <div>
            <p className="kicker">{label}</p>
            <h1>{video.title}</h1>
            <p>{video.description}</p>
          </div>
          <aside>
            <CopyLinkButton url={absoluteUrl(watchUrl(video))} label="Copy link to this demo" className="btn btn-line" />
            <a className="btn btn-orange" href="/contact/" data-demo data-cta="watch_book">Book a demo</a>
            <Link className="btn btn-line" href="/#how-it-works">How OpsLifter works <ArrowIcon /></Link>
          </aside>
        </div>
      </section>
      {others.length > 0 && (
        <section className="section soft">
          <div className="wrap">
            <SectionHead eyebrow="Keep watching" title="More OpsLifter" accent="demos." />
            <div className="grid g2 demo-grid">{others.map((v) => <DemoCard key={v.slug} video={v} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
