import { error } from '@sveltejs/kit';
import { EDUCATION } from '../../../lib/education';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const entry = EDUCATION.find((e) => e.slug === params.slug);
  if (!entry) error(404, 'Not found');
  return { entry };
};
