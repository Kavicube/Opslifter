import { site, videos, watchUrl } from '@/lib/content';
export const dynamic = 'force-static';
export default function sitemap() {
  const base = site.url.replace(/\/$/, '');
  return ['/', '/use-cases/', '/security/', '/videos/', '/contact/', '/privacy/', '/terms/', ...videos.map((v) => watchUrl(v))]
    .map((p) => ({ url: base + p, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
