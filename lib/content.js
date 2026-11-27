// One place that loads the content files and offers small helpers.
// Every component imports from here, so the data lives in exactly one spot.
import site from '@/data/site.json';
import videos from '@/data/videos.json';
import proof from '@/data/proof.json';

export { site, videos, proof };

export const featuredVideo = videos.find((v) => v.featured) || videos[0];
export const getVideo = (slug) => videos.find((v) => v.slug === slug);

export const watchUrl = (v, t) => `/videos/${v.slug}/${t ? `?t=${t}` : ''}`;
export const absoluteUrl = (path) => `${site.url.replace(/\/$/, '')}${path}`;
export const hasVideo = (v) => Boolean(v.provider && v.src);
export const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const mailto = (subject = 'OpsLifter demo request') =>
  `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}`;
