import path from 'node:path';
import type { NextConfig } from 'next';

const API_UPSTREAM_URL = process.env.API_UPSTREAM_URL || 'http://127.0.0.1:4000';

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, '../../'),
  transpilePackages: ['@dawatlink/contracts', '@dawatlink/design-tokens'],
  images: {
    dangerouslyAllowSVG: false,
    remotePatterns: [
      { protocol: 'https', hostname: 'media.dawat.link' },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: `${API_UPSTREAM_URL}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
