import { error } from '@sveltejs/kit';
import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { countPdf } from '../../../lib/server/stats';
import type { RequestHandler } from './$types';

// Application-document PDFs live outside the repository, in the directory the
// old static site already serves from. Only plain *.pdf basenames are allowed.
const DOCS_DIR = process.env.DOCS_DIR ?? join(homedir(), 'phone-web', 'docs');

export const GET: RequestHandler = async ({ params, request }) => {
  if (!/^[a-z0-9][a-z0-9-]*\.pdf$/.test(params.file)) error(404, 'Not found');
  let body: Buffer;
  try {
    body = await readFile(join(DOCS_DIR, params.file));
  } catch {
    error(404, 'Not found');
  }
  countPdf(request, params.file);
  return new Response(new Uint8Array(body), {
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': `inline; filename="${params.file}"`,
      'cache-control': 'private, max-age=3600'
    }
  });
};
