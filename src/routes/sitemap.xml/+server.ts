import { JOBS } from '../../lib/work';
import { PROJECTS } from '../../lib/projects';
import { EDUCATION } from '../../lib/education';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
  const paths = [
    '/', '/work', '/projects', '/education', '/timeline', '/gallery', '/how-it-works',
    '/contact', '/housing', '/housing/mietangebot', '/imprint', '/privacy',
    ...JOBS.map((j) => `/work/${j.slug}`),
    ...PROJECTS.map((p) => `/projects/${p.slug}`),
    '/projects/agent-group-chat/architecture',
    '/projects/agent-group-chat/routing',
    '/projects/agent-group-chat/bridges',
    '/projects/agent-group-chat/data-model',
    '/projects/agent-group-chat/use-cases',
    '/projects/agent-group-chat/decisions',
    ...EDUCATION.map((e) => `/education/${e.slug}`)
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${url.origin}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml' } });
};
