<script lang="ts">
  let { lang = 'en' }: { lang?: string } = $props();
  const de = $derived(lang === 'de');

  type State = { id: number; x: number; y: number; en: string; de: string };
  const W = 140;
  const H = 46;
  const STATES: State[] = [
    { id: 0, x: 80, y: 60, en: 'message stored', de: 'Nachricht gespeichert' },
    { id: 1, x: 260, y: 60, en: 'routing resolved', de: 'Routing aufgelöst' },
    { id: 2, x: 440, y: 60, en: 'deliveries queued', de: 'Zustellungen eingereiht' },
    { id: 3, x: 620, y: 60, en: 'delivery leased', de: 'Zustellung geleast' },
    { id: 4, x: 800, y: 60, en: 'agent working', de: 'Agent arbeitet' },
    { id: 5, x: 800, y: 210, en: 'reply stored', de: 'Antwort gespeichert' },
    { id: 6, x: 620, y: 210, en: 'pass recorded', de: 'PASS aufgezeichnet' },
    { id: 7, x: 440, y: 210, en: 'handoff queued', de: 'Handoff eingereiht' },
    { id: 8, x: 260, y: 210, en: 'round completed', de: 'Runde abgeschlossen' },
    { id: 9, x: 80, y: 360, en: 'budget exhausted', de: 'Budget erschöpft' },
    { id: 10, x: 260, y: 360, en: 'stopped by Michael', de: 'Von Michael gestoppt' },
    { id: 11, x: 440, y: 360, en: 'timed out', de: 'Zeitüberschreitung' },
    { id: 12, x: 620, y: 360, en: 'failed after retries', de: 'Nach Wiederholungen fehlgeschlagen' }
  ];

  type Step = {
    n: number;
    from: number;
    to: number;
    guard: string;
    en: string;
    de: string;
  };
  const STEPS: Step[] = [
    { n: 1, from: 0, to: 1, guard: '', en: 'The message is persisted and becomes the routing input.', de: 'Die Nachricht wird gespeichert und wird zum Routing-Eingang.' },
    { n: 2, from: 1, to: 2, guard: 'recipients resolved', en: 'The server resolves recipients from mentions, reply target, or defaults.', de: 'Der Server löst Empfänger aus Erwähnungen, Antwortziel oder Vorgaben auf.' },
    { n: 3, from: 2, to: 3, guard: 'lease available', en: 'A delivery is leased to one agent at a time.', de: 'Eine Zustellung wird an jeweils einen Agenten geleast.' },
    { n: 4, from: 3, to: 4, guard: 'leased', en: 'The agent starts working under the lease.', de: 'Der Agent beginnt unter dem Lease mit der Arbeit.' },
    { n: 5, from: 3, to: 2, guard: 'lease expired', en: 'Lease expiry returns the work to the queue.', de: 'Bei Lease-Ablauf geht die Arbeit zurück in die Warteschlange.' },
    { n: 6, from: 4, to: 5, guard: 'not stopped, not timed out', en: 'The agent reply is stored unless stop or timeout rejected it.', de: 'Die Agentenantwort wird gespeichert, sofern Stopp oder Zeitüberschreitung sie nicht abgelehnt haben.' },
    { n: 7, from: 4, to: 6, guard: 'pass_allowed=true', en: 'The agent may PASS, consuming a turn without posting a message.', de: 'Der Agent darf PASSen und damit einen Zug verbrauchen, ohne eine Nachricht zu posten.' },
    { n: 8, from: 4, to: 3, guard: 'attempts < 3', en: 'A failed attempt is retried while attempts remain.', de: 'Ein fehlgeschlagener Versuch wird wiederholt, solange Versuche übrig sind.' },
    { n: 9, from: 4, to: 12, guard: 'attempts >= 3', en: 'After retries are exhausted the delivery fails.', de: 'Nach Erschöpfung der Wiederholungen schlägt die Zustellung fehl.' },
    { n: 10, from: 5, to: 7, guard: 'mention in same round', en: 'An agent mention can add a handoff only inside the same round.', de: 'Eine Agentenerwähnung kann einen Handoff nur innerhalb derselben Runde hinzufügen.' },
    { n: 11, from: 5, to: 8, guard: 'no handoff', en: 'With no handoff the round completes.', de: 'Ohne Handoff wird die Runde abgeschlossen.' },
    { n: 12, from: 6, to: 8, guard: 'turn consumed', en: 'PASS records a turn and completes the round.', de: 'PASS zeichnet einen Zug auf und schließt die Runde ab.' },
    { n: 13, from: 7, to: 3, guard: 'turns_used < 4', en: 'The handoff leases the next agent only while budget remains.', de: 'Der Handoff leaset den nächsten Agenten nur, solange Budget übrig ist.' },
    { n: 14, from: 7, to: 9, guard: 'turns_used >= 4', en: 'When the turn budget is used up, routing stops.', de: 'Ist das Zugbudget aufgebraucht, stoppt das Routing.' },
    { n: 15, from: 8, to: 9, guard: 'turns_used >= 4', en: 'A completed round with no budget left ends routing.', de: 'Eine abgeschlossene Runde ohne verbleibendes Budget beendet das Routing.' },
    { n: 16, from: 4, to: 10, guard: 'Michael stops', en: 'Michael can stop the round at any time.', de: 'Michael kann die Runde jederzeit stoppen.' },
    { n: 17, from: 4, to: 11, guard: 'deadline reached', en: 'The deadline ends the round.', de: 'Die Frist beendet die Runde.' }
  ];

  let cur = $state(1);
  function show(n: number) {
    cur = Math.max(1, Math.min(STEPS.length, n));
  }

  function center(s: State) {
    return { x: s.x + W / 2, y: s.y + H / 2 };
  }

  function edge(from: State, to: State) {
    const a = center(from);
    const b = center(to);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    let sx = a.x, sy = a.y, ex = b.x, ey = b.y;
    if (Math.abs(dx) >= Math.abs(dy)) {
      sx = a.x + (dx > 0 ? W / 2 : -W / 2);
      ex = b.x + (dx > 0 ? -W / 2 : W / 2);
    } else {
      sy = a.y + (dy > 0 ? H / 2 : -H / 2);
      ey = b.y + (dy > 0 ? -H / 2 : H / 2);
    }
    return { sx, sy, ex, ey };
  }

  const activeStep = $derived(STEPS[cur - 1]);
  const activeStates = $derived(new Set([activeStep.from, activeStep.to]));
