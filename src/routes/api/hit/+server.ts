import { recordHit } from '../../../lib/server/stats';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
  let payload: Record<string, unknown> = {};
  try { payload = await request.json(); } catch { /* empty beacon */ }
  recordHit(request, payload);
  return new Response(null, { status: 204 });
};
