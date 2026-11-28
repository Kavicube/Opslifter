// The OpsLifter logo. Two versions, CSS shows the one that fits the theme (globals.css, "Theme"):
// light wordmark on the dark theme, navy wordmark on the light theme. AVIF with the PNG as fallback.
// width/height are the file's real size (384×99) so the browser reserves the space; CSS sets the displayed height.
import { site } from '@/lib/content';

export default function Logo({ loading = 'eager', fetchPriority }) {
  const alt = `${site.name} by ${site.company}`;
  return (
    <>
      <picture className="logo-on-dark">
        <source srcSet="/brand/opslifter-logo-light.avif" type="image/avif" />
        <img src="/brand/opslifter-logo-light.png" alt={alt} width="384" height="99"
          loading={loading} decoding="async" fetchPriority={fetchPriority} />
      </picture>
      <picture className="logo-on-light">
        <source srcSet="/brand/opslifter-logo.avif" type="image/avif" />
        <img src="/brand/opslifter-logo.png" alt="" width="384" height="99" loading="lazy" decoding="async" />
      </picture>
    </>
  );
}
