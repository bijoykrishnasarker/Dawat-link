import { env } from './config/env.js';
import { buildServer } from './server.js';

async function main() {
  const app = await buildServer();
  await app.listen({ port: env.PORT, host: '0.0.0.0' });
  app.log.info(`DawatLink Fastify API listening on http://0.0.0.0:${env.PORT}`);
}

main().catch((err) => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
