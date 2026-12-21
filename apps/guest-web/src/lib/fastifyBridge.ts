import { buildServer } from '@dawatlink/api/server';

type FastifyApp = Awaited<ReturnType<typeof buildServer>>;
let appPromise: Promise<FastifyApp> | null = null;

async function getFastifyApp(): Promise<FastifyApp> {
  if (!appPromise) {
    appPromise = buildServer().then(async (app) => {
      await app.ready();
      return app;
    });
  }
  return appPromise;
}

export async function handleWithFastify(req: Request): Promise<Response> {
  const app = await getFastifyApp();
  const url = new URL(req.url);
  const pathWithQuery = `${url.pathname}${url.search}`;

  const headers: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
  const payload = hasBody ? Buffer.from(await req.arrayBuffer()) : undefined;

  const res = await app.inject({
    method: req.method as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS' | 'HEAD',
    url: pathWithQuery,
    headers,
    payload,
  });

  const responseHeaders = new Headers();
  for (const [key, value] of Object.entries(res.headers)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      for (const v of value) responseHeaders.append(key, String(v));
    } else {
      responseHeaders.set(key, String(value));
    }
  }

  return new Response(new Uint8Array(res.rawPayload), {
    status: res.statusCode,
    headers: responseHeaders,
  });
}
