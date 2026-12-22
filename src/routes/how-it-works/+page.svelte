<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  const BLOCKS = [
    { x: 20, en: 'Visitor browser', de: 'Besucher-Browser', sub_en: 'employer, anywhere', sub_de: 'Arbeitgeber, überall' },
    { x: 250, en: 'Tailscale Funnel', de: 'Tailscale Funnel', sub_en: 'public HTTPS, no open ports', sub_de: 'öffentliches HTTPS' },
    { x: 480, en: 'SvelteKit app', de: 'SvelteKit-App', sub_en: 'Node in Termux, port 18082', sub_de: 'Node in Termux, Port 18082' },
    { x: 710, en: 'SQLite database', de: 'SQLite-Datenbank', sub_en: 'content, messages, counter', sub_de: 'Inhalte, Nachrichten, Zähler' }
  ];
  const STEPS = [
    { en: 'HTTPS request', de: 'HTTPS-Anfrage' },
    { en: 'proxy to localhost', de: 'Proxy auf localhost' },
    { en: 'SQL queries, render page', de: 'SQL-Abfragen, Seite rendern' }
  ];
  const STACK = [
    { part_en: 'Frontend', part_de: 'Frontend', old: 'Vanilla HTML/CSS/JS, data-en/data-de attributes', old_de: 'Vanilla HTML/CSS/JS, data-en/data-de-Attribute', new_en: 'SvelteKit + TypeScript + Tailwind CSS v4, server-rendered', new_de: 'SvelteKit + TypeScript + Tailwind CSS v4, serverseitig gerendert' },
    { part_en: 'Backend', part_de: 'Backend', old: 'Python 3 standard-library server', old_de: 'Python-3-Standardbibliothek-Server', new_en: 'Node.js app (adapter-node) in Termux', new_de: 'Node.js-App (adapter-node) in Termux' },
    { part_en: 'Data', part_de: 'Daten', old_en: 'Content hard-coded in HTML/JS, SQLite only for the counter', old_de: 'Inhalte fest in HTML/JS, SQLite nur für den Zähler', new_en: 'SQLite for content, messages, and counters', new_de: 'SQLite für Inhalte, Nachrichten und Zähler' },
    { part_en: 'Build', part_de: 'Build', old_en: 'None — files deployed by tar over SSH', old_de: 'Keiner — Dateien per tar über SSH', new_en: 'npm run build on the phone itself (about 7 seconds)', new_de: 'npm run build auf dem Handy selbst (ca. 7 Sekunden)' },
    { part_en: 'Hosting', part_de: 'Hosting', old: 'Blackview XPLORE 2, Termux, Tailscale Funnel', old_de: 'Blackview XPLORE 2, Termux, Tailscale Funnel', new_en: 'Unchanged: same phone, same Funnel', new_de: 'Unverändert: gleiches Handy, gleicher Funnel' }
  ];
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'So funktioniert diese Seite' : 'How this site works'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Diese Website läuft auf meinem Android-Handy. Jede Seite wird bei jedem Aufruf aus einer SQLite-Datenbank gerendert — kein Hosting-Anbieter, kein statischer Export.'
    : 'This website runs on my Android phone. Every page is rendered on each request from a SQLite database — no hosting provider, no static export.'}
</p>

