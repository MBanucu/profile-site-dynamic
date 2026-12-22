import { json } from '@sveltejs/kit';
import { publicStats } from '../../../../lib/server/stats';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () =>
  json(publicStats(), { headers: { 'cache-control': 'no-store' } });
