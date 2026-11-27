// <Picture src="/screens/x.jpg" /> serves the WebP copy (same name, .webp) with the JPG as fallback.
export default function Picture({ src, alt = '', width, height, loading = 'lazy', className, sizes, fetchPriority }) {
  const webp = src.replace(/\.(jpe?g|png)$/i, '.webp');
  return (
    <picture className={className}>
      <source srcSet={webp} type="image/webp" />
      <img src={src} alt={alt} width={width} height={height} loading={loading} decoding={fetchPriority ? undefined : 'async'} sizes={sizes} fetchPriority={fetchPriority} />
    </picture>
  );
}
