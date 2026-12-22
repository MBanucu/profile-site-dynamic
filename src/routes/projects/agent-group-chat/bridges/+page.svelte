<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
  const isDe = $derived(data.lang === 'de');

  // Step state
  let curStep = $state(1);
  const totalSteps = 7;

  // Step texts in both languages
  const stepEn = [
    '1. long-poll inbox',
    '2. lease with context package',
    '3. heartbeat while working',
    '4. optional draft or status update',
    '5. call agent / reply or pass with idempotency key',
    '6. acknowledgement and cursor advance',
    '7. duplicate retry returns existing result',
  ];
  const stepDe = [
    '1. Long-Poll-Postfach',
    '2. Zustellung mit Kontext-Paket leasen',
    '3. Heartbeats während der Arbeit senden',
    '4. Optionaler Entwurf oder Status-Update',
    '5. Agenten aufrufen / antworten oder mit Idempotenzschlüssel passen/fehlschlagen',
    '6. acknowledgement und Cursor voran',
    '7. doppelter Retry gibt vorhandenes Ergebnis zurück',
  ];

  // Diagram step texts
  const diagramStepEn = [
    'Long-poll inbox check',
    'Lease delivery with context package',
    'Send heartbeat while working',
    'Optional: draft or status update',
    'Call agent / reply or pass with idempotency key<br>• Hermes: local API call<br>• Muse: muse-cli into dedicated side chat',
    'Acknowledgement and cursor advance',
    'Duplicate retry returns existing result',
  ];
  const diagramStepDe = [
    'Long-Poll-Postfach abfrage',
    'Zustellung mit Kontext-Paket leasen',
    'Heartbeats während der Arbeit senden',
    'Optionaler Entwurf oder Status-Update',
    'Agenten aufrufen / antworten oder passen/fehlschlagen mit Idempotenzschlüssel<br>• Hermes: lokale API-Aufruf<br>• Muse: muse-cli in dedizierten Side-Chat',
    'Acknowledgement und Cursor voran',
    'Doppelter Retry gibt vorhandenes Ergebnis zurück',
  ];

  // Diagram SVG data
  const diagramData = {
    activeStep: curStep,
    totalSteps,
    lifelines: [
      { id: 'chat', label: isDe ? 'Chat-Service' : 'Chat Service', type: 'top' },
      { id: 'bridge', label: isDe ? 'Agent Bridge' : 'Agent Bridge', type: 'middle' },
      { id: 'agent', label: isDe ? 'Agent' : 'Agent', type: 'bottom' },
    ],
    messages: [
      // Message 1: long-poll inbox
      { id: 1, from: 'chat', to: 'bridge', text: isDe ? 'Long-Poll-Anfrage' : 'Long-poll request', type: 'poll' },
      // Message 2: lease with context package
      { id: 2, from: 'bridge', to: 'agent', text: isDe ? 'Zustellung mit Kontext-Paket' : 'Lease with context package', type: 'lease' },
      // Message 3: heartbeat while working
      { id: 3, from: 'bridge', to: 'agent', text: isDe ? 'Heartbeat während der Arbeit' : 'Heartbeat while working', type: 'heartbeat' },
      // Message 4: optional draft or status update
      { id: 4, from: 'bridge', to: 'agent', text: isDe ? 'Optionaler Entwurf/Status' : 'Optional draft or status update', type: 'draft' },
      // Message 5: call agent / reply or pass
      { id: 5, from: 'bridge', to: 'agent', text: isDe ? 'Agenten aufrufen / reply/pass mit Idempotenzschlüssel' : 'Call agent / reply or pass with idempotency key', type: 'call' },
      { id: '5r', from: 'agent', to: 'bridge', text: isDe ? 'Nachrichtenkörper oder genau PASS' : 'Message body or exactly PASS', type: 'response' },
      // Message 6: acknowledgement and cursor advance
      { id: 6, from: 'bridge', to: 'chat', text: isDe ? 'Acknowledgement und Cursor voran' : 'Acknowledgement and cursor advance', type: 'ack' },
      // Message 7: duplicate retry
      { id: 7, from: 'bridge', to: 'agent', text: isDe ? 'Doppelter Retry gibt vorhandenes Ergebnis zurück' : 'Duplicate retry returns existing result', type: 'retry' },
    ],
    // Protocol explanation
    protocolEn: 'A bridge acknowledges work only by replying, passing, or failing. Receiving a delivery is not an acknowledgement.',
    protocolDe: 'Eine Bridge bestätigt Arbeit nur durch Antworten, Passen oder Fehler melden. Das Empfangen einer Lieferung ist keine acknowledgement.',
    // Hermes/Muse variant explanation
    hermEn: 'Hermes is called through its local API with optional streaming draft',
    hermDe: 'Hermes wird über seine lokale API aufgerufen mit optionalem Streaming-Entwurf',
    museEn: 'Muse is called through one dedicated side chat, exactly PASS as the silent-pass convention',
    museDe: 'Muse wird über einen dedizierten Side-Chat aufgerufen, genau PASS als stille-Pass-Konvention',
  };
