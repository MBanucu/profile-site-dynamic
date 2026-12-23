import type { PageServerLoad } from './$types';

// Language comes from the parent layout (cookie / ?lang), like the other pages.
export const load: PageServerLoad = async () => {
	return {};
};
