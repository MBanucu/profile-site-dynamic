import { json } from '@sveltejs/kit';
import { messageCount } from '../../../lib/server/db';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
  return json({
    ok: true,
    service: 'profile-site-dynamic-prototype',
    node: process.version,
    platform: `${process.platform}/${process.arch}`,
    messages: messageCount(),
    uptimeSeconds: Math.round(process.uptime()),
    time: new Date().toISOString()
  });
};
