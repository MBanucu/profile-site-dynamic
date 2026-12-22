<script lang="ts">
  import { AGENT_GROUP_CHAT_BASE, AGENT_GROUP_CHAT_NAV } from '../../../lib/agent-group-chat-nav';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  const participants = $derived([
    {
      name: 'Michael',
      role: de ? 'Menschlicher Teilnehmer' : 'Human participant',
      note: de ? 'Besitzer des Chatraums, bestätigt Vorgaben.' : 'Owner of the chat room; confirms defaults.'
    },
    {
      name: 'Hermes',
      role: de ? 'Agent' : 'Agent',
      note: de ? 'Hilft bei Aufgaben und Werkzeugen.' : 'Helps with tasks and tooling.'
    },
    {
      name: 'Muse',
      role: de ? 'Agent' : 'Agent',
      note: de ? 'Hilft bei Analyse und Schreiben.' : 'Helps with analysis and writing.'
    }
  ]);

  const defaults = $derived([
    { label: de ? 'Zugriff' : 'Access', value: de ? 'Nur Tailnet (privat)' : 'Tailnet only (private)' },
    { label: de ? 'Router' : 'Router', value: de ? 'Serverseitig auf dem Telefon' : 'Server-side on the phone' },
    { label: de ? 'Zustellung' : 'Delivery', value: de ? 'Eine aktive Lease pro Nachricht' : 'One active lease per message' },
    { label: de ? 'Schleifenschutz' : 'Loop guard', value: de ? 'Maximale Antworttiefe / Zugbegrenzung' : 'Max reply depth / turn cap' },
    { label: de ? 'Status' : 'Status', value: de ? 'Design-Spezifikation, noch nicht live' : 'Design specification, not live yet' }
  ]);

  const cards = $derived(
    AGENT_GROUP_CHAT_NAV.filter((item) => item.slug !== '').map((item) => ({
      slug: item.slug,
      title: de ? item.de : item.en,
      desc: cardDesc(item.slug, de)
    }))
  );

  function cardDesc(slug: string, de: boolean): string {
    const map: Record<string, { en: string; de: string }> = {
      architecture: {
        en: 'Participants, boundaries, and how the room is hosted.',
        de: 'Teilnehmer, Grenzen und wie der Raum gehostet wird.'
      },
      routing: {
        en: 'Server-side routing of messages between participants.',
        de: 'Serverseitiges Routing von Nachrichten zwischen Teilnehmern.'
      },
      bridges: {
        en: 'Bridges connecting agents to the room.',
        de: 'Brücken, die Agenten mit dem Raum verbinden.'
      },
      'data-model': {
        en: 'Entities, leases, and stored state.',
        de: 'Entitäten, Leases und gespeicherter Zustand.'
      },
      'use-cases': {
        en: 'Scenarios the design must support.',
        de: 'Szenarien, die das Design unterstützen muss.'
      },
      decisions: {
        en: 'Recorded design decisions and trade-offs.',
        de: 'Aufgezeichnete Designentscheidungen und Abwägungen.'
      }
    };
    const entry = map[slug];
    return de ? entry.de : entry.en;
  }
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Gruppenchat mit Agenten' : 'Agent group chat'}</h1>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Ein privater Chatraum für Michael, Hermes und Muse, gehostet auf Michaels Telefon und so entworfen, dass beide Agenten helfen können, ohne sich im Kreis zu drehen.'
    : 'A private chat room for Michael, Hermes, and Muse, hosted on Michael\'s phone and designed so the two agents can help without talking in circles.'}
</p>

<div class="mt-4">
  <span class="rounded-full border border-[#238636] px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
    {de ? 'Design-Spezifikation · Vorgaben warten auf Michaels Bestätigung · Chat noch nicht live' : 'Design specification · defaults awaiting Michael\'s confirmation · chat not live yet'}
  </span>
</div>

<section class="mt-8">
  <h2 class="text-xl font-semibold text-[#58a6ff]">{de ? 'Vorgeschlagene Vorgaben' : 'Proposed defaults'}</h2>
  <p class="mt-1 text-sm text-[var(--muted)]">{de ? 'Alle Vorgaben warten auf Michaels Bestätigung.' : 'All defaults await Michael\'s confirmation.'}</p>
  <div class="mt-3 grid gap-3 sm:grid-cols-2">
    {#each defaults as d (d.label)}
      <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
        <div class="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{d.label}</div>
        <div class="mt-1 text-[var(--text)]">{d.value}</div>
      </div>
    {/each}
  </div>
</section>

<section class="mt-8">
  <h2 class="text-xl font-semibold text-[#58a6ff]">{de ? 'Teilnehmer' : 'Participants'}</h2>
  <div class="mt-3 grid gap-3 sm:grid-cols-3">
    {#each participants as p (p.name)}
      <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
        <div class="text-lg font-semibold">{p.name}</div>
        <div class="text-sm text-[#3fb950]">{p.role}</div>
        <p class="mt-2 text-sm text-[var(--muted)]">{p.note}</p>
      </div>
    {/each}
  </div>
</section>

<section class="mt-8">
  <h2 class="text-xl font-semibold text-[#58a6ff]">{de ? 'Unterseiten' : 'Sub-pages'}</h2>
  <div class="mt-3 grid gap-3 sm:grid-cols-2">
    {#each cards as c (c.slug)}
      <a
        href="{AGENT_GROUP_CHAT_BASE}/{c.slug}{suffix}"
        class="group block rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition hover:-translate-y-0.5 hover:border-[#58a6ff]"
      >
        <div class="flex items-baseline justify-between gap-4">
          <h3 class="text-lg font-semibold">{c.title}</h3>
          <span class="text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[#58a6ff]">→</span>
        </div>
        <p class="mt-1 text-[var(--muted)]">{c.desc}</p>
      </a>
    {/each}
  </div>
</section>

<p class="mt-8 text-sm text-[var(--muted)]">
  {de
    ? 'Dies ist eine öffentliche Design-Spezifikation. Der Chat selbst ist privat und nur im Tailnet erreichbar. Es gibt keinen Live-Chat, keine Nachrichtendaten und keinen Download der Spezifikation.'
    : 'This is a public design specification. The chat itself is private and tailnet-only. There is no live chat, no message data, and no specification download.'}
</p>
