import Fastify from 'fastify';
import cors from '@fastify/cors';
import formbody from '@fastify/formbody';
import helmet from '@fastify/helmet';
import { env } from './config/env.js';
import { errorHandler } from './plugins/errorHandler.js';
import { publicRoutes } from './routes/public.js';
import { eventRoutes } from './routes/events.js';
import { aiRoutes } from './routes/ai.js';
import { paymentRoutes } from './routes/payments.js';
import { authRoutes } from './routes/auth.js';

export async function buildServer() {
  const app = Fastify({
    logger: {
      level: env.NODE_ENV === 'production' ? 'info' : 'debug',
    },
    trustProxy: true,
  });

  const allowedOrigins = env.CORS_ALLOWED_ORIGINS.split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  await app.register(helmet, { contentSecurityPolicy: false });
  await app.register(formbody); // Required for SSLCOMMERZ application/x-www-form-urlencoded IPNs
  await app.register(cors, {
    origin: (origin, cb) => {
      const isVercelOrigin =
        typeof origin === 'string' &&
        (origin.endsWith('.vercel.app') ||
          (process.env.VERCEL_URL ? origin === `https://${process.env.VERCEL_URL}` : false));
      if (!origin || allowedOrigins.includes(origin) || isVercelOrigin || env.NODE_ENV === 'development') {
        cb(null, true);
        return;
      }
      cb(new Error('Origin not allowed by CORS'), false);
    },
    credentials: true,
  });

  app.setErrorHandler(errorHandler);

  app.get('/health', async () => ({
    status: 'ok',
    service: 'dawatlink-api',
    version: '1.5.0',
    timestamp: new Date().toISOString(),
  }));

  await app.register(
    async (v1) => {
      await v1.register(authRoutes);
      await v1.register(publicRoutes);
      await v1.register(eventRoutes);
      await v1.register(aiRoutes);
      await v1.register(paymentRoutes);
    },
    { prefix: '/api/v1' }
  );

  return app;
}
