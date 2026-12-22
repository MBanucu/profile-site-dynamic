import { error, json } from '@sveltejs/kit';
import { privateStats } from '../../../../lib/server/stats';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ request }) => {
  const stats = privateStats(request);
  if (!stats) error(401, 'Unauthorized');
  return json(stats, { headers: { 'cache-control': 'no-store' } });
};
