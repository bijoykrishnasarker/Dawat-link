import path from 'node:path';
import type { NextConfig } from 'next';

const API_UPSTREAM_URL = process.env.API_UPSTREAM_URL;

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, '../../'),
  transpilePackages: ['@dawatlink/contracts', '@dawatlink/design-tokens'],
  serverExternalPackages: [
    'fastify',
    '@fastify/cors',
    '@fastify/formbody',
    '@fastify/helmet',
    'postgres',
    'drizzle-orm',
    '@supabase/supabase-js',
    '@upstash/redis',
    'pino',
    'thread-stream',
  ],
  images: {
    dangerouslyAllowSVG: false,
    remotePatterns: [
      { protocol: 'https', hostname: 'media.dawat.link' },
    ],
  },
  async rewrites() {
    const rules = [
      {
        source: '/app',
        destination: '/mobile-app.html',
      },
      {
        source: '/app/:path*',
        destination: '/mobile-app.html',
      },
    ];

    if (API_UPSTREAM_URL) {
      rules.push({
        source: '/api/v1/:path*',
        destination: `${API_UPSTREAM_URL}/api/v1/:path*`,
      });
    }

    return rules;
  },
};

export default nextConfig;
