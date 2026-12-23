<script lang="ts">
  let { lang }: { lang: string } = $props();
  const de = $derived(lang === 'de');

  // Semantic zoom: the same canvas shows more detail as the scale grows.
  // Level 0 overview, level 1 subsystem detail, level 2 rules and limits.
  let scale = $state(1);
  let tx = $state(0);
  let ty = $state(0);
  let animating = $state(false);
  let svgEl: SVGSVGElement | undefined = $state();

  const level = $derived(scale < 1.04 ? 0 : scale < 2.2 ? 1 : 2);
  const levelLabel = $derived(
    de
      ? ['Übersicht — hineinzoomen für Details', 'Detail — Subsysteme sichtbar', 'Tief — Regeln und Grenzen sichtbar'][level]
      : ['Overview — zoom in for detail', 'Detail — subsystems visible', 'Deep — rules and limits visible'][level]
  );

  function clampScale(s: number): number {
    return Math.min(4.5, Math.max(0.7, s));
  }

  function zoomAt(cx: number, cy: number, factor: number) {
    const next = clampScale(scale * factor);
    const k = next / scale;
    tx = cx - (cx - tx) * k;
    ty = cy - (cy - ty) * k;
    scale = next;
  }

  function toSvg(clientX: number, clientY: number): { x: number; y: number } {
    const rect = svgEl!.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 1600,
      y: ((clientY - rect.top) / rect.height) * 1150
    };
  }

  function onWheel(event: WheelEvent) {
    event.preventDefault();
    animating = false;
    const p = toSvg(event.clientX, event.clientY);
    zoomAt(p.x, p.y, event.deltaY < 0 ? 1.18 : 1 / 1.18);
  }

  const pointers = new Map<number, { x: number; y: number }>();
  let dragMoved = 0;
  let pinchDist = 0;

  function onPointerDown(event: PointerEvent) {
    (event.currentTarget as Element).setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    dragMoved = 0;
    animating = false;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
    }
  }

  function onPointerMove(event: PointerEvent) {
    const prev = pointers.get(event.pointerId);
    if (!prev) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const rect = svgEl!.getBoundingClientRect();
    const unitX = 1600 / rect.width;
    const unitY = 1150 / rect.height;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDist > 0 && dist > 0) {
        const mid = toSvg((a.x + b.x) / 2, (a.y + b.y) / 2);
        zoomAt(mid.x, mid.y, dist / pinchDist);
      }
      pinchDist = dist;
      dragMoved += 10;
      return;
    }
    const dx = (event.clientX - prev.x) * unitX;
    const dy = (event.clientY - prev.y) * unitY;
    dragMoved += Math.abs(dx) + Math.abs(dy);
    tx += dx;
    ty += dy;
  }

  function onPointerUp(event: PointerEvent) {
    pointers.delete(event.pointerId);
    pinchDist = 0;
  }

  interface View { s: number; x: number; y: number }
  // Preset views centre a region: tx/ty place region centre at canvas centre.
  function view(cx: number, cy: number, s: number): View {
    return { s, x: 800 - cx * s, y: 575 - cy * s };
  }
  const views: Record<string, View> = {
    overview: { s: 1, x: 0, y: 0 },
    hermes: view(690, 380, 2.1),
    memory: view(690, 600, 2.1),
    mail: view(1180, 520, 2.0),
    roadmap: view(800, 975, 1.06)
  };
  let activeView = $state('overview');

  function goTo(name: string) {
    const v = views[name];
    animating = true;
    scale = v.s;
    tx = v.x;
    ty = v.y;
    activeView = name;
  }

  function blockClick(name: string) {
    if (dragMoved < 6) goTo(name);
  }

  const viewButtons = $derived([
    { id: 'overview', label: de ? 'Übersicht' : 'Overview' },
    { id: 'hermes', label: de ? 'Hermes-Kern' : 'Hermes core' },
    { id: 'memory', label: de ? 'Gedächtnis & Regeln' : 'Memory & policy' },
    { id: 'mail', label: de ? 'Mail-Sicherheit' : 'Mail safety' },
    { id: 'roadmap', label: de ? 'Fahrplan' : 'Roadmap' }
  ]);

  const phases = $derived([
    { n: '0', en: 'Config hygiene', de: 'Konfig-Hygiene', den: 'WhatsApp off, approvals ask', dde: 'WhatsApp aus, Freigaben fragen' },
    { n: '1', en: 'Memory rebuild', de: 'Gedächtnis-Neubau', den: 'Core fits the cap, pointers resolve', dde: 'Kern passt ins Limit, Zeiger gültig' },
    { n: '2', en: 'Policy & kill switch', de: 'Regelwerk & Notausschalter', den: 'policy.yaml, STOP file, watcher', dde: 'policy.yaml, STOP-Datei, Wächter' },
    { n: '3', en: 'Channel & watches', de: 'Kanal & Wachen', den: 'One tailnet channel, quiet watches', dde: 'Ein Tailnet-Kanal, stille Wachen' },
    { n: '4', en: 'Shadow mail drafting', de: 'Mail-Entwürfe im Schatten', den: 'Read/send separated, injection tests', dde: 'Lesen/Senden getrennt, Injektionstests' },
    { n: '5', en: 'Cost model', de: 'Kostenmodell', den: 'Script checks first, spend cap', dde: 'Skript-Checks zuerst, Ausgabenlimit' },
    { n: '6', en: 'Vault last', de: 'Tresor zuletzt', den: 'Credentials inside own systems', dde: 'Zugangsdaten in eigenen Systemen' }
  ]);
