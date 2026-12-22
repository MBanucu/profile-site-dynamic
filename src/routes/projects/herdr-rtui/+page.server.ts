import { error } from '@sveltejs/kit';
import { envPage } from '../../../lib/env';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  const page = envPage('herdr-rtui', 'index');
  if (!page) error(404, 'Not found');
  return { env: 'herdr-rtui', slug: 'index', page };
};
