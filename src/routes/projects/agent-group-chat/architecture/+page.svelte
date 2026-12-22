<script lang="ts">
  import AgentChatArchitecture from '../../../../lib/components/AgentChatArchitecture.svelte';

  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  $effect(() => {
    document.documentElement.lang = data.lang;
  });

  const introEn =
    'The public website explains the design. The chat itself is separate and private: Michael reaches it only through the tailnet, the phone stores the transcript in SQLite, and each agent receives work through its own bridge.';
  const introDe =
    'Die öffentliche Website erklärt das Design. Der Chat selbst ist getrennt und privat: Michael erreicht ihn nur über das Tailnet, das Telefon speichert den Verlauf in SQLite, und jeder Agent erhält Arbeit über seine eigene Bridge.';

  interface StepText {
    en: string;
    de: string;
  }

  const steps: StepText[] = [
    {
      en: 'Michael sends a message through tailnet-only Serve.',
      de: 'Michael sendet eine Nachricht über das nur im Tailnet erreichbare Serve.'
    },
    {
      en: 'The chat service stores the message and resolves mentions, reply routing, and the round in one SQLite transaction.',
      de: 'Der Chat-Dienst speichert die Nachricht und löst Erwähnungen, Antwort-Routing und die Runde in einer einzigen SQLite-Transaktion auf.'
    },
    {
      en: "SSE updates Michael's browser.",
      de: 'SSE aktualisiert Michaels Browser.'
    },
    {
      en: 'The Hermes bridge long-polls and leases the first delivery.',
      de: 'Die Hermes-Bridge fragt per Long-Poll ab und least die erste Zustellung.'
    },
    {
      en: 'The Hermes bridge sends the context package through the local Hermes API.',
      de: 'Die Hermes-Bridge sendet das Kontextpaket über die lokale Hermes-API.'
    },
    {
      en: 'Hermes replies or passes and the bridge posts the result with delivery ID and idempotency key.',
      de: 'Hermes antwortet oder passt, und die Bridge meldet das Ergebnis mit Zustellungs-ID und Idempotenzschlüssel.'
    },
    {
      en: "The chat service stores Hermes' reply, consumes one turn, and sends an SSE update.",
      de: 'Der Chat-Dienst speichert Hermes’ Antwort, verbraucht einen Zug und sendet eine SSE-Aktualisierung.'
    },
    {
      en: "The Muse bridge long-polls and leases the next delivery including Hermes' reply.",
      de: 'Die Muse-Bridge fragt per Long-Poll ab und least die nächste Zustellung einschließlich Hermes’ Antwort.'
    },
    {
      en: 'The Muse bridge sends one prompt for that delivery through muse-cli into the dedicated Muse side chat.',
      de: 'Die Muse-Bridge sendet einen Prompt für diese Zustellung über muse-cli in den dedizierten Muse-Seitenchat.'
    },
    {
      en: 'Muse replies with a message body or exactly PASS and the bridge posts the result.',
      de: 'Muse antwortet mit einem Nachrichtentext oder genau PASS, und die Bridge meldet das Ergebnis.'
    },
    {
      en: 'The chat service stores the reply or records the silent pass, closes or advances the round, and sends the final SSE update.',
      de: 'Der Chat-Dienst speichert die Antwort oder vermerkt das stille Passen, schließt die Runde ab oder führt sie weiter und sendet die letzte SSE-Aktualisierung.'
    }
  ];

  let step = $state(1);
  const current = $derived(steps[step - 1]);

  function go(next: number) {
    step = Math.min(steps.length, Math.max(1, next));
  }
</script>

<svelte:head>
  <title>{de ? 'Architektur des Agenten-Gruppenchats' : 'Agent group chat architecture'}</title>
</svelte:head>

<p>
  <a href="/projects{suffix}" class="text-sm text-[#58a6ff] hover:underline">
    ← {de ? 'Zurück zu Projekte' : 'Back to Projects'}
  </a>
</p>

<h1 class="mt-6 text-3xl font-bold tracking-tight">
  {de ? 'Architektur des Agenten-Gruppenchats' : 'Agent group chat architecture'}
</h1>

<p class="mt-3">
  <span class="rounded-full border border-[#238636] px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
    {de
      ? 'Design-Spezifikation · Vorgaben warten auf Michaels Bestätigung · Chat noch nicht live'
      : "Design specification · defaults await Michael's confirmation · chat not live yet"}
  </span>
</p>

<p class="mt-4 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de ? introDe : introEn}
</p>

