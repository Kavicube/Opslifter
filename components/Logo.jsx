// The OpsLifter logo: AVIF (13.5 KB) with the PNG (25.5 KB) as fallback. A WebP copy is skipped
// on purpose: it came out larger than the PNG. width/height are the file's real size (384×99) so
// the browser reserves the right space before it loads; CSS sets the displayed height.
import { site } from '@/lib/content';

export default function Logo({ loading = 'eager', fetchPriority }) {
  return (
    <picture>
      <source srcSet="/brand/opslifter-logo.avif" type="image/avif" />
      <img src="/brand/opslifter-logo.png" alt={`${site.name} by ${site.company}`} width="384" height="99"
        loading={loading} decoding="async" fetchPriority={fetchPriority} />
    </picture>
  );
}
