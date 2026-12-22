import { fail } from '@sveltejs/kit';
import { addMessage, bumpCounter, listEntries, messageCount } from '../lib/server/db';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
  const lang = url.searchParams.get('lang') === 'de' ? 'de' : 'en';
  return {
    lang,
    entries: listEntries(),
    messages: messageCount(),
    renderedAt: new Date().toISOString(),
    node: process.version,
    platform: `${process.platform}/${process.arch}`
  };
};

export const actions: Actions = {
  contact: async ({ request }) => {
    const data = await request.formData();
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const body = String(data.get('body') ?? '').trim();
    if (!name || !email.includes('@') || body.length < 3) {
      return fail(400, { error: 'Please fill in name, a valid email, and a message.' });
    }
    addMessage(name, email, body);
    return { success: true };
  }
};
