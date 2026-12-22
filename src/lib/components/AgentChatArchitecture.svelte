<script lang="ts">
  let { lang, step }: { lang: string; step: number } = $props();
  const de = $derived(lang === 'de');

  interface Block {
    id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    en: string | string[];
    de: string | string[];
    mono?: boolean;
    small?: boolean;
  }

  const blocks: Block[] = [
    { id: 'browser', x: 52, y: 286, w: 244, h: 64, en: "Michael's browser", de: 'Michaels Browser' },
    { id: 'serve', x: 390, y: 286, w: 130, h: 68, en: ['Tailscale Serve', 'tailnet-only'], de: ['Tailscale Serve', 'nur im Tailnet'], small: true },
    { id: 'chat-ui', x: 596, y: 286, w: 250, h: 68, en: 'Chat UI', de: 'Chat-UI' },
    { id: 'hermes-bridge', x: 590, y: 730, w: 170, h: 64, en: 'Hermes bridge', de: 'Hermes-Bridge' },
    { id: 'hermes-agent', x: 868, y: 772, w: 284, h: 70, en: 'Hermes agent', de: 'Hermes-Agent' },
    { id: 'muse-bridge', x: 390, y: 716, w: 170, h: 64, en: 'Muse bridge', de: 'Muse-Bridge' },
    { id: 'muse-cli', x: 390, y: 806, w: 170, h: 80, en: 'muse-cli', de: 'muse-cli', mono: true },
    { id: 'muse-side-chat', x: 40, y: 784, w: 252, h: 110, en: 'Dedicated Muse side chat', de: 'Dedizierter Muse-Seitenchat' }
  ];

  const sqliteRows = $derived([
    { en: 'messages', de: 'Nachrichten' },
    { en: 'rounds', de: 'Runden' },
    { en: 'deliveries', de: 'Zustellungen' }
  ]);

  interface DiagramArrow {
    id: number;
    segments: { d: string; head?: boolean }[];
    badge: { x: number; y: number };
    from: string[];
    to: string[];
  }

  // Segments without a head are pass-through gateway segments. The final
  // segment always points at the real receiver block.
  const arrows: DiagramArrow[] = [
    {
      id: 1,
      segments: [
        { d: 'M 296 318 L 390 318' },
        { d: 'M 520 318 L 596 318', head: true }
      ],
      badge: { x: 558, y: 318 },
      from: ['browser'],
      to: ['chat-ui']
    },
    {
      id: 2,
      segments: [{ d: 'M 936 470 L 1006 470', head: true }],
      badge: { x: 971, y: 470 },
      from: ['chat-service'],
      to: ['sqlite']
    },
    {
      id: 3,
      segments: [{ d: 'M 890 440 L 890 240 L 240 240 L 240 286', head: true }],
      badge: { x: 890, y: 360 },
      from: ['chat-service'],
      to: ['browser']
    },
    {
      id: 4,
      segments: [{ d: 'M 640 660 L 640 730', head: true }],
      badge: { x: 640, y: 695 },
      from: ['chat-service'],
      to: ['hermes-bridge']
    },
    {
      id: 5,
      segments: [{ d: 'M 760 750 L 840 750', head: true }],
      badge: { x: 800, y: 750 },
      from: ['hermes-bridge'],
      to: ['hermes-api', 'hermes-agent']
    },
    {
      id: 6,
      segments: [
        { d: 'M 840 778 L 760 778' },
        { d: 'M 710 730 L 710 660', head: true }
      ],
      badge: { x: 710, y: 695 },
      from: ['hermes-api', 'hermes-agent', 'hermes-bridge'],
      to: ['chat-service']
    },
    {
      id: 7,
      segments: [{ d: 'M 936 505 L 1006 505', head: true }],
      badge: { x: 971, y: 505 },
      from: ['chat-service'],
      to: ['sqlite']
    },
    {
      id: 8,
      segments: [{ d: 'M 586 660 L 586 700 L 536 700 L 536 716', head: true }],
      badge: { x: 586, y: 680 },
      from: ['chat-service'],
      to: ['muse-bridge']
    },
    {
      id: 9,
      segments: [
        { d: 'M 520 780 L 520 806' },
        { d: 'M 390 850 L 292 850', head: true }
      ],
      badge: { x: 341, y: 850 },
      from: ['muse-bridge'],
      to: ['muse-side-chat']
    },
    {
      id: 10,
      segments: [
        { d: 'M 292 820 L 390 820' },
        { d: 'M 470 806 L 470 780' },
        { d: 'M 500 716 L 500 640 L 576 640', head: true }
      ],
      badge: { x: 538, y: 640 },
      from: ['muse-side-chat', 'muse-cli', 'muse-bridge'],
      to: ['chat-service']
    },
    {
      id: 11,
      segments: [{ d: 'M 936 540 L 1006 540', head: true }],
      badge: { x: 971, y: 540 },
      from: ['chat-service'],
      to: ['sqlite']
    }
  ];

  const current = $derived(arrows.find((a) => a.id === step) ?? arrows[0]);
  const hot = $derived(new Set([...current.from, ...current.to]));

  function isBlockHot(id: string): boolean {
    return hot.has(id);
  }

  function lines(value: string | string[]): string[] {
    return Array.isArray(value) ? value : [value];
  }
