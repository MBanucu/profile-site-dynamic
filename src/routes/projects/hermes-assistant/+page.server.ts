import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
  const { lang } = await parent();
  return { lang };
};
