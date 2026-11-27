'use client';
// Shows one demo, with an optional chapter list. Which player is used depends on `provider` in data/videos.json:
//   file → the browser's own <video> (MP4 in public/media) · youtube · vimeo · sharepoint
// Chapters jump to a time; "?t=SECONDS" in the page address starts there too.
import { useEffect, useRef, useState } from 'react';
import { hasVideo, fmtTime, watchUrl, absoluteUrl } from '@/lib/content';
import CopyLinkButton from './CopyLinkButton';
import { track } from './Analytics';

const youTubeId = (s) => (String(s).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [, s])[1];
const vimeoId = (s) => {
  const m = String(s).match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  return m ? (m[2] ? `${m[1]}?h=${m[2]}` : m[1]) : s;
};

export default function VideoPlayer({ video, autoPlay = false, chapters = false, readUrlTime = false, onDuration }) {
  const ref = useRef(null);
  const [start, setStart] = useState(0);
  const [now, setNow] = useState(0);
  const [play, setPlay] = useState(autoPlay);
  // Loading overlay: shown while a newly picked demo loads, and while playback is buffering.
  const [loading, setLoading] = useState(autoPlay);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    if (!readUrlTime) return;
    const t = parseInt(new URLSearchParams(window.location.search).get('t') || '0', 10);
    if (t > 0) { setStart(t); if (ref.current) ref.current.currentTime = t; }
  }, [readUrlTime]);

  if (!hasVideo(video)) {
    return (
      <div className="player soon">
        <img src={video.poster} alt={`${video.title} (coming soon)`} width="1920" height="1080" />
        <div className="soon-label">Demo coming soon</div>
      </div>
    );
  }

  const seek = (t) => {
    setStart(t); setPlay(true);
    const v = ref.current;
    if (v) { v.currentTime = t; v.play().catch(() => {}); }
  };

  let player;
  const frame = (src, allow) => (
    <div className="player"><iframe key={src} src={src} title={video.title} loading="lazy" allow={allow} allowFullScreen /></div>
  );
  switch (video.provider) {
    case 'youtube':
      player = frame(`https://www.youtube-nocookie.com/embed/${youTubeId(video.src)}?rel=0&modestbranding=1&start=${start}${play ? '&autoplay=1' : ''}`,
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      break;
    case 'vimeo': {
      const id = vimeoId(video.src);
      player = frame(`https://player.vimeo.com/video/${id}${id.includes('?') ? '&' : '?'}dnt=1${play ? '&autoplay=1' : ''}#t=${start}s`, 'autoplay; fullscreen; picture-in-picture');
      break;
    }
    case 'sharepoint':
      player = frame(video.src, 'autoplay; fullscreen');
      break;
    default:
      player = (
        <div className="player" aria-busy={loading}>
          {/* Responsive poster: a click-to-play button over the video until it starts, so phones get the
              960px image and large screens the 1920px one (a <video poster> can't use srcset). */}
          {!played && (
            <button type="button" className="player-poster" aria-label={`Play demo: ${video.title}`}
              onClick={() => { setLoading(true); ref.current?.play().catch(() => setLoading(false)); }}>
              <picture>
                <source type="image/webp" sizes="(max-width:1023px) 100vw, 70vw"
                  srcSet={`${(video.thumb || video.poster).replace(/\.jpe?g$/, '.webp')} 960w, ${video.poster.replace(/\.jpe?g$/, '.webp')} 1920w`} />
                <img src={video.thumb || video.poster} alt="" width="1920" height="1080" decoding="async" />
              </picture>
              {!loading && <span className="pp-play" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg></span>}
            </button>
          )}
          <video ref={ref} controls playsInline preload={autoPlay ? "auto" : "none"} autoPlay={autoPlay} width="1920" height="1080"
            aria-label={`Demo: ${video.title}`} onTimeUpdate={(e) => setNow(e.currentTarget.currentTime)}
            onPlay={() => { setPlayed(true); track('video_play', { video_name: video.title }); }}
            onLoadedMetadata={(e) => { const d = e.currentTarget.duration; if (onDuration && Number.isFinite(d)) onDuration(d); }}
            onWaiting={() => setLoading(true)} onPlaying={() => setLoading(false)} onCanPlay={() => setLoading(false)}
            onPause={() => setLoading(false)} onError={() => setLoading(false)}>
            <source src={video.src} type="video/mp4" />
            Your browser can&apos;t play this demo.
          </video>
          {loading && <span className="player-loading" role="status"><span className="spin" aria-hidden="true" /><span className="sr-only">Loading demo…</span></span>}
        </div>
      );
  }

  if (!chapters || !video.chapters?.length) return player;
  const list = video.chapters;
  const cur = list.reduce((a, c, i) => (now >= c.t ? i : a), 0);
  return (
    <div className="chaptered">
      {player}
      <div className="chapters">
        <p className="kicker">Chapters</p>
        <ol>
          {list.map((c, i) => (
            <li key={c.t}>
              <button type="button" className={i === cur ? 'on' : ''} onClick={() => seek(c.t)} aria-current={i === cur ? 'step' : undefined}>
                <span className="t">{fmtTime(c.t)}</span>{c.label}
              </button>
            </li>
          ))}
        </ol>
        <div className="share-ch">
          <CopyLinkButton url={absoluteUrl(watchUrl(video, list[cur].t || undefined))} label="Copy link to this chapter" doneLabel="Copied!" iconOnly />
        </div>
      </div>
    </div>
  );
}