</script>

<div class="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--card)] p-2">
  <svg
    viewBox="0 0 1220 1000"
    class="h-auto w-full min-w-[980px]"
    role="img"
    aria-label={de
      ? 'Architekturdiagramm des privaten Agenten-Gruppenchats: Browser, Tailscale Serve, Chat-Dienst, SQLite, Hermes- und Muse-Bridge'
      : 'Architecture diagram of the private agent group chat: browser, Tailscale Serve, chat service, SQLite, Hermes and Muse bridges'}
  >
    <defs>
      <marker id="ac-head-active" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="#f0883e" />
      </marker>
      <marker id="ac-head-idle" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="#8b949e" />
      </marker>
    </defs>

    <!-- Containers -->
    <g>
      <!-- Public website: separate, greyed, no connection to the private chat -->
      <rect x="16" y="16" width="300" height="150" rx="14" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.75" />
      <text x="32" y="38" class="container-title muted">{de ? 'Öffentliche Website' : 'Public website'}</text>
      <rect x="38" y="50" width="256" height="40" rx="8" fill="var(--card)" stroke="var(--line)" opacity="0.75" />
      <text x="166" y="75" text-anchor="middle" class="block-label muted">Tailscale Funnel</text>
      <rect x="38" y="98" width="256" height="44" rx="8" fill="var(--card)" stroke="var(--line)" opacity="0.75" />
      <text x="166" y="125" text-anchor="middle" class="block-label muted">
        {de ? 'Öffentliche Seiten & diese Spez.' : 'Public pages & this spec'}
      </text>
      <text x="166" y="159" text-anchor="middle" class="tiny muted">
        {de ? 'kein Pfeil zum privaten Chat' : 'no arrow to the private chat'}
      </text>
    </g>

    <!-- Tailnet: L-shaped boundary around Michael's device and the phone -->
    <path
      d="M 8 182 L 1212 182 L 1212 988 L 350 988 L 350 640 L 8 640 Z"
      fill="color-mix(in srgb, #58a6ff 4%, transparent)"
      stroke="color-mix(in srgb, #58a6ff 45%, var(--line))"
      stroke-width="1.5"
      stroke-linejoin="round"
    />
    <text x="28" y="208" class="container-title accent">{de ? 'Tailnet · privat' : 'Tailnet · private'}</text>

    <!-- Michael's device -->
    <rect x="24" y="230" width="300" height="160" rx="12" fill="color-mix(in srgb, var(--card) 55%, transparent)" stroke="var(--line)" stroke-width="1.5" />
    <text x="40" y="262" class="container-title">{de ? 'Michaels Gerät' : "Michael's device"}</text>

    <!-- Phone / Termux -->
    <rect x="366" y="230" width="834" height="744" rx="14" fill="color-mix(in srgb, var(--card) 45%, transparent)" stroke="var(--line)" stroke-width="1.5" />
    <text x="384" y="262" class="container-title">{de ? 'Telefon · Termux (privat)' : 'Phone · Termux (private)'}</text>

    <!-- Muse side chat: outside the phone and outside the tailnet -->
    <rect x="16" y="668" width="300" height="280" rx="12" fill="color-mix(in srgb, var(--card) 45%, transparent)" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="6 5" />
    <text x="32" y="694" class="container-title">{de ? 'Muse-Seitenchat (außerhalb des Telefons)' : 'Muse side chat (outside phone)'}</text>

    <!-- Chat service container block and its router sub-block -->
    <g>
      <rect x="576" y="440" width="360" height="220" rx="12" class={isBlockHot('chat-service') ? 'block-rect active' : 'block-rect'} />
      <text x="594" y="470" class="block-label strong" text-anchor="start">{de ? 'Chat-Dienst' : 'Chat service'}</text>
      <rect x="600" y="500" width="312" height="130" rx="10" fill="var(--bg)" stroke="var(--line)" stroke-width="1.2" />
      <text x="756" y="548" text-anchor="middle" class="block-label strong">{de ? 'Router & Runden-Engine' : 'Router & round engine'}</text>
      <text x="756" y="574" text-anchor="middle" class="sub-label">
        {de ? 'Erwähnungen · Antwort-Routing · Runden' : 'mentions · reply routing · rounds'}
      </text>
    </g>

    <!-- SQLite WAL block -->
    <g>
      <rect x="1006" y="286" width="178" height="260" rx="12" class={isBlockHot('sqlite') ? 'block-rect active' : 'block-rect'} />
      <text x="1022" y="314" class="block-label strong" text-anchor="start">SQLite · WAL</text>
      {#each sqliteRows as row, i (row.en)}
        <rect x="1022" y={306 + 46 * i + 20} width="146" height="36" rx="18" fill="var(--bg)" stroke="var(--line)" stroke-width="1.2" />
        <text x="1095" y={306 + 46 * i + 43} text-anchor="middle" class="sub-label">{de ? row.de : row.en}</text>
      {/each}
    </g>

    <!-- Hermes API block with the Hermes agent inside -->
    <g>
      <rect x="840" y="720" width="340" height="140" rx="12" class={isBlockHot('hermes-api') ? 'block-rect active' : 'block-rect'} />
      <text x="856" y="746" class="block-label strong" text-anchor="start">Hermes API</text>
    </g>

    <!-- Plain blocks -->
    {#each blocks as block (block.id)}
      <g>
        <rect
          x={block.x}
          y={block.y}
          width={block.w}
          height={block.h}
          rx="10"
          class={isBlockHot(block.id) ? 'block-rect active' : 'block-rect'}
        />
        {#if lines(block.en).length === 1}
          <text
            x={block.x + block.w / 2}
            y={block.y + block.h / 2 + 5}
            text-anchor="middle"
            class="block-label {block.mono ? 'mono' : ''}"
          >{de ? (block.de as string) : (block.en as string)}</text>
        {:else}
          <text x={block.x + block.w / 2} y={block.y + block.h / 2 - 6} text-anchor="middle" class="block-label">
            {de ? lines(block.de)[0] : lines(block.en)[0]}
          </text>
          <text x={block.x + block.w / 2} y={block.y + block.h / 2 + 16} text-anchor="middle" class="sub-label">
            {de ? lines(block.de)[1] : lines(block.en)[1]}
          </text>
        {/if}
      </g>
    {/each}

    <!-- Arrows, badges and arrow labels -->
    {#each arrows as arrow (arrow.id)}
      <g opacity={arrow.id === step ? 1 : 0.15}>
        {#each arrow.segments as segment, i (i)}
          <path
            d={segment.d}
            fill="none"
            stroke={arrow.id === step ? '#f0883e' : '#8b949e'}
            stroke-width={arrow.id === step ? 3.5 : 2.2}
            stroke-linecap="round"
            stroke-linejoin="round"
            marker-end={segment.head ? `url(#${arrow.id === step ? 'ac-head-active' : 'ac-head-idle'})` : undefined}
          />
        {/each}
        <circle cx={arrow.badge.x} cy={arrow.badge.y} r="12" fill={arrow.id === step ? '#f0883e' : '#8b949e'} stroke={arrow.id === step ? '#ffd7b0' : 'none'} stroke-width="1.5" />
        <text x={arrow.badge.x} y={arrow.badge.y + 4.5} text-anchor="middle" class="badge-label" fill={arrow.id === step ? '#1f1300' : '#ffffff'}>
          {arrow.id}
        </text>
      </g>
    {/each}
  </svg>
</div>

<style>
  .container-title {
    font-size: 13.5px;
    font-weight: 600;
    fill: var(--text2);
  }
  .container-title.accent { fill: #58a6ff; }
  .container-title.muted { fill: var(--muted); }

  .block-rect {
    fill: var(--card);
    stroke: var(--line);
    stroke-width: 1.5;
  }
  .block-rect.active {
    fill: color-mix(in srgb, #f0883e 16%, var(--card));
    stroke: #f0883e;
    stroke-width: 2.5;
  }

  .block-label {
    font-size: 14px;
    font-weight: 500;
    fill: var(--text);
  }
  .block-label.strong {
    font-weight: 700;
  }
  .block-label.mono {
    font-family: ui-monospace, Menlo, monospace;
    font-weight: 600;
  }
  .block-label.muted { fill: var(--muted); }

  .sub-label {
    font-size: 11.5px;
    fill: var(--muted);
  }
  .tiny {
    font-size: 11px;
    fill: var(--muted);
  }
  .mono { font-family: ui-monospace, Menlo, monospace; }

  .badge-label {
    font-size: 13px;
    font-weight: 700;
  }
</style>
