import { error } from '@sveltejs/kit';
import { envPage } from '../../../../lib/env';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const page = envPage('freebuff', params.page);
  if (!page) error(404, 'Not found');
  return { env: 'freebuff', slug: params.page, page };
};
