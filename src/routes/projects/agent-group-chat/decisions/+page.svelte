<script lang="ts">
  import {
    DEFAULTS,
    MVP,
    LATER,
    SECURITY,
    OPERATIONS,
    TESTS,
    FLOW,
    type Bi
  } from '../../../../lib/agent-group-chat/decisions';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
  const t = (v: Bi) => (de ? v.de : v.en);
  let activeStep = $state(1);
</script>

<svelte:head>
  <title>{de ? 'Agent-Gruppenchat — Entscheidungen' : 'Agent group chat — Decisions'}</title>
</svelte:head>

<p>
  <a href="/projects{suffix}" class="text-sm text-[#58a6ff] hover:underline">← {de ? 'Zurück zu Projekte' : 'Back to Projects'}</a>
</p>

<header class="mt-4">
  <div class="flex flex-wrap items-center gap-2">
    <span class="rounded-full border border-[#58a6ff] px-2.5 py-0.5 text-xs font-medium text-[#58a6ff]">
      {de ? 'Spezifikation' : 'Specification'}
    </span>
    <span class="rounded-full border border-[#d29922] px-2.5 py-0.5 text-xs font-medium text-[#d29922]">
      {de ? 'Standardwerte warten auf Michaels Bestätigung' : 'Defaults await Michael’s confirmation'}
    </span>
    <span class="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
      {de ? 'Chat ist noch nicht live' : 'Chat is not live yet'}
    </span>
  </div>
  <h1 class="mt-3 text-3xl font-bold tracking-tight">{de ? 'Agent-Gruppenchat: Entscheidungen' : 'Agent group chat: decisions'}</h1>
  <p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
    {de
      ? 'Diese Seite fasst die vorgeschlagenen Standardwerte, den MVP-Umfang, spätere Funktionen, Sicherheit, Betrieb und die Abnahmetests zusammen. Diese Spezifikation ist öffentlich. Der Chat selbst ist privat und nicht live.'
      : 'This page summarizes the proposed defaults, the MVP scope, later features, security, operations and the acceptance tests. This specification is public. The chat itself is private and not live.'}
  </p>
</header>

