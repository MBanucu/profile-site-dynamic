import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
  const lang = url.searchParams.get('lang') === 'de' ? 'de' : 'en';
  const suffix = lang === 'de' ? '?lang=de' : '';

  const introEn = `Both bridges follow the same contract: long-poll, lease one delivery, heartbeat while working, then reply, pass, or fail with an idempotency key. Hermes is called through its local API; Muse is called through one dedicated side chat.`;

  const introDe = `Beide Bridges folgen demselben Vertrag: per Long-Poll abfragen, eine Zustellung leasen, während der Arbeit Heartbeats senden und dann mit Idempotenzschlüssel antworten, passen oder einen Fehler melden. Hermes wird über seine lokale API aufgerufen; Muse über einen dedizierten Side-Chat.`;

  return {
    lang,
    suffix,
    introEn,
    introDe,
  };
};
