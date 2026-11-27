'use client';
// A card for one demo: 16:9 thumbnail that plays the demo in place when clicked, then the label,
// title, short description and actions (open the demo page, copy its link).
// Used on the home page (Demo section), the Demos page and "More demos".
import { useState } from 'react';
import Link from 'next/link';
import { watchUrl, absoluteUrl, hasVideo } from '@/lib/content';
import { PlayIcon, ArrowIcon } from './Icons';
import CopyLinkButton from './CopyLinkButton';
import VideoPlayer from './VideoPlayer';
import Picture from './Picture';

export default function DemoCard({ video }) {
  const ready = hasVideo(video);
  const [playing, setPlaying] = useState(false);
  const label = [video.kicker, ready ? video.duration : 'Coming soon'].filter(Boolean).join(' · ');
  return (
    <article className="dcard" id={`demo-${video.slug}`}>
      <div className="dcard-media">
        {playing ? (
          <VideoPlayer video={video} autoPlay />
        ) : (
          <button type="button" className="dcard-thumb" onClick={() => ready && setPlaying(true)}
            aria-label={ready ? `Play demo: ${video.title}` : `${video.title} (coming soon)`} disabled={!ready}>
            <Picture src={video.thumb || video.poster} alt="" width="960" height="540" />
            {ready && <span className="play"><PlayIcon size={22} /></span>}
            {ready && video.duration && <span className="dur">{video.duration}</span>}
          </button>
        )}
      </div>
      <div className="dcard-body">
        <p className="kicker">{label}</p>
        <h3><Link href={watchUrl(video)}>{video.title}</Link></h3>
        <p>{video.description}</p>
        <div className="dcard-actions">
          <Link className="btn btn-line btn-sm" href={watchUrl(video)}>Open demo <ArrowIcon /></Link>
          <CopyLinkButton url={absoluteUrl(watchUrl(video))} iconOnly label={`Copy link: ${video.title}`} />
        </div>
      </div>
    </article>
  );
}
