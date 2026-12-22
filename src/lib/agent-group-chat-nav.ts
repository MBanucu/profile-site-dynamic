export interface AgentGroupChatNavItem {
  slug: string;
  en: string;
  de: string;
}

export const AGENT_GROUP_CHAT_BASE = '/projects/agent-group-chat';

export const AGENT_GROUP_CHAT_NAV: AgentGroupChatNavItem[] = [
  { slug: '', en: 'Overview', de: 'Überblick' },
  { slug: 'architecture', en: 'Architecture', de: 'Architektur' },
  { slug: 'routing', en: 'Routing', de: 'Routing' },
  { slug: 'bridges', en: 'Bridges', de: 'Bridges' },
  { slug: 'data-model', en: 'Data model', de: 'Datenmodell' },
  { slug: 'use-cases', en: 'Use cases', de: 'Anwendungsfälle' },
  { slug: 'decisions', en: 'Decisions', de: 'Entscheidungen' }
];