<section class="mt-8">
  <h2 class="text-2xl font-semibold text-[#58a6ff]">{de ? 'Vorgeschlagene Standardwerte' : 'Proposed defaults'}</h2>
  <p class="mt-2 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
    <span class="rounded-full border border-[#d29922] px-2.5 py-0.5 text-xs font-medium text-[#d29922]">
      {de ? 'Warten auf Michaels Bestätigung' : 'Awaiting Michael’s confirmation'}
    </span>
    <span>{de ? 'Alle Werte in diesem Abschnitt sind Vorschläge.' : 'Every value in this section is a proposal.'}</span>
  </p>
  <div class="mt-4 grid gap-3 sm:grid-cols-2">
    {#each DEFAULTS as item (item.id)}
      <article class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="font-semibold">{t(item.title)}</h3>
          <span class="rounded-full border border-[#d29922] px-2 py-0.5 text-[11px] font-medium text-[#d29922]">
            {de ? 'Bestätigung ausstehend' : 'Pending confirmation'}
          </span>
        </div>
        <p class="mt-1.5 text-sm leading-relaxed text-[var(--text2)]">{t(item.detail)}</p>
      </article>
    {/each}
  </div>
</section>

<section class="mt-10">
  <h2 class="text-2xl font-semibold text-[#58a6ff]">{de ? 'So läuft eine Runde ab' : 'How a round flows'}</h2>
  <p class="mt-2 text-sm text-[var(--muted)]">
    {de ? 'Wähle einen Schritt, um Sender und Empfänger zu sehen.' : 'Choose a step to see the sender and receiver.'}
  </p>
  <div class="mt-4 flex flex-wrap gap-1.5" role="group" aria-label={de ? 'Schritt' : 'Step'}>
    {#each FLOW as step (step.n)}
      <button
        type="button"
        onclick={() => (activeStep = step.n)}
        aria-pressed={activeStep === step.n}
        class="rounded-full px-3 py-1 text-sm transition {activeStep === step.n
          ? 'bg-[#1f6feb] font-semibold text-white'
          : 'border border-[var(--line)] text-[var(--text2)] hover:border-[#58a6ff]'}"
      >{step.n}. {step.from} → {step.to}</button>
    {/each}
  </div>
  <ol class="mt-4 space-y-2">
    {#each FLOW as step (step.n)}
      <li
        class="rounded-xl border bg-[var(--card)] p-3.5 transition {activeStep === step.n
          ? 'border-[#d29922] ring-1 ring-[#d29922]'
          : 'border-[var(--line)] opacity-60'}"
      >
        <div class="flex flex-wrap items-center gap-2 text-sm">
          <span class="rounded-full bg-[#1f6feb] px-2 py-0.5 text-xs font-semibold text-white">{step.n}</span>
          <span class="font-semibold {activeStep === step.n ? '' : 'text-[var(--text2)]'}">{step.from}</span>
          <span aria-hidden="true" class={activeStep === step.n ? 'text-[#d29922]' : 'text-[var(--muted)]'}>→</span>
          <span class="font-semibold {activeStep === step.n ? '' : 'text-[var(--text2)]'}">{step.to}</span>
        </div>
        <p class="mt-1.5 text-sm leading-relaxed text-[var(--text2)]">{t(step.label)}</p>
      </li>
    {/each}
  </ol>
</section>

<section class="mt-10">
  <h2 class="text-2xl font-semibold text-[#58a6ff]">{de ? 'MVP und später' : 'MVP versus later'}</h2>
  <div class="mt-4 grid gap-4 lg:grid-cols-2">
    <div class="rounded-xl border border-[#238636] bg-[var(--card)] p-5">
      <h3 class="flex flex-wrap items-center gap-2 text-lg font-semibold">
        {de ? 'MVP' : 'MVP'}
        <span class="rounded-full border border-[#238636] px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
          {de ? 'Erste Version' : 'First release'}
        </span>
      </h3>
      <ul class="mt-3 space-y-2.5">
        {#each MVP as item (item.id)}
          <li class="border-t border-[var(--line)] pt-2.5 first:border-t-0 first:pt-0">
            <p class="text-sm font-semibold">{t(item.title)}</p>
            <p class="text-sm leading-relaxed text-[var(--text2)]">{t(item.detail)}</p>
          </li>
        {/each}
      </ul>
    </div>
    <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
      <h3 class="flex flex-wrap items-center gap-2 text-lg font-semibold">
        {de ? 'Später' : 'Later'}
        <span class="rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
          {de ? 'Nicht im MVP' : 'Not in the MVP'}
        </span>
      </h3>
      <ul class="mt-3 space-y-2.5">
        {#each LATER as item (item.id)}
          <li class="border-t border-[var(--line)] pt-2.5 first:border-t-0 first:pt-0">
            <p class="text-sm font-semibold">{t(item.title)}</p>
            <p class="text-sm leading-relaxed text-[var(--text2)]">{t(item.detail)}</p>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<section class="mt-10">
  <h2 class="text-2xl font-semibold text-[#58a6ff]">{de ? 'Sicherheit' : 'Security'}</h2>
  <div class="mt-4 grid gap-3 sm:grid-cols-2">
    {#each SECURITY as item (item.id)}
      <article class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
        <h3 class="font-semibold">{t(item.title)}</h3>
        <p class="mt-1.5 text-sm leading-relaxed text-[var(--text2)]">{t(item.detail)}</p>
      </article>
    {/each}
  </div>
</section>

<section class="mt-10">
  <h2 class="text-2xl font-semibold text-[#58a6ff]">{de ? 'Betrieb' : 'Operations'}</h2>
  <div class="mt-4 grid gap-3 sm:grid-cols-2">
    {#each OPERATIONS as item (item.id)}
      <article class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
        <h3 class="font-semibold">{t(item.title)}</h3>
        <p class="mt-1.5 text-sm leading-relaxed text-[var(--text2)]">{t(item.detail)}</p>
      </article>
    {/each}
  </div>
</section>

<section class="mt-10">
  <h2 class="text-2xl font-semibold text-[#58a6ff]">{de ? 'Abnahmetests' : 'Acceptance-test checklist'}</h2>
  <p class="mt-2 text-sm text-[var(--muted)]">
    {de ? 'Zusammenfassung der Tests, die der Chat bestehen muss.' : 'Summary of the tests the chat must pass.'}
  </p>
  <ul class="mt-4 space-y-2">
    {#each TESTS as item (item.id)}
      <li class="flex gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
        <span class="mt-0.5 text-[#3fb950]" aria-hidden="true">☐</span>
        <div>
          <p class="text-sm font-semibold">{t(item.title)}</p>
          <p class="text-sm leading-relaxed text-[var(--text2)]">{t(item.detail)}</p>
        </div>
      </li>
    {/each}
  </ul>
</section>

<p class="mt-10 rounded-xl border border-dashed border-[var(--line)] p-4 text-sm text-[var(--muted)]">
  {de
    ? 'Stand: Spezifikation. Die Standardwerte warten auf Michaels Bestätigung, und der Chat ist noch nicht live. Diese Seite enthält keinen Link zum Chat und keine Chat-Daten.'
    : 'Status: specification. The defaults await Michael’s confirmation, and the chat is not live yet. This page has no chat link and no chat data.'}
</p>
