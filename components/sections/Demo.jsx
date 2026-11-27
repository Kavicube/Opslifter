'use client';
// One demo hub: the selected demo with its chapters, and compact thumbnails to switch demos.
// Duration labels come from data/videos.json (synced from the MP4 files by `npm run durations`), and the
// playing demo's label is corrected from the video's own metadata in case the file changed since.
import { useState } from 'react';
import Link from 'next/link';
import SectionHead from '../SectionHead';
import VideoPlayer from '../VideoPlayer';
import CopyLinkButton from '../CopyLinkButton';
import Picture from '../Picture';
import { PlayIcon } from '../Icons';
import { videos, featuredVideo, watchUrl, absoluteUrl, fmtTime } from '@/lib/content';

export default function Demo() {
  const [slug, setSlug] = useState(featuredVideo.slug);
  const [auto, setAuto] = useState(false);
  const [measured, setMeasured] = useState({}); // slug -> "m:ss" read from the loaded video
  const v = videos.find((x) => x.slug === slug);
  const onDuration = (secs) => setMeasured((m) => (m[slug] === fmtTime(secs) ? m : { ...m, [slug]: fmtTime(secs) }));
  return (
    <section className="section soft" id="demo">
      <div className="wrap">
        <SectionHead eyebrow="Demos" title="See it in" accent="3 minutes."
          intro="Jump to any chapter, or pick the demo for your role." />
        <VideoPlayer key={slug} video={v} chapters autoPlay={auto} onDuration={onDuration} />
        <div className="thumbs" role="list">
          {videos.map((x) => (
            <div role="listitem" key={x.slug} className={`thumb${x.slug === slug ? ' on' : ''}`}>
              <button type="button" className="thumb-play" onClick={() => { if (x.slug !== slug) { setSlug(x.slug); setAuto(true); } }}
                aria-pressed={x.slug === slug}>
                <span className="thumb-img">
                  {/* shown ~130px wide: the 320px copy (public/thumbs/*-320.*), not the 960px one */}
                  <Picture src={(x.thumb || x.poster).replace(/(-960)?\.jpe?g$/, '-320.jpg')} alt="" width="320" height="180" />
                  <span className="dur">{measured[x.slug] || x.duration}</span>
                  <span className="play"><PlayIcon size={14} /></span>
                </span>
                <span className="thumb-t"><b><span className="sr-only">Play demo: </span>{x.short}</b><small>{x.sub || x.kicker}</small></span>
              </button>
              <CopyLinkButton url={absoluteUrl(watchUrl(x))} iconOnly label={`Copy link: ${x.title}`} />
            </div>
          ))}
        </div>
        <p className="center-link"><Link href={watchUrl(v)}>Open “{v.title}” on its own page</Link></p>
      </div>
    </section>
  );
}
