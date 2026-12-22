<script lang="ts">
  import { USE_CASES } from '../../../../lib/agent-group-chat/use-cases';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
</script>

<svelte:head>
  <title>{de ? 'Anwendungsfälle des Agenten-Gruppenchats' : 'Agent group chat use cases'}</title>
</svelte:head>

<p>
  <a href="/projects/agent-group-chat{suffix}" class="text-sm text-[#58a6ff] hover:underline">
    ← {de ? 'Zurück zu Gruppenchat mit Agenten' : 'Back to Agent group chat'}
  </a>
</p>

<h1 class="mt-4 text-3xl font-bold tracking-tight">
  {de ? 'Anwendungsfälle' : 'Use cases'}
</h1>

<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Acht Szenarien, die das Design tragen muss. Jede Karte nennt Auslöser, Routing, sichtbares Ergebnis und die Invariante, die das Verhalten begrenzt.'
    : 'Eight scenarios the design must support. Each card states the trigger, the routing, the visible outcome, and the invariant that bounds the behaviour.'}
</p>

<div class="mt-4">
  <span class="rounded-full border border-[#238636] px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
    {de
      ? 'Design-Spezifikation · Vorgaben warten auf Michaels Bestätigung · Chat noch nicht live'
      : "Design specification · defaults await Michael's confirmation · chat not live yet"}
  </span>
</div>

<section class="mt-8 space-y-4">
  {#each USE_CASES as uc (uc.n)}
    <article class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-full bg-[#1f6feb] px-2.5 py-0.5 text-xs font-semibold text-white">
          {de ? 'Szenario' : 'Scenario'} {uc.n}
        </span>
        <h2 class="text-lg font-semibold">{de ? uc.title_de : uc.title_en}</h2>
      </div>

      <dl class="mt-4 space-y-3">
        <div>
          <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            {de ? 'Auslöser' : 'Trigger'}
          </dt>
          <dd class="mt-0.5 text-[var(--text2)]">{de ? uc.trigger_de : uc.trigger_en}</dd>
        </div>
        <div>
          <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            {de ? 'Routing' : 'Routing'}
          </dt>
          <dd class="mt-0.5 text-[var(--text2)]">{de ? uc.routing_de : uc.routing_en}</dd>
        </div>
        <div>
          <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            {de ? 'Sichtbares Ergebnis' : 'Visible outcome'}
          </dt>
          <dd class="mt-0.5 text-[var(--text2)]">{de ? uc.outcome_de : uc.outcome_en}</dd>
        </div>
        <div class="rounded-lg border-l-4 border-[#f0883e] bg-[#f0883e]/10 px-3 py-2">
          <dt class="text-xs font-semibold uppercase tracking-wide text-[#f0883e]">
            {de ? 'Invariant' : 'Invariant'}
          </dt>
          <dd class="mt-0.5 font-medium text-[var(--text)]">{de ? uc.invariant_de : uc.invariant_en}</dd>
        </div>
      </dl>
    </article>
  {/each}
</section>

<p class="mt-8 text-sm text-[var(--muted)]">
  {de
    ? 'Dies ist eine öffentliche Design-Spezifikation. Der Chat selbst ist privat und nur im Tailnet erreichbar. Es gibt keinen Live-Chat, keine Nachrichtendaten und keinen Download der Spezifikation.'
    : 'This is a public design specification. The chat itself is private and tailnet-only. There is no live chat, no message data, and no specification download.'}
</p>