<svg viewBox="0 0 920 190" role="img" aria-label={de ? 'Architekturdiagramm' : 'Architecture diagram'}
  class="mt-7 block h-auto w-full rounded-xl border border-[var(--line)] bg-[var(--card)]" font-family="system-ui, sans-serif">
  {#each BLOCKS as block, i (block.en)}
    <rect x={block.x} y="60" width="190" height="80" rx="12" fill="var(--bg)" stroke="var(--line)" />
    <text x={block.x + 95} y="95" fill="var(--text)" font-size="16" font-weight="700" text-anchor="middle">{de ? block.de : block.en}</text>
    <text x={block.x + 95} y="118" fill="var(--muted)" font-size="11.5" text-anchor="middle">{de ? block.sub_de : block.sub_en}</text>
    {#if i < BLOCKS.length - 1}
      <line x1={block.x + 190} y1="100" x2={BLOCKS[i + 1].x - 8} y2="100" stroke="#f0883e" stroke-width="2" />
      <polygon points="{BLOCKS[i + 1].x - 8},100 {BLOCKS[i + 1].x - 18},94 {BLOCKS[i + 1].x - 18},106" fill="#f0883e" />
      <circle cx={(block.x + 190 + BLOCKS[i + 1].x) / 2} cy="82" r="11" fill="#f0883e" />
      <text x={(block.x + 190 + BLOCKS[i + 1].x) / 2} y="86" fill="var(--bg)" font-size="12" font-weight="800" text-anchor="middle">{i + 1}</text>
      <text x={(block.x + 190 + BLOCKS[i + 1].x) / 2} y="162" fill="#c9d6e3" font-size="11.5" text-anchor="middle">{de ? STEPS[i].de : STEPS[i].en}</text>
    {/if}
  {/each}
</svg>

<h2 id="stack" class="mt-12 scroll-mt-28 text-2xl font-semibold">{de ? 'Entwicklungs- und Werkzeug-Stack' : 'Development and tool stack'}</h2>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Die neue Version ersetzt die handgeschriebenen statischen Seiten durch eine dynamische App, die auf demselben Handy gebaut und betrieben wird.'
    : 'The new version replaces the hand-written static pages with a dynamic app that is built and run on the same phone.'}
</p>
<div class="mt-5 overflow-x-auto rounded-xl border border-[var(--line)]">
  <table class="w-full min-w-[640px] text-left text-sm">
    <thead class="bg-[var(--card)] text-[var(--muted)]">
      <tr>
        <th class="px-4 py-3 font-semibold">{de ? 'Teil' : 'Part'}</th>
        <th class="px-4 py-3 font-semibold">{de ? 'Alte Website' : 'Old website'}</th>
        <th class="px-4 py-3 font-semibold">{de ? 'Neue Website' : 'New website'}</th>
      </tr>
    </thead>
    <tbody>
      {#each STACK as row (row.part_en)}
        <tr class="border-t border-[var(--line)]">
          <td class="px-4 py-3 font-semibold">{de ? row.part_de : row.part_en}</td>
          <td class="px-4 py-3 text-[var(--muted)]">{de ? (row.old_de ?? row.old) : (row.old_en ?? row.old)}</td>
          <td class="px-4 py-3 text-[var(--text2)]">{de ? row.new_de : row.new_en}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<h2 class="mt-12 text-2xl font-semibold">{de ? 'Das Handy und sein Uplink' : 'The phone and its uplink'}</h2>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Server ist ein Blackview XPLORE 2 (16 GB RAM, 1 TB Speicher) in Termux. Der einzige Internet-Uplink ist freenet FUNK im Monatstarif (19,99 €, bis 50/32 Mbit/s, unbegrenzte Daten in Deutschland); das eSIM-Profil liegt auf einer herausnehmbaren eSIM.me-Karte mit MULTI-5-Lizenz, sodass der Tarif unabhängig vom Handy ist und in einen Router umziehen kann. Weil es keine öffentliche Eingangsadresse gibt, macht Tailscale Funnel die Seite öffentlich erreichbar.'
    : 'The server is a Blackview XPLORE 2 (16 GB RAM, 1 TB storage) running Termux. Its only internet uplink is freenet FUNK on the monthly tariff (€19.99, up to 50/32 Mbit/s, unlimited data in Germany); the eSIM profile lives on a removable eSIM.me card with a MULTI 5 licence, so the tariff is independent of the phone and can move into a router. Because there is no public inbound address, Tailscale Funnel makes the site publicly reachable.'}
</p>

<h2 class="mt-12 text-2xl font-semibold">{de ? 'Ausführliche Diagramme' : 'Detailed diagrams'}</h2>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Die interaktiven Architekturdiagramme der alten Website, in diese Seite migriert:'
    : 'The interactive architecture diagrams from the old website, migrated into this site:'}
</p>
<ul class="mt-4 space-y-2">
  <li><a class="text-[#58a6ff] hover:underline" href="/how-it-works/diagrams{suffix}">{de ? 'Wie diese Website Sie erreicht (interaktiv)' : 'How this website reaches you (interactive)'}</a></li>
  <li><a class="text-[#58a6ff] hover:underline" href="/how-it-works/diagrams{suffix}#phone-and-funk">{de ? 'Das Handy und sein Uplink im Detail' : 'The phone and its uplink in detail'}</a></li>
  <li><a class="text-[#58a6ff] hover:underline" href="/how-it-works/diagrams{suffix}#port-10001">{de ? 'Port 10001: NixOS-Terminal im Browser' : 'Port 10001: NixOS terminal in the browser'}</a></li>
  <li><a class="text-[#58a6ff] hover:underline" href="https://github.com/MBanucu/profile-site">{de ? 'Quellcode der alten Website auf GitHub' : 'Source code of the old website on GitHub'}</a></li>
</ul>