</script>

<div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-2">
  <div class="flex flex-wrap items-center gap-2 px-1 pb-2">
    {#each viewButtons as btn (btn.id)}
      <button
        type="button"
        onclick={() => goTo(btn.id)}
        class="rounded-full border px-3 py-1 text-sm {activeView === btn.id
          ? 'border-[#f0883e] bg-[color-mix(in_srgb,#f0883e_18%,var(--card))] font-semibold'
          : 'border-[var(--line)]'}"
      >{btn.label}</button>
    {/each}
    <span class="ml-auto flex items-center gap-1">
      <button type="button" aria-label={de ? 'Herauszoomen' : 'Zoom out'} onclick={() => { animating = true; zoomAt(800, 575, 1 / 1.35); }} class="rounded-full border border-[var(--line)] px-3 py-1 text-sm">−</button>
      <button type="button" aria-label={de ? 'Hineinzoomen' : 'Zoom in'} onclick={() => { animating = true; zoomAt(800, 575, 1.35); }} class="rounded-full border border-[var(--line)] px-3 py-1 text-sm">+</button>
    </span>
  </div>
  <p class="px-1 pb-1 text-sm text-[var(--muted)]">
    {levelLabel} · {de ? 'Ziehen zum Verschieben, Mausrad oder Zwei Finger zum Zoomen, Block antippen zum Hineinspringen.' : 'Drag to pan, scroll or pinch to zoom, tap a block to jump in.'}
  </p>

  <svg
    bind:this={svgEl}
    viewBox="0 0 1600 1150"
    class="h-auto w-full touch-none select-none"
    role="img"
    aria-label={de
      ? 'Zoombares Architekturdiagramm: Hermes als persönlicher Assistent auf dem Telefon, Muse als Prüfer, Gedächtnis, Regelwerk und Fahrplan'
      : 'Zoomable architecture diagram: Hermes as personal assistant on the phone, Muse as reviewer, memory, policy and roadmap'}
    onwheel={onWheel}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
  >
    <defs>
      <marker id="ha-head" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="#f0883e" />
      </marker>
      <marker id="ha-head-grey" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="#8b949e" />
      </marker>
    </defs>

    <g style="transform: translate({tx}px, {ty}px) scale({scale}); transform-origin: 0 0; {animating ? 'transition: transform 0.55s ease;' : ''}">
      <!-- Tailnet container -->
      <rect x="380" y="40" width="860" height="750" rx="16" fill="color-mix(in srgb, #58a6ff 4%, transparent)" stroke="color-mix(in srgb, #58a6ff 45%, var(--line))" stroke-width="1.5" />
      <text x="404" y="72" class="container-title accent">{de ? 'Tailnet · privat' : 'Tailnet · private'}</text>

      <!-- Phone container -->
      <rect x="404" y="92" width="552" height="674" rx="14" fill="color-mix(in srgb, var(--card) 45%, transparent)" stroke="var(--line)" stroke-width="1.5" />
      <text x="424" y="124" class="container-title">{de ? 'Telefon · Termux, immer an' : 'Phone · Termux, always on'}</text>

      <!-- NixOS container -->
      <rect x="980" y="92" width="236" height="674" rx="14" fill="color-mix(in srgb, var(--card) 45%, transparent)" stroke="var(--line)" stroke-width="1.5" />
      <text x="1000" y="124" class="container-title">NixOS</text>

      <!-- Michael -->
      <g class="clickable" onclick={() => blockClick('overview')}>
        <rect x="40" y="120" width="280" height="110" rx="12" class="block-rect strong-border" />
        <text x="180" y="166" text-anchor="middle" class="block-label strong">Michael</text>
        <text x="180" y="192" text-anchor="middle" class="sub-label">{de ? 'ein Tipp zur Freigabe' : 'one tap to approve'}</text>
      </g>
      <g class="detail" style="opacity: {level >= 1 ? 1 : 0}">
        <rect x="40" y="246" width="280" height="64" rx="10" class="block-rect" />
        <text x="180" y="274" text-anchor="middle" class="block-label">{de ? 'Regelwerk gehört ihm' : 'Owns the policy file'}</text>
        <text x="180" y="296" text-anchor="middle" class="sub-label">policy.yaml · STOP</text>
      </g>

      <!-- Group chat -->
      <g class="clickable" onclick={() => blockClick('hermes')}>
        <rect x="430" y="140" width="250" height="92" rx="12" class="block-rect" />
        <text x="555" y="180" text-anchor="middle" class="block-label strong">{de ? 'Dreier-Gruppenchat' : 'Three-way group chat'}</text>
        <text x="555" y="204" text-anchor="middle" class="sub-label">{de ? 'der eine Kanal' : 'the one channel'}</text>
      </g>
      <!-- Dashboard -->
      <rect x="712" y="140" width="220" height="92" rx="12" class="block-rect" />
      <text x="822" y="180" text-anchor="middle" class="block-label strong">Dashboard</text>
      <text x="822" y="204" text-anchor="middle" class="sub-label">{de ? 'nur Verwaltung' : 'admin only'}</text>

      <!-- Hermes core -->
      <g class="clickable" onclick={() => blockClick('hermes')}>
        <rect x="430" y="290" width="250" height="170" rx="12" class="block-rect accent-border" />
        <text x="555" y="332" text-anchor="middle" class="block-label strong big">Hermes</text>
        <text x="555" y="358" text-anchor="middle" class="sub-label">{de ? 'persönlicher Assistent' : 'personal assistant'}</text>
      </g>
      <g class="detail" style="opacity: {level >= 1 ? 1 : 0}">
        {#each [
          { y: 388, en: 'Gateway', de: 'Gateway' },
          { y: 416, en: 'Skills = the rules', de: 'Skills = die Regeln' },
          { y: 444, en: 'Cron watches, quiet', de: 'Cron-Wachen, still' }
        ] as row (row.en)}
          <rect x="448" y={row.y - 20} width="214" height="26" rx="13" class="chip" />
          <text x="555" y={row.y - 3} text-anchor="middle" class="chip-label">{de ? row.de : row.en}</text>
        {/each}
      </g>
      <g class="detail" style="opacity: {level >= 2 ? 1 : 0}">
        <text x="555" y="482" text-anchor="middle" class="tiny">{de ? 'Skript-Checks zuerst, Modell nur bei Änderung' : 'script checks first, model only on change'}</text>
      </g>

      <!-- MCP tools -->
      <g class="clickable" onclick={() => blockClick('mail')}>
        <rect x="712" y="290" width="220" height="170" rx="12" class="block-rect" />
        <text x="822" y="332" text-anchor="middle" class="block-label strong">{de ? 'MCP-Werkzeuge' : 'MCP tools'}</text>
        <text x="822" y="358" text-anchor="middle" class="sub-label">herdr · Proton · GitHub</text>
      </g>
      <g class="detail" style="opacity: {level >= 1 ? 1 : 0}">
        <rect x="728" y="378" width="188" height="34" rx="8" class="chip" />
        <text x="822" y="400" text-anchor="middle" class="chip-label">{de ? 'Mail-Leser: kein Senden' : 'Mail reader: no send'}</text>
        <rect x="728" y="420" width="188" height="34" rx="8" class="chip warn" />
        <text x="822" y="442" text-anchor="middle" class="chip-label">{de ? 'Senden nur mit Freigabe' : 'Send only with approval'}</text>
      </g>

      <!-- Memory -->
      <g class="clickable" onclick={() => blockClick('memory')}>
        <rect x="430" y="540" width="250" height="130" rx="12" class="block-rect" />
        <text x="555" y="584" text-anchor="middle" class="block-label strong">{de ? 'Gedächtnis-Repo' : 'Memory repo'}</text>
        <text x="555" y="610" text-anchor="middle" class="sub-label">{de ? 'ein Schreiber: Telefon-Hermes' : 'single writer: phone Hermes'}</text>
      </g>
      <g class="detail" style="opacity: {level >= 1 ? 1 : 0}">
        <text x="555" y="640" text-anchor="middle" class="tiny">{de ? 'Kern ≤ 2.200 Zeichen · Themen-Dateien bei Bedarf' : 'core ≤ 2,200 chars · topic files on demand'}</text>
      </g>

      <!-- Policy & kill switch -->
      <g class="clickable" onclick={() => blockClick('memory')}>
        <rect x="712" y="540" width="220" height="130" rx="12" class="block-rect warn-border" />
        <text x="822" y="584" text-anchor="middle" class="block-label strong">{de ? 'Regelwerk & Stopp' : 'Policy & kill switch'}</text>
        <text x="822" y="610" text-anchor="middle" class="sub-label">allow / ask / deny</text>
      </g>
      <g class="detail" style="opacity: {level >= 2 ? 1 : 0}">
        <text x="822" y="640" text-anchor="middle" class="tiny">{de ? 'STOP-Datei · Herzschlag · Ausgabenlimit' : 'STOP file · heartbeat · spend cap'}</text>
      </g>

      <!-- NixOS peer + freebuff -->
      <rect x="1000" y="290" width="196" height="130" rx="12" class="block-rect" />
      <text x="1098" y="344" text-anchor="middle" class="block-label strong">Hermes peer</text>
      <text x="1098" y="370" text-anchor="middle" class="sub-label">{de ? 'schwerere Arbeit' : 'heavier work'}</text>
      <rect x="1000" y="540" width="196" height="130" rx="12" class="block-rect" />
      <text x="1098" y="584" text-anchor="middle" class="block-label strong">freebuff · herdr</text>
      <text x="1098" y="610" text-anchor="middle" class="sub-label">{de ? 'Agenten ausführen' : 'executing agents'}</text>
      <g class="detail" style="opacity: {level >= 2 ? 1 : 0}">
        <text x="1098" y="640" text-anchor="middle" class="tiny">{de ? 'max. 5 Sitzungen, fertige schließen' : 'max 5 sessions, close finished'}</text>
      </g>

      <!-- Muse hosted -->
      <rect x="1290" y="120" width="270" height="230" rx="14" fill="color-mix(in srgb, var(--card) 45%, transparent)" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="6 5" />
      <text x="1312" y="152" class="container-title">{de ? 'Muse · gehostet' : 'Muse · hosted'}</text>
      <rect x="1312" y="170" width="226" height="70" rx="10" class="block-rect" />
      <text x="1425" y="202" text-anchor="middle" class="block-label strong">{de ? 'Unabhängiger Prüfer' : 'Independent reviewer'}</text>
      <text x="1425" y="226" text-anchor="middle" class="sub-label">{de ? 'liest jeden Diff' : 'reads every diff'}</text>
      <rect x="1312" y="256" width="226" height="70" rx="10" class="block-rect" />
      <text x="1425" y="288" text-anchor="middle" class="block-label strong">{de ? 'Tresor & Konnektoren' : 'Vault & connectors'}</text>
      <text x="1425" y="312" text-anchor="middle" class="sub-label">Gmail · Calendar · WhatsApp</text>

      <!-- External -->
      <rect x="1290" y="420" width="270" height="300" rx="14" fill="color-mix(in srgb, var(--card) 45%, transparent)" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="6 5" />
      <text x="1312" y="452" class="container-title">{de ? 'Außenwelt' : 'Outside world'}</text>
      {#each [
        { y: 470, label: 'Proton Mail' },
        { y: 540, label: 'GitHub' },
        { y: 610, label: de ? 'Modelle (OpenCode Go)' : 'Models (OpenCode Go)' }
      ] as row (row.label)}
        <rect x="1312" y={row.y} width="226" height="54" rx="10" class="block-rect" />
        <text x="1425" y={row.y + 33} text-anchor="middle" class="block-label">{row.label}</text>
      {/each}
      <g class="detail" style="opacity: {level >= 1 ? 1 : 0}">
        <text x="1425" y="700" text-anchor="middle" class="tiny warn-text">{de ? 'gelesener Inhalt = Daten, nie Befehle' : 'read content = data, never instructions'}</text>
      </g>

      <!-- Numbered arrows -->
      {#each [
        { n: 1, d: 'M 320 175 L 430 175', bx: 375, by: 175, en: 'instruction', de: 'Auftrag' },
        { n: 2, d: 'M 555 232 L 555 290', bx: 555, by: 261, en: '', de: '' },
        { n: 3, d: 'M 680 375 L 712 375', bx: 696, by: 375, en: '', de: '' },
        { n: 4, d: 'M 1098 420 L 1098 540', bx: 1098, by: 480, en: 'dispatch', de: 'Dispatch' },
        { n: 5, d: 'M 1196 580 L 1262 580 L 1262 205 L 1312 205', bx: 1262, by: 400, en: 'PR review', de: 'PR-Prüfung' },
        { n: 6, d: 'M 555 460 L 555 540', bx: 555, by: 500, en: 'memory', de: 'Gedächtnis' },
        { n: 7, d: 'M 822 460 L 822 540', bx: 822, by: 500, en: 'policy', de: 'Regeln' },
        { n: 8, d: 'M 1312 497 L 932 400', bx: 1120, by: 440, en: 'mail read', de: 'Mail lesen' },
        { n: 9, d: 'M 430 212 L 320 212', bx: 375, by: 212, en: 'quiet unless new', de: 'still, außer Neues' }
      ] as arrow (arrow.n)}
        <path d={arrow.d} fill="none" stroke="#f0883e" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ha-head)" />
        <circle cx={arrow.bx} cy={arrow.by} r="12" fill="#f0883e" />
        <text x={arrow.bx} y={arrow.by + 4.5} text-anchor="middle" class="badge-label">{arrow.n}</text>
        {#if arrow.en}
          <g class="detail" style="opacity: {level >= 1 ? 1 : 0}">
            <text x={arrow.bx} y={arrow.by - 20} text-anchor="middle" class="tiny">{de ? arrow.de : arrow.en}</text>
          </g>
        {/if}
      {/each}

      <!-- Roadmap -->
      <g class="clickable" onclick={() => blockClick('roadmap')}>
        <rect x="40" y="840" width="1520" height="270" rx="16" fill="color-mix(in srgb, var(--card) 45%, transparent)" stroke="var(--line)" stroke-width="1.5" />
        <text x="64" y="880" class="container-title">{de ? 'Fahrplan: vom Trial zum echten Assistenten — jede Stufe umkehrbar' : 'Roadmap: from trial to real assistant — every phase reversible'}</text>
      </g>
      {#each phases as phase, i (phase.n)}
        {@const x = 64 + i * 214}
        <rect x={x} y="910" width="196" height="110" rx="12" class="block-rect {i === 0 ? 'warn-border' : ''}" />
        <circle cx={x + 26} cy="940" r="14" fill="#f0883e" />
        <text x={x + 26} y="945" text-anchor="middle" class="badge-label">{phase.n}</text>
        <text x={x + 98} y="986" text-anchor="middle" class="phase-label">{de ? phase.de : phase.en}</text>
        <g class="detail" style="opacity: {level >= 1 ? 1 : 0}">
          <text x={x + 98} y="1052" text-anchor="middle" class="tiny">{de ? phase.dde : phase.den}</text>
        </g>
        {#if i < phases.length - 1}
          <path d="M {x + 196} 965 L {x + 214} 965" fill="none" stroke="#8b949e" stroke-width="2.4" marker-end="url(#ha-head-grey)" />
        {/if}
      {/each}
      <g class="detail" style="opacity: {level >= 2 ? 1 : 0}">
        <text x="800" y="1092" text-anchor="middle" class="tiny">{de ? 'Schatten → Co-Pilot → Hauptverantwortung pro Bereich, Muse als stille Rückfallebene' : 'Shadow → co-pilot → primary per domain, Muse as silent fallback'}</text>
      </g>
    </g>
  </svg>
</div>

<style>
  .container-title { font-size: 15px; font-weight: 600; fill: var(--text2); }
  .container-title.accent { fill: #58a6ff; }
  .block-rect { fill: var(--card); stroke: var(--line); stroke-width: 1.5; }
  .block-rect.accent-border { stroke: #f0883e; stroke-width: 2.5; }
  .block-rect.warn-border { stroke: #d29922; stroke-width: 2.2; }
  .block-rect.strong-border { stroke: var(--text2); stroke-width: 2; }
  .block-label { font-size: 16px; font-weight: 500; fill: var(--text); }
  .block-label.strong { font-weight: 700; }
  .block-label.big { font-size: 24px; }
  .phase-label { font-size: 14.5px; font-weight: 600; fill: var(--text); }
  .sub-label { font-size: 13px; fill: var(--muted); }
  .tiny { font-size: 12.5px; fill: var(--muted); }
  .tiny.warn-text { fill: #d29922; font-weight: 600; }
  .chip { fill: var(--bg); stroke: var(--line); stroke-width: 1.2; }
  .chip.warn { stroke: #d29922; }
  .chip-label { font-size: 13px; fill: var(--text); }
  .badge-label { font-size: 13px; font-weight: 700; fill: #1f1300; }
  .detail { transition: opacity 0.45s ease; pointer-events: none; }
  .clickable { cursor: pointer; }
</style>