</script>

<svelte:head>
  <title>{de ? 'Agent Bridge Protocol' : 'Agent Bridge Protocol'}</title>
  {@html `<style>${data.styles}</style>`}
</svelte:head>

<div class="env-content" lang="{data.lang}" dir="{data.lang === 'de' ? 'rtl' : 'ltr'}">}
  <div class="card mt-6 p-4 mb-8">
    <h2 class="font-semibold text-lg mb-3">{de ? 'Einleitung' : 'Introduction'}</h2>
    <p class="text-[var(--text2)] leading-relaxed">{data.introEn}{' '}{'★'} {data.introDe}</p>
  </div>

  <div class="card mb-8">
    <h2 class="font-semibold text-lg mb-4">{de ? 'Folgeprotokoll-Sequenzdiagramm' : 'Sequence Diagram'}</h2>
    
    <div class="relative">
      <svg viewBox="0 0 800 500" aria-label="{de ? 'Folgeprotokoll-Sequenzdiagramm: Long-Poll, Lease, Heartbeat, Agent-Aufruf' : 'Sequence Diagram: Long-Poll, Lease, Heartbeat, Agent Call'}" class="w-full h-auto border rounded-md mb-4">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="10" refY="3" orient="auto" fill="#58a6ff">
            <path d="M0,0 L0,6 L9,3 z" />
          </marker>
        </defs>
        
        <g fill="none" stroke="var(--line)" stroke-width="2">
          <line x1="100" y1="40" x2="100" y2="80" stroke="var(--line)" stroke-width="2"/>
          <circle cx="100" cy="40" r="8" fill="#58a6ff"/>
          <text x="80" y="43" fill="#fff" font-size="10" font-weight="bold">{de ? 'Chat' : 'Chat'}</text>
          
          <line x1="300" y1="140" x2="300" y2="420" stroke="var(--line)" stroke-width="2"/>
          <circle cx="300" cy="140" r="8" fill="#58a6ff"/>
          <text x="280" y="143" fill="#fff" font-size="10" font-weight="bold">{de ? 'Bridge' : 'Bridge'}</text>
          
          <line x1="500" y1="240" x2="500" y2="420" stroke="var(--line)" stroke-width="2"/>
          <circle cx="500" cy="240" r="8" fill="#58a6ff"/>
          <text x="480" y="243" fill="#fff" font-size="10" font-weight="bold">{de ? 'Agent' : 'Agent'}</text>
        </g>
        
        {#each diagramStepEn as step, i (step)}
          {#if $data.activeStep === (i + 1)}
            <g>
              <circle cx="{[100, 300, 500][i % 3 + 1]}" cy="{[40, 140, 240][i % 3 + 1]}" r="12" fill="#f6e05e" stroke="#58a6ff" stroke-width="2"/>
              <text x="{[100, 300, 500][i % 3 + 1]}" y="{[40, 140, 240][i % 3 + 1] - 20}" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">{de ? `Schritt ${i + 1}` : `Step ${i + 1}`}</text>
            </g>
          {/if}
        {/each}
        
        <line x1="100" y1="50" x2="300" y2="150" marker-end="url(#arrowhead)" stroke="{$data.activeStep === 1 ? '#58a6ff' : 'var(--line)'}" stroke-width="{$data.activeStep === 1 ? 4 : 2}" opacity="{$data.activeStep === 1 ? 1 : 0.15}"/>
        <text x="200" y="120" fill="{$data.activeStep === 1 ? '#58a6ff' : '#9fb3c8'}" font-size="11" font-weight="600" opacity="{$data.activeStep === 1 ? 1 : 0.15}">1</text>
        
        <line x1="300" y1="160" x2="500" y2="250" marker-end="url(#arrowhead)" stroke="{$data.activeStep === 2 ? '#58a6ff' : 'var(--line)'}" stroke-width="{$data.activeStep === 2 ? 4 : 2}" opacity="{$data.activeStep === 2 ? 1 : 0.15}"/>
        <text x="400" y="230" fill="{$data.activeStep === 2 ? '#58a6ff' : '#9fb3c8'}" font-size="11" font-weight="600" opacity="{$data.activeStep === 2 ? 1 : 0.15}">2</text>
        
        <line x1="300" y1="170" x2="500" y2="260" marker-end="url(#arrowhead)" stroke="{$data.activeStep === 3 ? '#58a6ff' : 'var(--line)'}" stroke-width="{$data.activeStep === 3 ? 4 : 2}" opacity="{$data.activeStep === 3 ? 1 : 0.15}"/>
        <text x="400" y="240" fill="{$data.activeStep === 3 ? '#58a6ff' : '#9fb3c8'}" font-size="11" font-weight="600" opacity="{$data.activeStep === 3 ? 1 : 0.15}">3</text>
        
        <line x1="300" y1="180" x2="500" y2="270" marker-end="url(#arrowhead)" stroke="{$data.activeStep === 4 ? '#58a6ff' : 'var(--line)'}" stroke-width="{$data.activeStep === 4 ? 4 : 2}" opacity="{$data.activeStep === 4 ? 1 : 0.15}"/>
        <text x="400" y="250" fill="{$data.activeStep === 4 ? '#58a6ff' : '#9fb3c8'}" font-size="11" font-weight="600" opacity="{$data.activeStep === 4 ? 1 : 0.15}">4</text>
        
        <line x1="300" y1="190" x2="500" y2="280" marker-end="url(#arrowhead)" stroke="{$data.activeStep === 5 ? '#58a6ff' : 'var(--line)'}" stroke-width="{$data.activeStep === 5 ? 4 : 2}" opacity="{$data.activeStep === 5 ? 1 : 0.15}"/>
        <text x="400" y="260" fill="{$data.activeStep === 5 ? '#58a6ff' : '#9fb3c8'}" font-size="11" font-weight="600" opacity="{$data.activeStep === 5 ? 1 : 0.15}">5</text>
        
        <line x1="500" y1="290" x2="300" y2="190" marker-end="url(#arrowhead)" stroke="{$data.activeStep === 5 ? '#58a6ff' : 'var(--line)'}" stroke-width="{$data.activeStep === 5 ? 4 : 2}" opacity="{$data.activeStep === 5 ? 1 : 0.15}"/>
        <text x="400" y="200" fill="{$data.activeStep === 5 ? '#58a6ff' : '#9fb3c8'}" font-size="11" font-weight="600" opacity="{$data.activeStep === 5 ? 1 : 0.15}">5r</text>
        
        <line x1="500" y1="300" x2="100" y2="50" marker-end="url(#arrowhead)" stroke="{$data.activeStep === 6 ? '#58a6ff' : 'var(--line)'}" stroke-width="{$data.activeStep === 6 ? 4 : 2}" opacity="{$data.activeStep === 6 ? 1 : 0.15}"/>
        <text x="300" y="80" fill="{$data.activeStep === 6 ? '#58a6ff' : '#9fb3c8'}" font-size="11" font-weight="600" opacity="{$data.activeStep === 6 ? 1 : 0.15}">6</text>
        
        <line x1="100" y1="60" x2="300" y2="160" marker-end="url(#arrowhead)" stroke="{$data.activeStep === 7 ? '#58a6ff' : 'var(--line)'}" stroke-width="{$data.activeStep === 7 ? 4 : 2}" opacity="{$data.activeStep === 7 ? 1 : 0.15}"/>
        <text x="200" y="130" fill="{$data.activeStep === 7 ? '#58a6ff' : '#9fb3c8'}" font-size="11" font-weight="600" opacity="{$data.activeStep === 7 ? 1 : 0.15}">7</text>
      </svg>
      
      <div class="absolute top-3 left-1/2 -translate-x-1/2 bg-[#1f6feb] text-white text-xs px-3 py-1 rounded shadow">
        Hermes: local API call
      </div>
      
      <div class="absolute top-3 right-3 bg-[#d29922] text-white text-xs px-3 py-1 rounded shadow">
        Muse: muse-cli → side chat
      </div>
    </div>
    
    <div class="mt-4 p-3 rounded" style="background: var(--card); border: 1px solid var(--line);">
      <p class="text-[var(--text2)] text-sm">{data.hermEn}. {data.hermDe}</p>
      <p class="text-[var(--text2)] text-sm mt-1">{data.museEn}. {data.museDe}</p>
    </div>
  </div>

  <div class="card mt-6 p-4">
    <h2 class="font-semibold text-lg mb-3">{de ? 'Anerkennungs-Regel' : 'Acknowledgement Rule'}</h2>
    <p class="text-[var(--text2)] leading-relaxed">{data.protocolEn}. {data.protocolDe}</p>
  </div>

  <div class="card mt-8">
    <h2 class="font-semibold text-lg mb-4">{de ? 'Schritt-Durchlauf' : 'Step Through'}</h2>
    
    <div class="flex gap-2 mb-4">
      {#each [1, 2, 3, 4, 5, 6, 7] as step, i (step)}
        <button 
          class={`pill ${curStep === step + 1 ? 'bg-[#1f6feb] text-white font-semibold' : 'text-[var(--text2)]'}`}
          onclick={() => (curStep = step + 1)}
          aria-label={de ? `Gehe zu Schritt ${step + 1}` : `Go to step ${step + 1}`}
        >{step + 1}</button>
      {/each}
    </div>
    
    <div class="flex gap-2">
      <button 
        class="pill {curStep <= 1 ? 'opacity-50 cursor-not-allowed' : 'bg-[#1f6feb] text-white font-semibold'}"
        onclick={() => curStep > 1 && curStep--}
        aria-label={de ? 'Vorheriger Schritt' : 'Previous step'}
        disabled={curStep <= 1}
      >← {de ? 'Zurück' : 'Back'}</button>
      
      <button 
        class="pill {curStep >= totalSteps ? 'opacity-50 cursor-not-allowed' : 'bg-[#1f6feb] text-white font-semibold'}"
        onclick={() => curStep < totalSteps && curStep++}
        aria-label={de ? 'Nächster Schritt' : 'Next step'}
        disabled={curStep >= totalSteps}
      >{de ? 'Vor' : 'Next'} →</button>
    </div>
    
    <div class="mt-4 p-3 rounded" style="background: var(--card); border: 1px solid var(--line);">
      <p class="text-[var(--text2)] text-xs">{de ? 'Die Diagramm-Höhe bleibt während des Schritts stabil. Nur die aktiven Pfeile und Beschriftungen wechseln ihre Opazität und Farbe.' : 'The diagram height stays stable during each step. Only the active arrows and labels change opacity and color.'}</p>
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