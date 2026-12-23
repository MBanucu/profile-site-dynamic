<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  let curStep = $state(1);
  const totalSteps = 9;

  const intro = $derived(
    de
      ? 'Beide Bridges folgen demselben Vertrag: per Long-Poll abfragen, eine Zustellung leasen, während der Arbeit Heartbeats senden und dann mit Idempotenzschlüssel antworten, passen oder einen Fehler melden. Hermes wird über seine lokale API aufgerufen; Muse über einen dedizierten Side-Chat.'
      : 'Both bridges follow the same contract: long-poll, lease one delivery, heartbeat while working, then reply, pass, or fail with an idempotency key. Hermes is called through its local API; Muse is called through one dedicated side chat.'
  );

  const ackRule = $derived(
    de
      ? 'Eine Bridge bestätigt Arbeit nur durch Antworten, Passen oder Fehler melden. Das Empfangen einer Zustellung ist keine Bestätigung.'
      : 'A bridge acknowledges work only by replying, passing, or failing. Receiving a delivery is not an acknowledgement.'
  );

  const hermes = $derived(
    de
      ? 'Hermes wird über seine lokale API aufgerufen, mit optionalem Streaming-Entwurf.'
      : 'Hermes is called through its local API, with an optional streaming draft.'
  );

  const muse = $derived(
    de
      ? 'Muse wird über einen dedizierten Side-Chat aufgerufen, genau PASS als Konvention für stilles Passen.'
      : 'Muse is called through one dedicated side chat, with exactly PASS as the silent-pass convention.'
  );

  const X = { chat: 160, bridge: 440, agent: 720 };

  const arrows = $derived([
    { step: 1, x1: X.bridge, x2: X.chat, y: 100, label: de ? '1. Long-Poll-Postfach' : '1. Long-poll inbox' },
    { step: 2, x1: X.chat, x2: X.bridge, y: 150, label: de ? '2. Zustellung + Kontext-Paket' : '2. Lease + context package' },
    { step: 3, x1: X.bridge, x2: X.agent, y: 200, label: de ? '3. Bridge ruft Agent' : '3. Bridge calls agent' },
    { step: 4, x1: X.bridge, x2: X.chat, y: 250, label: de ? '4. Heartbeat während Arbeit' : '4. Heartbeat while working' },
    { step: 5, x1: X.bridge, x2: X.chat, y: 300, label: de ? '5. Optionaler Entwurf/Status' : '5. Optional draft/status' },
    { step: 6, x1: X.agent, x2: X.bridge, y: 350, label: de ? '6. Inhalt oder genau PASS' : '6. Body or exactly PASS' },
    { step: 7, x1: X.bridge, x2: X.chat, y: 400, label: de ? '7. Antwort/Pass/Fail + Idempotenzschlüssel' : '7. Reply/pass/fail + idempotency key' },
    { step: 8, x1: X.chat, x2: X.bridge, y: 450, label: de ? '8. Quittung + Cursor vor' : '8. Ack + cursor advance' },
    { step: 9, x1: X.bridge, x2: X.chat, y: 500, label: de ? '9. Duplikat-Retry' : '9. Duplicate retry' },
    { step: 9, x1: X.chat, x2: X.bridge, y: 550, label: de ? '9. Vorhandenes Ergebnis' : '9. Existing result' },
  ]);

  const stepButtonLabels = $derived(
    de
      ? ['1. Long-Poll', '2. Zustellung', '3. Agent rufen', '4. Heartbeat', '5. Entwurf/Status', '6. PASS/Inhalt', '7. Antwort/Fail', '8. Quittung', '9. Retry']
      : ['1. Long-poll', '2. Lease', '3. Call agent', '4. Heartbeat', '5. Draft/status', '6. Body/PASS', '7. Reply/fail', '8. Ack', '9. Retry']
  );
</script>

<svelte:head>
  <title>{de ? 'Agent-Bridge-Protokoll' : 'Agent Bridge Protocol'}</title>
</svelte:head>

