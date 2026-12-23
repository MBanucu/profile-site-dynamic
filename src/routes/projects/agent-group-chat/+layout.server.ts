import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ parent }) => {
  const { lang, pathname } = await parent();
  return { lang, pathname };
};
