import type { NextConfig } from 'next';

// A static site: `npm run build` writes plain HTML, CSS and JS to `out/`, which
// any static host can serve (Cloudflare Pages, Netlify, GitHub Pages).
const nextConfig: NextConfig = {
  output: 'export',
  // /privacy/ is written as privacy/index.html, which every static host serves.
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  // Dev only: Next 16 refuses scripts and hot reload from other devices unless
  // listed, so a phone on the same Wi-Fi gets a blank page. Home networks use
  // these private ranges; none of this reaches the built site.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.16.*.*', '*.local'],
};

export default nextConfig;
