import data from './env-data.json';

export interface EnvPage {
  title: string;
  styles: string;
  scripts: string[];
  html_en: string;
  html_de: string;
}

export const ENVS: Record<string, { label: string; pages: { slug: string; en: string; de: string }[] }> = {
  site: {
    label: 'How this site works',
    pages: [{ slug: 'diagrams', en: 'Diagrams', de: 'Diagramme' }]
  },
  herdr: {
    label: 'herdr',
    pages: [
      { slug: 'index', en: 'Overview', de: 'Übersicht' },
      { slug: 'cheat-sheet', en: 'Cheat sheet', de: 'Cheat Sheet' },
      { slug: 'opencode-restore-test', en: 'opencode restore test', de: 'opencode-Restore-Test' },
      { slug: 'remote-interface', en: 'Remote interface', de: 'Remote-Interface' },
      { slug: 'plugin-transports', en: 'Plugin transports', de: 'Plugin-Transporte' },
      { slug: 'plugin-action-addmachine', en: 'Plugin action: add machine', de: 'Plugin-Aktion: Maschine hinzufügen' },
      { slug: 'socket-only-machines', en: 'Socket-only machines', de: 'Socket-only-Maschinen' },
      { slug: 'ssh-discovery', en: 'SSH discovery', de: 'SSH-Discovery' }
    ]
  },
  freebuff: {
    label: 'Freebuff',
    pages: [
      { slug: 'index', en: 'Overview', de: 'Übersicht' },
      { slug: 'fork', en: 'Fork and releases', de: 'Fork und Releases' },
      { slug: 'discussions', en: 'Discussions', de: 'Diskussionen' },
      { slug: 'pull-requests', en: 'Pull requests', de: 'Pull Requests' },
      { slug: 'documentation', en: 'Documentation', de: 'Dokumentation' },
      { slug: 'lifecycle', en: 'Lifecycle', de: 'Lifecycle' }
    ]
  },
  'herdr-rtui': {
    label: 'herdr-rtui',
    pages: [
      { slug: 'index', en: 'Overview', de: 'Übersicht' },
      { slug: 'accessible-terminal', en: 'Accessible terminal', de: 'Barrierefreies Terminal' }
    ]
  }
};

export function envPage(env: string, slug: string): EnvPage | undefined {
  const pages = (data as Record<string, Record<string, EnvPage>>)[env];
  return pages?.[slug];
}
