import { error } from '@sveltejs/kit';
import { JOBS } from '../../../lib/work';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const job = JOBS.find((j) => j.slug === params.slug);
  if (!job) error(404, 'Not found');
  return { job };
};
