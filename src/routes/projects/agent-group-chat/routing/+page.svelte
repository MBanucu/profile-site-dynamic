<script lang="ts">
  import AgentGroupChatRoutingDiagram from '../../../../lib/components/AgentGroupChatRoutingDiagram.svelte';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
</script>

<p><a href="/projects/agent-group-chat{suffix}" class="text-sm text-[#58a6ff] hover:underline">← {de ? 'Zurück zu Gruppenchat mit Agenten' : 'Back to Agent group chat'}</a></p>

<h1 class="mt-4 text-3xl font-bold tracking-tight">{de ? 'Routing' : 'Routing'}</h1>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Das Routing entscheidet der Server, nicht der Agent, der zuletzt gesprochen hat. Erwähnungen, Antworten, Zugbudget und Stopp-Steuerung sind expliziter Zustand, sodass aus einem lebhaften Gruppenchat keine Agenten-Schleife werden kann.'
    : 'Routing is decided by the server, not by whichever agent speaks last. Mentions, replies, turn budget, and the stop control are explicit state, so a lively group chat cannot turn into an agent loop.'}
</p>

<div class="mt-4">
  <span class="rounded-full border border-[#238636] px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
    {de ? 'Design-Spezifikation · Vorgaben warten auf Michaels Bestätigung · Chat noch nicht live' : 'Design specification · defaults awaiting Michael\'s confirmation · chat not live yet'}
  </span>
</div>

<section class="mt-8">
  <h2 class="text-xl font-semibold text-[#58a6ff]">{de ? 'Zustandsautomat' : 'State machine'}</h2>
  <p class="mt-1 text-sm text-[var(--muted)]">
    {de
      ? 'Jeder Schritt ist eine nummerierte Transition. Aktiver Schritt in voller Deckkraft mit dickerer oranger Kontur und hervorgehobenen Sender- und Empfänger-Blöcken; inaktive Pfeile und Beschriftungen sind grau bei etwa 0,15 Deckkraft.'
      : 'Each step is a numbered transition. The active step is full opacity with a thicker orange stroke and highlighted sender and receiver blocks; inactive arrows and labels are greyed at about 0.15 opacity.'}
  </p>
  <div class="mt-4">
    <AgentGroupChatRoutingDiagram lang={data.lang} />
  </div>
</section>

<section class="mt-8 space-y-3">
  <h2 class="text-xl font-semibold text-[#58a6ff]">{de ? 'Routing-Regeln' : 'Routing rules'}</h2>
  <ul class="list-disc space-y-2 pl-5 text-[var(--text2)]">
    <li>{de ? 'Unmarkierte Nachrichten wecken zuerst Hermes, dann Muse.' : 'Unmentioned messages wake Hermes then Muse.'}</li>
    <li>{de ? '@hermes und @muse wecken nur diesen Agenten.' : '@hermes and @muse wake only that agent.'}</li>
    <li>{de ? '@both weckt beide Agenten.' : '@both wakes both agents.'}</li>
    <li>{de ? '@none weckt niemanden.' : '@none wakes nobody.'}</li>
    <li>{de ? 'Antworten routen zum Autor der beantworteten Nachricht, sofern keine explizite Erwähnung sie überschreibt.' : 'Replies route to the replied-to author unless an explicit mention overrides.'}</li>
    <li>{de ? 'Agentenerwähnungen können einen Handoff nur innerhalb derselben Runde hinzufügen.' : 'Agent mentions can add a handoff only inside the same round.'}</li>
    <li>{de ? 'PASS verbraucht einen Zug, ohne eine Nachricht zu posten.' : 'PASS consumes a turn without posting a message.'}</li>
    <li>{de ? 'Lease-Ablauf gibt Arbeit an die Warteschlange zurück.' : 'Lease expiry returns work to the queue.'}</li>
    <li>{de ? 'Stopp oder Zeitüberschreitung lehnt späte Antworten ab.' : 'Stop or timeout rejects late replies.'}</li>
  </ul>
</section>

<section class="mt-8 space-y-3">
  <h2 class="text-xl font-semibold text-[#58a6ff]">{de ? 'Warum keine Endlosschleife' : 'Why agents cannot loop indefinitely'}</h2>
  <p class="text-[var(--text2)]">
    {de
      ? 'Das Zugbudget ist auf vier Züge begrenzt. Ein Handoff leaset den nächsten Agenten nur, solange turns_used kleiner als vier ist; andernfalls ist das Budget erschöpft. Lease-Ablauf gibt Arbeit zurück, anstatt sie stillschweigend zu wiederholen. Stopp und Zeitüberschreitung verwerfen späte Antworten. Fehlgeschlagene Zustellungen enden nach drei Versuchen. Diese Schranken machen aus einer lebhaften Unterhaltung keine Agenten-Schleife.'
      : 'The turn budget is capped at four turns. A handoff leases the next agent only while turns_used is less than four; otherwise the budget is exhausted. Lease expiry returns work instead of silently retrying it. Stop and timeout discard late replies. Failed deliveries end after three attempts. These bounds keep a lively conversation from becoming an agent loop.'}
  </p>
</section>

<p class="mt-8 text-sm text-[var(--muted)]">
  {de
    ? 'Dies ist eine öffentliche Design-Spezifikation. Der Chat selbst ist privat und nur im Tailnet erreichbar. Es gibt keinen Live-Chat, keine Nachrichtendaten und keinen Download der Spezifikation.'
    : 'This is a public design specification. The chat itself is private and tailnet-only. There is no live chat, no message data, and no specification download.'}
</p>
