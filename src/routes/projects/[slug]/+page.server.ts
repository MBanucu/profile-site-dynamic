import { error } from '@sveltejs/kit';
import { PROJECTS } from '../../../lib/projects';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) error(404, 'Not found');
  return { project };
};
