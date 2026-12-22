import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

const SECTIONS: Record<string, { en: string; de: string; old: string }> = {
  work: { en: 'Work', de: 'Beruf', old: 'work.html' },
  projects: { en: 'Projects', de: 'Projekte', old: 'projects.html' },
  education: { en: 'Education', de: 'Ausbildung', old: 'education.html' },
  timeline: { en: 'Timeline', de: 'Zeitstrahl', old: 'timeline.html' },
  'how-it-works': { en: 'How this site works', de: 'So funktioniert diese Seite', old: 'diagrams.html' },
  contact: { en: 'Contact', de: 'Kontakt', old: 'contact.html' },
  imprint: { en: 'Imprint', de: 'Impressum', old: 'imprint.html' },
  privacy: { en: 'Privacy', de: 'Datenschutz', old: 'privacy.html' }
};

export const load: PageServerLoad = async ({ params }) => {
  const section = SECTIONS[params.section];
  if (!section) error(404, 'Not found');
  return { section };
};
