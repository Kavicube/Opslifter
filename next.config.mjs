/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',        // `npm run build` writes a static website into out/
  trailingSlash: true,     // /videos/end-user/ → out/videos/end-user/index.html
  images: { unoptimized: true },
  devIndicators: false,    // hides the round "N" badge Next.js shows in dev mode
};
export default nextConfig;