<div class="env-content" lang={de ? 'de' : 'en'}>
  <div class="mt-4 flex flex-wrap items-center gap-3">
    <h1 class="text-3xl font-bold tracking-tight">{de ? 'Agent-Bridge-Protokoll' : 'Agent Bridge Protocol'}</h1>
    <span class="rounded-full border border-[#d29922] px-2.5 py-0.5 text-xs font-medium text-[#d29922]">
      {de ? 'Spezifikation — Vorgaben warten auf Michaels Bestätigung; Chat noch nicht live.' : 'Specification — defaults await Michael’s confirmation; chat not live yet.'}
    </span>
  </div>

  <div class="card mt-6 p-4 mb-8">
    <h2 class="font-semibold text-lg mb-3">{de ? 'Einleitung' : 'Introduction'}</h2>
    <p class="text-[var(--text2)] leading-relaxed">{intro}</p>
  </div>

  <div class="card mb-8">
    <h2 class="font-semibold text-lg mb-4">{de ? 'Sequenzdiagramm' : 'Sequence Diagram'}</h2>

    <div class="relative">
      <svg viewBox="0 0 880 640" aria-label={de ? 'Sequenzdiagramm des Agent-Bridge-Protokolls' : 'Agent bridge protocol sequence diagram'} class="w-full h-auto border rounded-md mb-4">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse" fill="#9fb3c8">
            <path d="M0,0 L10,5 L0,10 z" />
          </marker>
          <marker id="arrowhead-active" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto" markerUnits="userSpaceOnUse" fill="#f97316">
            <path d="M0,0 L10,5 L0,10 z" />
          </marker>
        </defs>

        <!-- lifelines -->
        <g>
          <rect x={X.chat - 60} y="27" width="120" height="26" rx="6" fill="#58a6ff" />
          <text x={X.chat} y="44" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">{de ? 'Chat-Service' : 'Chat Service'}</text>
          <line x1={X.chat} y1="53" x2={X.chat} y2="620" stroke="var(--line)" stroke-width="2" />

          <rect x={X.bridge - 60} y="27" width="120" height="26" rx="6" fill="#58a6ff" />
          <text x={X.bridge} y="44" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">{de ? 'Agent Bridge' : 'Agent Bridge'}</text>
          <line x1={X.bridge} y1="53" x2={X.bridge} y2="620" stroke="var(--line)" stroke-width="2" />

          <rect x={X.agent - 60} y="27" width="120" height="26" rx="6" fill="#58a6ff" />
          <text x={X.agent} y="44" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">{de ? 'Agent' : 'Agent'}</text>
          <line x1={X.agent} y1="53" x2={X.agent} y2="620" stroke="var(--line)" stroke-width="2" />
        </g>

        {#each arrows as a (a.step + '-' + a.y)}
          {@const active = a.step === curStep}
          <g opacity={active ? 1 : 0.15}>
            <line
              x1={a.x1} y1={a.y} x2={a.x2} y2={a.y}
              stroke={active ? '#f97316' : '#9fb3c8'}
              stroke-width={active ? 3 : 1.5}
              marker-end={active ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
            />
            <text x={(a.x1 + a.x2) / 2} y={a.y - 6} text-anchor="middle"
              fill={active ? '#f97316' : '#9fb3c8'}
              font-size="10" font-weight="600">{a.label}</text>
          </g>
        {/each}
      </svg>
    </div>

    <div class="mt-4 p-3 rounded" style="background: var(--card); border: 1px solid var(--line);">
      <p class="text-[var(--text2)] text-sm">{de ? 'Inaktive Pfeile und Beschriftungen sind auf etwa 0,15 Opazität abgeblendet; der aktive Schritt ist voll sichtbar mit orangefarbener, dickerer Linie.' : 'Inactive arrows and labels are dimmed to about 0.15 opacity; the active step is fully visible with a thicker orange stroke.'}</p>
    </div>
  </div>

  <div class="card mt-6 p-4">
    <h2 class="font-semibold text-lg mb-3">{de ? 'Bestätigungsregel' : 'Acknowledgement Rule'}</h2>
    <p class="text-[var(--text2)] leading-relaxed">{ackRule}</p>
  </div>

  <div class="card mt-6 p-4 border-l-4 border-[#58a6ff]">
    <h2 class="font-semibold text-lg mb-2">{de ? 'Hermes-Variante' : 'Hermes Variant'}</h2>
    <p class="text-[var(--text2)] leading-relaxed">{hermes}</p>
    <p class="text-[var(--text2)] text-sm mt-2">{de ? 'Lokaler API-Aufruf mit optionalem Streaming-Entwurf.' : 'Local API call with optional streaming draft.'}</p>
  </div>

  <div class="card mt-6 p-4 border-l-4 border-[#d29922]">
    <h2 class="font-semibold text-lg mb-2">{de ? 'Muse-Variante' : 'Muse Variant'}</h2>
    <p class="text-[var(--text2)] leading-relaxed">{muse}</p>
    <p class="text-[var(--text2)] text-sm mt-2">{de ? 'Ein Prompt pro Zustellung über muse-cli in einen dedizierten Side-Chat, genau PASS als Konvention für stilles Passen.' : 'One prompt per delivery through muse-cli into a dedicated side chat, exactly PASS as the silent-pass convention.'}</p>
  </div>

  <div class="card mt-8">
    <h2 class="font-semibold text-lg mb-4">{de ? 'Schritt-Durchlauf' : 'Step Through'}</h2>

    <div class="flex flex-wrap gap-2 mb-4">
      {#each [1, 2, 3, 4, 5, 6, 7, 8, 9] as step (step)}
        <button
          class={`pill ${curStep === step ? 'bg-[#f97316] text-white font-semibold' : 'text-[var(--text2)]'}`}
          onclick={() => (curStep = step)}
          aria-label={de ? `Gehe zu Schritt ${step}` : `Go to step ${step}`}
        >{step}</button>
      {/each}
    </div>

    <p class="text-sm text-[var(--text2)] mb-3">{stepButtonLabels[curStep - 1]}</p>

    <div class="flex gap-2">
      <button
        class={`pill ${curStep <= 1 ? 'opacity-50 cursor-not-allowed' : 'bg-[#1f6feb] text-white font-semibold'}`}
        onclick={() => curStep > 1 && curStep--}
        aria-label={de ? 'Vorheriger Schritt' : 'Previous step'}
        disabled={curStep <= 1}
      >← {de ? 'Zurück' : 'Back'}</button>

      <button
        class={`pill ${curStep >= totalSteps ? 'opacity-50 cursor-not-allowed' : 'bg-[#1f6feb] text-white font-semibold'}`}
        onclick={() => curStep < totalSteps && curStep++}
        aria-label={de ? 'Nächster Schritt' : 'Next step'}
        disabled={curStep >= totalSteps}
      >{de ? 'Vor' : 'Next'} →</button>
    </div>
  </div>
</div>

<style>
  .env-content {
    --fg: var(--text);
    --mut: var(--muted);
    --acc: #58a6ff;
    --acc2: #3fb950;
    line-height: 1.65;
  }
  .env-content :global(h1) { font-size: 2.1rem; font-weight: 700; margin: 0.5rem 0 0.8rem; }
  .env-content :global(h2) { color: var(--acc); border-bottom: 1px solid var(--line); padding-bottom: 0.3rem; font-size: 1.5rem; font-weight: 600; margin: 1.8rem 0 0.8rem; }
  .env-content :global(h3) { font-weight: 600; }
  .env-content :global(a) { color: var(--acc); text-decoration: none; }
  .env-content :global(a:hover) { text-decoration: underline; }
  .env-content :global(.card) { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 1rem 1.3rem; margin: 0.8rem 0; }
  .env-content :global(.card h3) { margin: 0.2rem 0; }
  .env-content :global(.when) { color: var(--acc2); font-size: 0.9rem; font-weight: 600; }
  .env-content :global(.pill) { background: var(--card); color: var(--fg); border: 1px solid var(--line); border-radius: 999px; padding: 0.4rem 1rem; cursor: pointer; font-size: 0.95rem; }
  .env-content :global(.pill:hover) { border-color: #58a6ff; }
  .env-content :global(img) { max-width: 100%; height: auto; border-radius: 8px; }
  .env-content :global(svg) { max-width: 100%; height: auto; }
  @media (max-width: 700px) {
    .env-content { overflow-x: auto; }
    .env-content :global(svg) { min-width: 640px; }
  }
  .env-content :global(code) { font-family: ui-monospace, Menlo, monospace; overflow-wrap: anywhere; }
  .env-content :global(pre) { overflow-x: auto; }
  .env-content :global(table) { border-collapse: collapse; }
</style>
