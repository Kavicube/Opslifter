import { site, videos, watchUrl } from '@/lib/content';
import compare from '@/data/compare.json';
export const dynamic = 'force-static';
export default function sitemap() {
  const base = site.url.replace(/\/$/, '');
  return ['/', '/how-it-works/', '/who-its-for/', '/why-opslifter/', '/how-we-deliver/', '/use-cases/', '/security/', '/videos/', '/contact/', '/privacy/', '/terms/', ...videos.map((v) => watchUrl(v)),
    ...(compare.published ? ['/compare/', ...compare.pages.map((p) => `/compare/${p.slug}/`)] : [])]
    .map((p) => ({ url: base + p, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
