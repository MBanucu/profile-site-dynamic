<script lang="ts">
  let { lang = 'en' }: { lang?: string } = $props();
  const de = $derived(lang === 'de');

  const W = 220;
  const H = 52;

  type State = { id: number; x: number; y: number; en: string; de: string };
  const STATES: State[] = [
    { id: 0, x: 40, y: 50, en: 'message stored', de: 'Nachricht gespeichert' },
    { id: 1, x: 400, y: 50, en: 'routing resolved', de: 'Routing aufgelöst' },
    { id: 2, x: 760, y: 50, en: 'deliveries queued', de: 'Zustellungen eingereiht' },
    { id: 3, x: 1120, y: 50, en: 'delivery leased', de: 'Zustellung geleast' },
    { id: 4, x: 1480, y: 50, en: 'agent working', de: 'Agent arbeitet' },
    { id: 8, x: 400, y: 390, en: 'round completed', de: 'Runde abgeschlossen' },
    { id: 7, x: 760, y: 390, en: 'handoff queued', de: 'Handoff eingereiht' },
    { id: 6, x: 1120, y: 390, en: 'pass recorded', de: 'PASS aufgezeichnet' },
    { id: 5, x: 1480, y: 390, en: 'reply stored', de: 'Antwort gespeichert' },
    { id: 9, x: 40, y: 810, en: 'budget exhausted', de: 'Budget erschöpft' },
    { id: 10, x: 400, y: 810, en: 'stopped by Michael', de: 'Von Michael gestoppt' },
    { id: 11, x: 760, y: 810, en: 'timed out', de: 'Zeitüberschreitung' },
    { id: 12, x: 1120, y: 810, en: 'failed after retries', de: 'Nach Wiederholungen fehlgeschlagen' }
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

  const base: Omit<Step, 'n'>[] = [
    { from: 0, to: 1, guardEn: '', guardDe: '', en: 'The message is persisted and becomes the routing input.', de: 'Die Nachricht wird gespeichert und wird zum Routing-Eingang.', path: 'M260,76 L400,76', badge: { x: 330, y: 76 }, label: null },
    { from: 1, to: 2, guardEn: 'recipients resolved', guardDe: 'Empfänger aufgelöst', en: 'The server resolves recipients from mentions, reply target, or defaults.', de: 'Der Server löst Empfänger aus Erwähnungen, Antwortziel oder Vorgaben auf.', path: 'M620,76 L760,76', badge: { x: 690, y: 76 }, label: { x: 690, y: 62 } },
    { from: 2, to: 3, guardEn: 'lease available', guardDe: 'Lease verfügbar', en: 'A delivery is leased to one agent at a time.', de: 'Eine Zustellung wird an jeweils einen Agenten geleast.', path: 'M980,76 L1120,76', badge: { x: 1050, y: 76 }, label: { x: 1050, y: 62 } },
    { from: 1, to: 8, guardEn: 'no deliveries', guardDe: 'keine Zustellungen', en: '@none creates no delivery; the round completes with nobody woken.', de: '@none erzeugt keine Zustellung; die Runde wird abgeschlossen, ohne jemanden zu wecken.', path: 'M510,102 L510,390', badge: { x: 510, y: 240 }, label: { x: 650, y: 244 } },
    { from: 3, to: 4, guardEn: 'leased', guardDe: 'geleast', en: 'The agent starts working under the lease.', de: 'Der Agent beginnt unter dem Lease mit der Arbeit.', path: 'M1340,76 L1480,76', badge: { x: 1410, y: 76 }, label: { x: 1410, y: 62 } },
    { from: 3, to: 2, guardEn: 'lease expired', guardDe: 'Lease abgelaufen', en: 'Lease expiry returns the work to the queue.', de: 'Bei Lease-Ablauf geht die Arbeit zurück in die Warteschlange.', path: 'M1180,102 L1180,140 L940,140 L940,102', badge: { x: 1060, y: 140 }, label: { x: 1060, y: 126 } },
    { from: 4, to: 5, guardEn: 'not stopped, not timed out', guardDe: 'nicht gestoppt, nicht abgelaufen', en: 'The agent reply is stored unless stop or timeout rejected it.', de: 'Die Agentenantwort wird gespeichert, sofern Stopp oder Zeitüberschreitung sie nicht abgelehnt haben.', path: 'M1575,102 L1575,390', badge: { x: 1575, y: 304 }, label: { x: 1685, y: 304 } },
    { from: 4, to: 6, guardEn: 'pass_allowed=true', guardDe: 'PASS erlaubt=true', en: 'The agent may PASS, consuming a turn without posting a message.', de: 'Der Agent darf PASSen und damit einen Zug verbrauchen, ohne eine Nachricht zu posten.', path: 'M1660,102 L1660,248 L1445,248 L1445,416 L1340,416', badge: { x: 1505, y: 248 }, label: { x: 1505, y: 234 } },
    { from: 4, to: 2, guardEn: 'attempts < 3', guardDe: 'Versuche < 3', en: 'A failed attempt is retried while attempts remain.', de: 'Ein fehlgeschlagener Versuch wird wiederholt, solange Versuche übrig sind.', path: 'M1510,102 L1510,176 L916,176 L916,102', badge: { x: 1215, y: 176 }, label: { x: 1215, y: 162 } },
    { from: 4, to: 12, guardEn: 'attempts >= 3', guardDe: 'Versuche >= 3', en: 'After retries are exhausted the delivery fails.', de: 'Nach Erschöpfung der Wiederholungen schlägt die Zustellung fehl.', path: 'M1700,76 L1865,76 L1865,836 L1340,836', badge: { x: 1550, y: 836 }, label: { x: 1550, y: 822 } },
    { from: 4, to: 2, guardEn: 'lease expired', guardDe: 'Lease abgelaufen', en: 'Lease expiry returns the work to the queue.', de: 'Bei Lease-Ablauf geht die Arbeit zurück in die Warteschlange.', path: 'M1540,102 L1540,212 L892,212 L892,102', badge: { x: 1215, y: 212 }, label: { x: 1215, y: 198 } },
    { from: 5, to: 7, guardEn: 'mention resolved,\nturns_used + queued < 4', guardDe: 'Erwähnung aufgelöst,\nturns_used + eingereihte Züge < 4', en: 'When an agent mention is resolved in the same round and turns_used plus queued turns is below four, a handoff is queued.', de: 'Wird eine Agentenerwähnung in derselben Runde aufgelöst und liegt turns_used plus eingereihte Züge unter vier, wird ein Handoff eingereiht.', path: 'M1480,388 L1425,388 L1425,320 L800,320 L800,390', badge: { x: 880, y: 320 }, label: { x: 1250, y: 294 } },
    { from: 5, to: 2, guardEn: 'deliveries remain', guardDe: 'Zustellungen übrig', en: 'A reply returns to the queue while deliveries remain.', de: 'Eine Antwort kehrt in die Warteschlange zurück, solange Zustellungen übrig sind.', path: 'M1480,372 L1405,372 L1405,284 L868,284 L868,102', badge: { x: 980, y: 284 }, label: { x: 980, y: 270 } },
    { from: 5, to: 8, guardEn: 'none remain, no handoff', guardDe: 'keine übrig, kein Handoff', en: 'With no remaining delivery and no handoff the round completes.', de: 'Ohne verbleibende Zustellung und ohne Handoff wird die Runde abgeschlossen.', path: 'M1600,442 L1600,516 L450,516 L450,442', badge: { x: 900, y: 516 }, label: { x: 900, y: 502 } },
    { from: 6, to: 2, guardEn: 'deliveries remain', guardDe: 'Zustellungen übrig', en: 'A pass returns to the queue while deliveries remain.', de: 'Ein PASS kehrt in die Warteschlange zurück, solange Zustellungen übrig sind.', path: 'M1230,390 L1230,356 L844,356 L844,102', badge: { x: 950, y: 356 }, label: { x: 950, y: 342 } },
    { from: 6, to: 8, guardEn: 'none remain', guardDe: 'keine übrig', en: 'With no remaining delivery the round completes.', de: 'Ohne verbleibende Zustellung wird die Runde abgeschlossen.', path: 'M1180,442 L1180,482 L560,482 L560,442', badge: { x: 780, y: 482 }, label: { x: 780, y: 468 } },
    { from: 5, to: 9, guardEn: 'mention resolved,\nturns_used + queued >= 4', guardDe: 'Erwähnung aufgelöst,\nturns_used + eingereihte Züge >= 4', en: 'When the mention resolves with the budget full, the mention is stored, no delivery is created, and the round closes as budget_exhausted after the current work finishes.', de: 'Ist das Budget bei der Erwähnung voll, wird die Erwähnung gespeichert, keine Zustellung erstellt und die Runde schließt nach der laufenden Arbeit als budget_exhausted ab.', path: 'M1640,442 L1640,550 L145,550 L145,810', badge: { x: 330, y: 550 }, label: { x: 330, y: 522 } },
    { from: 7, to: 2, guardEn: 'handoff added', guardDe: 'Handoff hinzugefügt', en: 'The queued handoff becomes a delivery in the queue.', de: 'Der eingereihte Handoff wird zu einer Zustellung in der Warteschlange.', path: 'M820,390 L820,102', badge: { x: 820, y: 250 }, label: { x: 920, y: 254 } }
  ];

  const stopEn = 'Michael stops';
  const stopDe = 'Michael stoppt';
  const timeoutEn = 'deadline reached';
  const timeoutDe = 'Frist erreicht';

  const stopTimeout: Omit<Step, 'n'>[] = [
    { from: 2, to: 10, guardEn: stopEn, guardDe: stopDe, en: 'Michael can stop the round while deliveries wait in the queue.', de: 'Michael kann die Runde stoppen, während Zustellungen in der Warteschlange warten.', path: 'M772,102 L772,115 L670,115 L670,600 L450,600 L450,810', badge: { x: 560, y: 600 }, label: { x: 560, y: 586 } },
    { from: 2, to: 11, guardEn: timeoutEn, guardDe: timeoutDe, en: 'The deadline ends the round while deliveries wait in the queue.', de: 'Die Frist beendet die Runde, während Zustellungen in der Warteschlange warten.', path: 'M796,102 L796,128 L700,128 L700,710 L815,710 L815,810', badge: { x: 757, y: 710 }, label: { x: 757, y: 696 } },
    { from: 3, to: 10, guardEn: stopEn, guardDe: stopDe, en: 'Michael can stop the round while a delivery is leased.', de: 'Michael kann die Runde stoppen, während eine Zustellung geleast ist.', path: 'M1140,102 L1140,115 L1040,115 L1040,630 L510,630 L510,810', badge: { x: 770, y: 630 }, label: { x: 770, y: 616 } },
    { from: 3, to: 11, guardEn: timeoutEn, guardDe: timeoutDe, en: 'The deadline ends the round while a delivery is leased.', de: 'Die Frist beendet die Runde, während eine Zustellung geleast ist.', path: 'M1160,102 L1160,128 L1065,128 L1065,740 L870,740 L870,810', badge: { x: 967, y: 740 }, label: { x: 967, y: 726 } },
    { from: 4, to: 10, guardEn: stopEn, guardDe: stopDe, en: 'Michael can stop the round while an agent is working.', de: 'Michael kann die Runde stoppen, während ein Agent arbeitet.', path: 'M1605,102 L1605,128 L1785,128 L1785,660 L570,660 L570,810', badge: { x: 870, y: 660 }, label: { x: 870, y: 646 } },
    { from: 4, to: 11, guardEn: timeoutEn, guardDe: timeoutDe, en: 'The deadline ends the round while an agent is working.', de: 'Die Frist beendet die Runde, während ein Agent arbeitet.', path: 'M1630,102 L1630,115 L1805,115 L1805,770 L925,770 L925,810', badge: { x: 1300, y: 770 }, label: { x: 1300, y: 756 } }
  ];

  const STEPS: Step[] = [...base, ...stopTimeout].map((s, i) => ({ ...s, n: i + 1 }));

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
    <svg viewBox="0 0 1920 920" role="img" aria-label={de ? 'Zustandsautomat für Routing' : 'Routing state machine'}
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
            {#each (de ? s.guardDe : s.guardEn).split('\n') as line, i}
              <text x={s.label.x} y={s.label.y + i * 12}
                fill={active ? '#f0883e' : '#8b949e'} font-size="10" font-weight="600" text-anchor="middle">
                {line}
              </text>
            {/each}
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