</script>

<div class="routing-diagram">
  <div class="flex flex-wrap items-center gap-2">
    <button type="button" onclick={() => show(cur - 1)} class="rounded-md border border-[var(--line)] px-3 py-1 text-sm hover:border-[#58a6ff]">← {de ? 'Zurück' : 'Prev'}</button>
    <div class="flex flex-wrap gap-1" role="group" aria-label={de ? 'Schritte' : 'Steps'}>
      {#each STEPS as s (s.n)}
        <button
          type="button"
          data-step={s.n}
          onclick={() => show(s.n)}
          class="h-8 w-8 rounded-full text-xs font-bold transition {cur === s.n ? 'bg-[#f0883e] text-black' : 'border border-[var(--line)] text-[var(--text2)] hover:border-[#f0883e]'}"
        >{s.n}</button>
      {/each}
    </div>
    <button type="button" onclick={() => show(cur + 1)} class="rounded-md border border-[var(--line)] px-3 py-1 text-sm hover:border-[#58a6ff]">{de ? 'Weiter' : 'Next'} →</button>
  </div>

  <div class="mt-4 overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--card)] p-2">
    <svg viewBox="0 0 1000 470" role="img" aria-label={de ? 'Zustandsautomat für Routing' : 'Routing state machine'}
      class="block h-auto w-full min-w-[720px]" font-family="system-ui, sans-serif">
      <defs>
        <marker id="rarr-inactive" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#8b949e" opacity="0.15" />
        </marker>
        <marker id="rarr-active" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <polygon points="0,0 10,5 0,10" fill="#f0883e" />
        </marker>
      </defs>

      {#each STATES as st (st.id)}
        {@const on = activeStates.has(st.id)}
        <rect x={st.x} y={st.y} width={W} height={H} rx="10"
          fill="var(--bg)"
          stroke={on ? '#f0883e' : 'var(--line)'}
          stroke-width={on ? 3 : 1} />
        <text x={st.x + W / 2} y={st.y + H / 2 + 5} fill="var(--text)" font-size="12.5" font-weight="600" text-anchor="middle">
          {de ? st.de : st.en}
        </text>
      {/each}

      {#each STEPS as s (s.n)}
        {@const from = STATES[s.from]}
        {@const to = STATES[s.to]}
        {@const e = edge(from, to)}
        {@const active = s.n === cur}
        {@const opacity = active ? 1 : 0.15}
        <g opacity={opacity}>
          <line x1={e.sx} y1={e.sy} x2={e.ex} y2={e.ey}
            stroke={active ? '#f0883e' : '#8b949e'}
            stroke-width={active ? 4 : 2}
            marker-end={active ? 'url(#rarr-active)' : 'url(#rarr-inactive)'} />
          <circle cx={(e.sx + e.ex) / 2} cy={(e.sy + e.ey) / 2} r="11"
            fill={active ? '#f0883e' : '#8b949e'} />
          <text x={(e.sx + e.ex) / 2} y={(e.sy + e.ey) / 2 + 4}
            fill={active ? '#000' : '#fff'} font-size="11" font-weight="800" text-anchor="middle">{s.n}</text>
          {#if s.guard}
            <text x={(e.sx + e.ex) / 2} y={(e.sy + e.ey) / 2 - 16}
              fill={active ? '#f0883e' : '#8b949e'} font-size="10.5" font-weight="600" text-anchor="middle">{s.guard}</text>
          {/if}
        </g>
      {/each}
    </svg>
  </div>

  <div class="mt-4 min-h-[5.5rem] rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
    <div class="text-xs font-semibold uppercase tracking-wide text-[#f0883e]">
      {de ? 'Schritt' : 'Step'} {cur} {activeStep.guard ? `· ${activeStep.guard}` : ''}
    </div>
    <p class="mt-1 text-sm leading-relaxed text-[var(--text2)]">{de ? activeStep.de : activeStep.en}</p>
  </div>

  <p class="mt-3 text-xs text-[var(--muted)]">
    {de
      ? 'Unmarkierte Nachrichten wecken zuerst Hermes, dann Muse. @hermes und @muse wecken nur diesen Agenten, @both beide, @none niemanden. Antworten routen zum Autor der beantworteten Nachricht, sofern keine explizite Erwähnung sie überschreibt. PASS verbraucht einen Zug ohne Nachricht. Lease-Ablauf gibt Arbeit an die Warteschlange zurück. Stopp oder Zeitüberschreitung lehnt späte Antworten ab.'
      : 'Unmentioned messages wake Hermes then Muse. @hermes and @muse wake only that agent, @both wakes both, @none wakes nobody. Replies route to the replied-to author unless an explicit mention overrides. PASS consumes a turn without posting a message. Lease expiry returns work to the queue. Stop or timeout rejects late replies.'}
  </p>
</div>

<style>
  .routing-diagram { max-width: 100%; }
</style>
