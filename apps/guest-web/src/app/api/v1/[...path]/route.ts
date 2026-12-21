import { handleWithFastify } from '@/lib/fastifyBridge';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  return handleWithFastify(req);
}

export async function POST(req: Request) {
  return handleWithFastify(req);
}

export async function PUT(req: Request) {
  return handleWithFastify(req);
}

export async function PATCH(req: Request) {
  return handleWithFastify(req);
}

export async function DELETE(req: Request) {
  return handleWithFastify(req);
}

export async function OPTIONS(req: Request) {
  return handleWithFastify(req);
}

export async function HEAD(req: Request) {
  return handleWithFastify(req);
}
