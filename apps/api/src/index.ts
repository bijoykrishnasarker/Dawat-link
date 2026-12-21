import type { IncomingMessage, ServerResponse } from 'node:http';
import { env } from './config/env.js';
import { buildServer } from './server.js';

let appPromise: ReturnType<typeof buildServer> | null = null;

function getApp() {
  if (!appPromise) {
    appPromise = buildServer();
  }
  return appPromise;
}

// Vercel Serverless / Node entrypoint
export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const app = await getApp();
  await app.ready();
  app.server.emit('request', req, res);
}

// Standard Node / local dev server startup
if (!process.env.VERCEL) {
  getApp()
    .then(async (app) => {
      await app.listen({ port: env.PORT, host: '0.0.0.0' });
      app.log.info(`DawatLink Fastify API listening on http://0.0.0.0:${env.PORT}`);
    })
    .catch((err) => {
      console.error('Fatal startup error:', err);
      process.exit(1);
    });
}
