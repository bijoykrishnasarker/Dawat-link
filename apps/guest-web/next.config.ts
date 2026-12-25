import path from 'node:path';
import type { NextConfig } from 'next';

const API_UPSTREAM_URL =
  process.env.API_UPSTREAM_URL ||
  (process.env.NODE_ENV === 'development' && process.env.VERCEL !== '1'
    ? 'http://127.0.0.1:4000'
    : undefined);

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, '../../'),
  outputFileTracingIncludes: {
    '/api/v1/[...path]': ['../api/assets/cards/**/*'],
  },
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
    return {
      beforeFiles: [
        {
          source: '/',
          destination: '/mobile-app.html',
        },
        {
          source: '/app',
          destination: '/mobile-app.html',
        },
        {
          source: '/app/:path*',
          destination: '/mobile-app.html',
        },
      ],
      afterFiles: API_UPSTREAM_URL
        ? [
            {
              source: '/api/v1/:path*',
              destination: `${API_UPSTREAM_URL}/api/v1/:path*`,
            },
          ]
        : [],
      fallback: [],
    };
  },
};

export default nextConfig;
