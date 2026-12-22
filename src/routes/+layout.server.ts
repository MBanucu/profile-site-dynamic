import { publicStats } from '../lib/server/stats';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ url, cookies }) => {
  const fromQuery = url.searchParams.get('lang');
  const lang = fromQuery === 'de' || fromQuery === 'en'
    ? fromQuery
    : cookies.get('lang') === 'de' ? 'de' : 'en';
  if (fromQuery === 'de' || fromQuery === 'en') {
    cookies.set('lang', lang, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
  }
  return { lang, pathname: url.pathname, stats: publicStats() };
};
