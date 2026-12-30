import { redirect, type Handle } from '@sveltejs/kit';

// Old static-site URLs keep working after cutover.
const REDIRECTS: Record<string, string> = {
  '/index.html': '/',
  '/work.html': '/work',
  '/projects.html': '/projects',
  '/education.html': '/education',
  '/timeline.html': '/timeline',
  '/diagrams.html': '/how-it-works',
  '/contact.html': '/contact',
  '/imprint.html': '/imprint',
  '/privacy.html': '/privacy',
  '/freebuff.html': '/projects/freebuff',
  '/freebuff-fork.html': '/projects/freebuff',
  '/freebuff-discussions.html': '/projects/freebuff',
  '/freebuff-pull-requests.html': '/projects/freebuff',
  '/freebuff-documentation.html': '/projects/freebuff',
  '/lifecycle.html': '/projects/freebuff',
  '/mietangebot': '/housing/mietangebot'
};

export const handle: Handle = async ({ event, resolve }) => {
  const target = REDIRECTS[event.url.pathname];
  if (target) redirect(301, target + event.url.search);
  return resolve(event);
};
