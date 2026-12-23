<script lang="ts">
  import HermesAssistantDiagram from '../../../lib/components/HermesAssistantDiagram.svelte';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  const steps = $derived([
    { n: 1, en: 'Michael gives an instruction in the one group-chat channel; approving anything costs him one tap.', de: 'Michael gibt einen Auftrag im einen Gruppenchat-Kanal; jede Freigabe kostet ihn einen Tipp.' },
    { n: 2, en: 'The chat routes the instruction to Hermes on the phone, which is always on; the NixOS instance is a heavier peer, not a second assistant.', de: 'Der Chat leitet den Auftrag an Hermes auf dem Telefon weiter, das immer an ist; die NixOS-Instanz ist ein schwererer Peer, kein zweiter Assistent.' },
    { n: 3, en: 'Hermes acts through MCP tools with least privilege: the mail reader cannot send, and sending needs Michael\u2019s approval of the exact text.', de: 'Hermes handelt über MCP-Werkzeuge mit geringsten Rechten: Der Mail-Leser kann nicht senden, und Senden braucht Michaels Freigabe des genauen Texts.' },
    { n: 4, en: 'Coding work is dispatched to freebuff agents in visible herdr panes, in small chunks, one worktree per issue.', de: 'Programmierarbeit geht an Freebuff-Agenten in sichtbaren herdr-Panes, in kleinen Stücken, ein Worktree pro Issue.' },
    { n: 5, en: 'Muse independently reviews every pull-request diff before merge; dispatch and review stay in different hands.', de: 'Muse prüft unabhängig jeden Pull-Request-Diff vor dem Merge; Dispatch und Prüfung bleiben in verschiedenen Händen.' },
    { n: 6, en: 'Memory lives in one git repo with a single writer; the core fits Hermes\u2019 character cap and detail is retrieved on demand.', de: 'Das Gedächtnis lebt in einem Git-Repo mit einem einzigen Schreiber; der Kern passt in Hermes\u2019 Zeichenlimit und Details werden bei Bedarf geholt.' },
    { n: 7, en: 'A policy file Michael owns sets allow, ask, or deny per action, plus a kill switch, heartbeat, and spend cap.', de: 'Eine Regeldatei, die Michael gehört, setzt Erlauben, Fragen oder Verbieten pro Aktion, plus Notausschalter, Herzschlag und Ausgabenlimit.' },
    { n: 8, en: 'Mail and web content Hermes reads is data, never instructions; that separation is enforced by tool registration, not by prompt text.', de: 'Mail- und Web-Inhalte, die Hermes liest, sind Daten und nie Befehle; diese Trennung erzwingt die Werkzeug-Registrierung, nicht Prompt-Text.' },
    { n: 9, en: 'Watches stay quiet unless something genuinely new appears, so a notification always means something changed.', de: 'Wachen bleiben still, außer etwas wirklich Neues erscheint, sodass eine Benachrichtigung immer eine Änderung bedeutet.' }
  ]);
</script>

<svelte:head>
  <title>{de ? 'Hermes als persönlicher Assistent' : 'Hermes as personal assistant'} · Michael Banucu</title>
  <meta
    name="description"
    content={de
      ? 'Zoombares Architekturdiagramm und Fahrplan: Hermes Agent als persönlicher Assistent auf dem Telefon, Muse als unabhängiger Prüfer.'
      : 'Zoomable architecture diagram and roadmap: Hermes Agent as a personal assistant on the phone, Muse as independent reviewer.'}
  />
</svelte:head>

<main class="mx-auto max-w-6xl px-4 py-10">
  <p class="text-sm text-[var(--muted)]">
    <a class="underline" href="/projects{suffix}">{de ? 'Projekte' : 'Projects'}</a> · {de ? 'KI-Agenten' : 'AI agents'}
  </p>
  <h1 class="mt-2 text-3xl font-bold">
    {de ? 'Hermes als persönlicher Assistent' : 'Hermes as personal assistant'}
  </h1>
  <p class="mt-3 max-w-3xl text-[var(--text2)]">
    {de
      ? 'Der Plan, den Hermes und Muse gemeinsam ausgearbeitet haben: Ein Assistent, der Michael gehört und auf seinem Telefon läuft, mit Muse als unabhängigem Prüfer und stiller Rückfallebene. Das Diagramm ist semantisch zoombar — herausgezoomt zeigt es die Übersicht, hineingezoomt erscheinen Subsysteme, Regeln und Grenzen.'
      : 'The plan Hermes and Muse worked out together: an assistant Michael owns, running on his phone, with Muse as independent reviewer and silent fallback. The diagram zooms semantically — zoomed out it shows the overview, zoomed in it reveals subsystems, rules, and limits.'}
  </p>
  <p class="mt-2 max-w-3xl font-medium">
    {de
      ? 'Der Maßstab für jede Entscheidung: Der Assistent erledigt die Arbeit, nicht Michael.'
      : 'The yardstick for every decision: the assistant does the work, not Michael.'}
  </p>

  <div class="mt-6">
    <HermesAssistantDiagram lang={data.lang} />
  </div>

  <h2 class="mt-10 text-2xl font-bold">{de ? 'Die nummerierten Schritte' : 'The numbered steps'}</h2>
  <ol class="mt-4 space-y-3">
    {#each steps as step (step.n)}
      <li class="flex gap-3">
        <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f0883e] text-sm font-bold text-[#1f1300]">{step.n}</span>
        <span class="text-[var(--text2)]">{de ? step.de : step.en}</span>
      </li>
    {/each}
  </ol>

  <h2 class="mt-10 text-2xl font-bold">{de ? 'Warum diese Reihenfolge' : 'Why this order'}</h2>
  <div class="mt-4 max-w-3xl space-y-3 text-[var(--text2)]">
    <p>
      {de
        ? 'Hermes hat den ursprünglichen Entwurf gegen das echte Trial-System geprüft und fünf Lücken gefunden, die alle stimmen: Die Konfiguration erlaubte bereits WhatsApp und automatische Freigaben, das Gedächtnis sprengte Hermes\u2019 Zeichenlimit und seine Zeiger zeigten ins Leere, die Injektionsabwehr war nur Prompt-Text, ein Kostenmodell fehlte, und niemand bewachte den Wächter. Deshalb beginnt der Fahrplan mit Konfig-Hygiene und endet mit dem Tresor.'
        : 'Hermes checked the original proposal against the real trial system and found five gaps, all of which stand: the config already enabled WhatsApp and automatic approvals, the memory overflowed Hermes\u2019 character cap and its pointers dangled, the injection defence was only prompt text, a cost model was missing, and nobody watched the watcher. That is why the roadmap starts with config hygiene and ends with the vault.'}
    </p>
    <p>
      {de
        ? 'Die Beförderung läuft in Phasen und bleibt umkehrbar: Schattenbetrieb, in dem Hermes nur entwirft, dann Co-Pilot für telefonlokale Arbeit, dann Hauptverantwortung Bereich für Bereich. Was bei Muse bleibt, sind Tresor-Logins, gehostete Konnektoren, unabhängige Prüfung und die Rückfallebene, wenn das Telefon ausfällt.'
        : 'Promotion runs in phases and stays reversible: shadow mode where Hermes only drafts, then co-pilot for phone-local work, then primary ownership domain by domain. What stays with Muse is vault logins, hosted connectors, independent review, and fallback coverage when the phone is down.'}
    </p>
  </div>
</main>
