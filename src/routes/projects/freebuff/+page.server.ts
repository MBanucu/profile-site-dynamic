import { error } from '@sveltejs/kit';
import { envPage } from '../../../lib/env';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  const page = envPage('freebuff', 'index');
  if (!page) error(404, 'Not found');
  return { env: 'freebuff', slug: 'index', page };
};
