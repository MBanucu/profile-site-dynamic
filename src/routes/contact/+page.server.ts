import { fail } from '@sveltejs/kit';
import { addMessage } from '../../lib/server/db';
import type { Actions } from './$types';

// Per-IP rate limit: at most 5 messages per hour.
const hits = new Map<string, number[]>();

export const actions: Actions = {
  contact: async ({ request, getClientAddress }) => {
    const data = await request.formData();
    if (String(data.get('website') ?? '').trim()) return { success: true }; // honeypot
    const ip = getClientAddress();
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
    if (recent.length >= 5) {
      return fail(429, { error: 'Too many messages from this address. Please try again later.' });
    }
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const body = String(data.get('body') ?? '').trim();
    if (!name || !email.includes('@') || body.length < 3) {
      return fail(400, { error: 'Please fill in name, a valid email, and a message.' });
    }
    recent.push(now);
    hits.set(ip, recent);
    addMessage(name, email, body);
    return { success: true };
  }
};