<section class="mt-8">
  <h2 class="text-xl font-semibold text-[#58a6ff]">
    {de ? 'Schritt für Schritt' : 'Step by step'}
  </h2>
  <p class="mt-1 text-sm text-[var(--muted)]">
    {de
      ? 'Wähle einen Schritt, um den aktiven Pfeil und die beteiligten Blöcke zu sehen.'
      : 'Choose a step to see the active arrow and the blocks that take part.'}
  </p>

  <div class="mt-4">
    <AgentChatArchitecture lang={data.lang} {step} />
  </div>

  <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--muted)]">
    <span class="inline-flex items-center gap-1.5">
      <span class="inline-block h-2.5 w-5 rounded-full bg-[#f0883e]"></span>
      {de ? 'Aktiver Schritt' : 'Active step'}
    </span>
    <span class="inline-flex items-center gap-1.5">
      <span class="inline-block h-2.5 w-5 rounded-full bg-[var(--muted)] opacity-30"></span>
      {de ? 'Andere Schritte (ausgegraut)' : 'Other steps (greyed out)'}
    </span>
  </div>

  <div class="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label={de ? 'Schritte' : 'Steps'}>
    {#each steps as _, i (i)}
      <button
        type="button"
        onclick={() => go(i + 1)}
        aria-current={step === i + 1 ? 'step' : undefined}
        aria-label={de ? `Schritt ${i + 1}` : `Step ${i + 1}`}
        class="min-w-9 rounded-full border px-3 py-1 text-sm font-medium transition {step === i + 1
          ? 'border-[#f0883e] bg-[#f0883e] font-semibold text-[#1f1300]'
          : 'border-[var(--line)] bg-[var(--card)] text-[var(--text2)] hover:border-[#58a6ff]'}"
      >
        {i + 1}
      </button>
    {/each}
  </div>

  <div class="mt-3 flex flex-wrap items-center gap-2">
    <button
      type="button"
      onclick={() => go(step - 1)}
      disabled={step === 1}
      class="rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-1.5 text-sm font-medium transition hover:border-[#58a6ff] disabled:cursor-not-allowed disabled:opacity-40"
    >
      ← {de ? 'Zurück' : 'Previous'}
    </button>
    <button
      type="button"
      onclick={() => go(step + 1)}
      disabled={step === steps.length}
      class="rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-1.5 text-sm font-medium transition hover:border-[#58a6ff] disabled:cursor-not-allowed disabled:opacity-40"
    >
      {de ? 'Weiter' : 'Next'} →
    </button>
    <span class="text-sm text-[var(--muted)]" aria-live="polite">
      {de ? `Schritt ${step} von ${steps.length}` : `Step ${step} of ${steps.length}`}
    </span>
  </div>

  <div
    class="mt-4 flex min-h-[13rem] flex-col justify-center rounded-xl border border-[var(--line)] bg-[var(--card)] p-4 sm:min-h-[9rem]"
    aria-live="polite"
  >
    <div class="text-xs font-semibold uppercase tracking-wide text-[#f0883e]">
      {de ? `Schritt ${step} von ${steps.length}` : `Step ${step} of ${steps.length}`}
    </div>
    <p class="mt-2 leading-relaxed text-[var(--text)]">{de ? current.de : current.en}</p>
  </div>
</section>

<section class="mt-8">
  <h2 class="text-xl font-semibold text-[#58a6ff]">{de ? 'Grenzen' : 'Boundaries'}</h2>
  <div class="mt-3 grid gap-3 sm:grid-cols-2">
    <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
      <h3 class="font-semibold">{de ? 'Privat und nur im Tailnet' : 'Private and tailnet-only'}</h3>
      <p class="mt-1 text-sm text-[var(--muted)]">
        {de
          ? 'Michaels Browser erreicht die Chat-UI nur über Tailscale Serve im Tailnet. Das Telefon hält den Verlauf in SQLite mit WAL.'
          : "Michael's browser reaches the chat UI only through Tailscale Serve on the tailnet. The phone keeps the transcript in SQLite with WAL."}
      </p>
    </div>
    <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
      <h3 class="font-semibold">{de ? 'Getrennte öffentliche Website' : 'Separate public website'}</h3>
      <p class="mt-1 text-sm text-[var(--muted)]">
        {de
          ? 'Die öffentliche Website läuft über Tailscale Funnel. Sie zeigt nur dieses Design und hat keine Verbindung zum privaten Chat.'
          : 'The public website runs through Tailscale Funnel. It shows only this design and has no connection to the private chat.'}
      </p>
    </div>
    <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
      <h3 class="font-semibold">{de ? 'Hermes im Telefon' : 'Hermes on the phone'}</h3>
      <p class="mt-1 text-sm text-[var(--muted)]">
        {de
          ? 'Die Hermes-Bridge schickt das Kontextpaket über die lokale Hermes-API an den Hermes-Agenten und meldet Antwort oder Passen mit Zustellungs-ID und Idempotenzschlüssel.'
          : 'The Hermes bridge sends the context package through the local Hermes API to the Hermes agent, then posts the reply or pass with delivery ID and idempotency key.'}
      </p>
    </div>
    <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
      <h3 class="font-semibold">{de ? 'Muse außerhalb des Telefons' : 'Muse outside the phone'}</h3>
      <p class="mt-1 text-sm text-[var(--muted)]">
        {de
          ? 'Die Muse-Bridge sendet einen Prompt über muse-cli in den dedizierten Muse-Seitenchat. Muse antwortet mit einem Nachrichtentext oder genau PASS.'
          : 'The Muse bridge sends one prompt through muse-cli into the dedicated Muse side chat. Muse replies with a message body or exactly PASS.'}
      </p>
    </div>
  </div>
</section>

<p class="mt-8 text-sm text-[var(--muted)]">
  {de
    ? 'Dies ist eine öffentliche Design-Spezifikation, deren Vorgaben noch auf Michaels Bestätigung warten. Der Chat ist noch nicht live; diese Seite enthält keinen Chat-Link, keine Nachrichtendaten und keinen Spezifikations-Download.'
    : "This is a public design specification whose defaults still await Michael's confirmation. The chat is not live yet; this page contains no chat link, no message data, and no specification download."}
</p>
