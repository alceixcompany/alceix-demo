import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Özel tasarlanan statik demolar: public/<slug>/index.html
  async rewrites() {
    return { beforeFiles: [{ source: '/hizmet-yonetim', destination: '/hizmet-yonetim/index.html' }], afterFiles: [], fallback: [] };
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'Content-Security-Policy', value: "frame-src 'self' https://www.google.com https://maps.google.com https://*.google.com;" },
      ],
    }];
  },
};

export default nextConfig;
