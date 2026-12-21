import { handleWithFastify } from '@/lib/fastifyBridge';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  return handleWithFastify(req);
}
