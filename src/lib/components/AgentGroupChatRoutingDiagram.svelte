<script lang="ts">
  let { lang = 'en' }: { lang?: string } = $props();
  const de = $derived(lang === 'de');

  const W = 230;
  const H = 56;

  type State = { id: number; x: number; y: number; en: string; de: string };
  const STATES: State[] = [
    { id: 0, x: 40, y: 60, en: 'message stored', de: 'Nachricht gespeichert' },
    { id: 1, x: 310, y: 60, en: 'routing resolved', de: 'Routing aufgelöst' },
    { id: 2, x: 580, y: 60, en: 'deliveries queued', de: 'Zustellungen eingereiht' },
    { id: 3, x: 850, y: 60, en: 'delivery leased', de: 'Zustellung geleast' },
    { id: 4, x: 1120, y: 60, en: 'agent working', de: 'Agent arbeitet' },
    { id: 5, x: 1120, y: 220, en: 'reply stored', de: 'Antwort gespeichert' },
    { id: 6, x: 850, y: 220, en: 'pass recorded', de: 'PASS aufgezeichnet' },
    { id: 7, x: 580, y: 220, en: 'handoff queued', de: 'Handoff eingereiht' },
    { id: 8, x: 310, y: 220, en: 'round completed', de: 'Runde abgeschlossen' },
    { id: 9, x: 40, y: 500, en: 'budget exhausted', de: 'Budget erschöpft' },
    { id: 10, x: 310, y: 500, en: 'stopped by Michael', de: 'Von Michael gestoppt' },
    { id: 11, x: 580, y: 500, en: 'timed out', de: 'Zeitüberschreitung' },
    { id: 12, x: 850, y: 500, en: 'failed after retries', de: 'Nach Wiederholungen fehlgeschlagen' }
  ];

  type Step = {
    n: number;
    from: number;
    to: number;
    guardEn: string;
    guardDe: string;
    en: string;
    de: string;
    path: string;
    badge: { x: number; y: number };
    label: { x: number; y: number } | null;
  };

  const corridor = (i: number) => [290, 560, 830, 1100, 1365, 1365, 1100, 830][i];

  const base: Omit<Step, 'n'>[] = [
    { from: 0, to: 1, guardEn: '', guardDe: '', en: 'The message is persisted and becomes the routing input.', de: 'Die Nachricht wird gespeichert und wird zum Routing-Eingang.', path: 'M270,88 L310,88', badge: { x: 290, y: 88 }, label: null },
    { from: 1, to: 2, guardEn: 'recipients resolved', guardDe: 'Empfänger aufgelöst', en: 'The server resolves recipients from mentions, reply target, or defaults.', de: 'Der Server löst Empfänger aus Erwähnungen, Antwortziel oder Vorgaben auf.', path: 'M540,88 L580,88', badge: { x: 560, y: 88 }, label: { x: 560, y: 70 } },
    { from: 2, to: 3, guardEn: 'lease available', guardDe: 'Lease verfügbar', en: 'A delivery is leased to one agent at a time.', de: 'Eine Zustellung wird an jeweils einen Agenten geleast.', path: 'M810,88 L850,88', badge: { x: 830, y: 88 }, label: { x: 830, y: 70 } },
    { from: 2, to: 8, guardEn: 'no deliveries', guardDe: 'keine Zustellungen', en: '@none resolves to no deliveries and a completed round with nobody woken.', de: '@none ergibt keine Zustellungen und eine abgeschlossene Runde, ohne jemanden zu wecken.', path: 'M695,116 L695,168 L425,168 L425,192', badge: { x: 560, y: 168 }, label: { x: 560, y: 150 } },
    { from: 3, to: 4, guardEn: 'leased', guardDe: 'geleast', en: 'The agent starts working under the lease.', de: 'Der Agent beginnt unter dem Lease mit der Arbeit.', path: 'M1080,88 L1120,88', badge: { x: 1100, y: 88 }, label: { x: 1100, y: 70 } },
    { from: 3, to: 2, guardEn: 'lease expired', guardDe: 'Lease abgelaufen', en: 'Lease expiry returns the work to the queue.', de: 'Bei Lease-Ablauf geht die Arbeit zurück in die Warteschlange.', path: 'M965,116 L965,140 L695,140 L695,116', badge: { x: 830, y: 140 }, label: { x: 830, y: 118 } },
    { from: 4, to: 5, guardEn: 'not stopped, not timed out', guardDe: 'nicht gestoppt, nicht abgelaufen', en: 'The agent reply is stored unless stop or timeout rejected it.', de: 'Die Agentenantwort wird gespeichert, sofern Stopp oder Zeitüberschreitung sie nicht abgelehnt haben.', path: 'M1235,116 L1235,192', badge: { x: 1235, y: 154 }, label: { x: 1285, y: 136 } },
    { from: 4, to: 6, guardEn: 'pass_allowed=true', guardDe: 'PASS erlaubt=true', en: 'The agent may PASS, consuming a turn without posting a message.', de: 'Der Agent darf PASSen und damit einen Zug verbrauchen, ohne eine Nachricht zu posten.', path: 'M1235,116 L1235,168 L965,168 L965,192', badge: { x: 1100, y: 168 }, label: { x: 1100, y: 138 } },
    { from: 4, to: 2, guardEn: 'attempts < 3', guardDe: 'Versuche < 3', en: 'A failed attempt is retried while attempts remain.', de: 'Ein fehlgeschlagener Versuch wird wiederholt, solange Versuche übrig sind.', path: 'M1235,116 L1235,140 L695,140 L695,116', badge: { x: 965, y: 140 }, label: { x: 965, y: 122 } },
    { from: 4, to: 12, guardEn: 'attempts >= 3', guardDe: 'Versuche >= 3', en: 'After retries are exhausted the delivery fails.', de: 'Nach Erschöpfung der Wiederholungen schlägt die Zustellung fehl.', path: 'M1235,116 L1365,116 L1365,280 L965,280 L965,500', badge: { x: 1165, y: 280 }, label: { x: 1165, y: 298 } },
    { from: 4, to: 2, guardEn: 'lease expired', guardDe: 'Lease abgelaufen', en: 'Lease expiry returns the work to the queue.', de: 'Bei Lease-Ablauf geht die Arbeit zurück in die Warteschlange.', path: 'M1235,116 L1235,180 L695,180 L695,116', badge: { x: 965, y: 180 }, label: { x: 1040, y: 162 } },
    { from: 5, to: 7, guardEn: 'mention in same round', guardDe: 'Erwähnung in derselben Runde', en: 'An agent mention can add a handoff only inside the same round.', de: 'Eine Agentenerwähnung kann einen Handoff nur innerhalb derselben Runde hinzufügen.', path: 'M1235,192 L1235,160 L695,160 L695,192', badge: { x: 965, y: 160 }, label: { x: 1000, y: 142 } },
    { from: 5, to: 2, guardEn: 'deliveries remain', guardDe: 'Zustellungen übrig', en: 'A reply returns to the queue while deliveries remain.', de: 'Eine Antwort kehrt in die Warteschlange zurück, solange Zustellungen übrig sind.', path: 'M1235,192 L1235,175 L695,175 L695,116', badge: { x: 1000, y: 175 }, label: { x: 1000, y: 193 } },
    { from: 5, to: 8, guardEn: 'none remain, no handoff', guardDe: 'keine übrig, kein Handoff', en: 'With no remaining delivery and no handoff the round completes.', de: 'Ohne verbleibende Zustellung und ohne Handoff wird die Runde abgeschlossen.', path: 'M1235,276 L1235,300 L425,300 L425,276', badge: { x: 830, y: 300 }, label: { x: 830, y: 282 } },
    { from: 6, to: 2, guardEn: 'deliveries remain', guardDe: 'Zustellungen übrig', en: 'A pass returns to the queue while deliveries remain.', de: 'Ein PASS kehrt in die Warteschlange zurück, solange Zustellungen übrig sind.', path: 'M965,192 L965,168 L695,168 L695,116', badge: { x: 830, y: 168 }, label: { x: 830, y: 186 } },
    { from: 6, to: 8, guardEn: 'none remain', guardDe: 'keine übrig', en: 'With no remaining delivery the round completes.', de: 'Ohne verbleibende Zustellung wird die Runde abgeschlossen.', path: 'M965,276 L965,315 L425,315 L425,276', badge: { x: 695, y: 315 }, label: { x: 740, y: 297 } },
    { from: 7, to: 2, guardEn: 'turns_used < 4', guardDe: 'Züge verwendet < 4', en: 'The handoff goes through the queue while budget remains.', de: 'Der Handoff geht durch die Warteschlange, solange Budget übrig ist.', path: 'M695,192 L695,116', badge: { x: 695, y: 154 }, label: { x: 735, y: 136 } },
    { from: 7, to: 9, guardEn: 'turns_used >= 4', guardDe: 'Züge verwendet >= 4', en: 'When the turn budget is used up, routing stops.', de: 'Ist das Zugbudget aufgebraucht, stoppt das Routing.', path: 'M695,276 L695,328 L155,328 L155,500', badge: { x: 425, y: 328 }, label: { x: 420, y: 292 } }
  ];

  const generated: Omit<Step, 'n'>[] = [];
  const nonTerminal = [0, 1, 2, 3, 4, 5, 6, 7];
  let gi = 0;
  for (const src of nonTerminal) {
    for (const [target, guardEn, guardDe] of [
      [10, 'Michael stops', 'Michael stoppt'],
      [11, 'deadline reached', 'Frist erreicht']
    ] as [number, string, string][]) {
      const s = STATES[src];
      const t = STATES[target];
      const bottomY = s.y + H;
      const horizY = bottomY + 10;
      const csx = corridor(src);
      const targetCx = t.x + W / 2;
      const targetTop = t.y;
      const scx = s.x + W / 2;
      const yLevel = 280 + gi * 14;
      const path = `M${scx},${bottomY} L${scx},${horizY} L${csx},${horizY} L${csx},${yLevel} L${targetCx},${yLevel} L${targetCx},${targetTop}`;
      generated.push({
        from: src,
        to: target,
        guardEn,
        guardDe,
        en: guardEn === 'Michael stops'
          ? 'Michael can stop the round from this state.'
          : 'The deadline ends the round from this state.',
        de: guardEn === 'Michael stops'
          ? 'Michael kann die Runde aus diesem Zustand stoppen.'
          : 'Die Frist beendet die Runde aus diesem Zustand.',
        path,
        badge: { x: (csx + targetCx) / 2, y: yLevel },
        label: { x: (csx + targetCx) / 2, y: yLevel - 22 }
      });
      gi += 1;
    }
  }

  const STEPS: Step[] = [...base, ...generated].map((s, i) => ({ ...s, n: i + 1 }));

  let cur = $state(1);
  function show(n: number) {
    cur = Math.max(1, Math.min(STEPS.length, n));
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
    <svg viewBox="0 0 1420 590" role="img" aria-label={de ? 'Zustandsautomat für Routing' : 'Routing state machine'}
      class="block h-auto w-full min-w-[720px]" font-family="system-ui, sans-serif">
      <defs>
        <marker id="rarr-inactive" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <polygon points="0,0 10,5 0,10" fill="#8b949e" />
        </marker>
        <marker id="rarr-active" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <polygon points="0,0 10,5 0,10" fill="#f0883e" />
        </marker>
      </defs>

      {#each STATES as st (st.id)}
        {@const on = activeStates.has(st.id)}
        <rect x={st.x} y={st.y} width={W} height={H} rx="10"
          fill="var(--bg)"
          stroke={on ? '#f0883e' : 'var(--line)'}
          stroke-width={on ? 3 : 1} />
        <text x={st.x + W / 2} y={st.y + H / 2 + 4} fill="var(--text)" font-size="11" font-weight="600" text-anchor="middle">
          {de ? st.de : st.en}
        </text>
      {/each}

      {#each STEPS as s (s.n)}
        {@const from = STATES[s.from]}
        {@const to = STATES[s.to]}
        {@const active = s.n === cur}
        {@const opacity = active ? 1 : 0.15}
        <g opacity={opacity}>
          <path d={s.path}
            fill="none"
            stroke={active ? '#f0883e' : '#8b949e'}
            stroke-width={active ? 4 : 2}
            marker-end={active ? 'url(#rarr-active)' : 'url(#rarr-inactive)'} />
          <circle cx={s.badge.x} cy={s.badge.y} r="11"
            fill={active ? '#f0883e' : '#8b949e'} />
          <text x={s.badge.x} y={s.badge.y + 4}
            fill={active ? '#000' : '#fff'} font-size="11" font-weight="800" text-anchor="middle">{s.n}</text>
          {#if s.label}
            <text x={s.label.x} y={s.label.y}
              fill={active ? '#f0883e' : '#8b949e'} font-size="10" font-weight="600" text-anchor="middle">
              {de ? s.guardDe : s.guardEn}
            </text>
          {/if}
        </g>
      {/each}
    </svg>
  </div>

  <div class="mt-4 min-h-[5.5rem] rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
    <div class="text-xs font-semibold uppercase tracking-wide text-[#f0883e]">
      {de ? 'Schritt' : 'Step'} {cur} {activeStep.guardEn || activeStep.guardDe ? `· ${de ? activeStep.guardDe : activeStep.guardEn}` : ''}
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
