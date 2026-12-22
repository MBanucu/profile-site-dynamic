<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  type Kind = 'work' | 'education' | 'projects';
  const ITEMS: { kind: Kind; label: string; from: number; to: number; href: string }[] = [
    { kind: 'education', label: 'Abitur', from: 2009.7, to: 2012.5, href: '/education/abitur-pforzheim' },
    { kind: 'education', label: 'EIT B.Sc. Stuttgart', from: 2012.8, to: 2016.6, href: '/education/stuttgart-eit' },
    { kind: 'education', label: 'Physics Stuttgart', from: 2013.8, to: 2016.7, href: '/education/stuttgart-physics' },
    { kind: 'education', label: 'Mathematics Stuttgart', from: 2014.8, to: 2018.2, href: '/education/stuttgart-mathematics' },
    { kind: 'projects', label: 'Schwarz thesis', from: 2015.5, to: 2016.6, href: '/projects/schwarz-method' },
    { kind: 'work', label: 'Vector Informatik', from: 2017.9, to: 2019.3, href: '/work/vector-informatik' },
    { kind: 'education', label: 'FernUni Hagen', from: 2018.3, to: 2019.9, href: '/education/fernuni-mathematics-part-time' },
    { kind: 'work', label: 'Kieburg', from: 2019.5, to: 2020.8, href: '/work/kieburg' },
    { kind: 'work', label: 'Tesla rental Berlin', from: 2019.8, to: 2023.2, href: '/work/tesla-rental' },
    { kind: 'work', label: 'Sensor GUI', from: 2020.2, to: 2020.4, href: '/work/sensor-gui' },
    { kind: 'work', label: 'Amazon Flex Grabber', from: 2021.0, to: 2022.9, href: '/work/amazon-flex' },
    { kind: 'work', label: 'BMW via MEGIST', from: 2023.4, to: 2024.2, href: '/work/bmw-megist' },
    { kind: 'education', label: 'KIT EIT M.Sc.', from: 2024.8, to: 2025.6, href: '/education/kit-msc' },
    { kind: 'projects', label: 'agentphone', from: 2025.5, to: 2026.95, href: '/projects/agentphone' },
    { kind: 'projects', label: 'freebuff (fork)', from: 2025.8, to: 2026.95, href: '/projects/freebuff' },
    { kind: 'projects', label: 'herdr (fork)', from: 2025.9, to: 2026.95, href: '/projects/herdr' },
    { kind: 'projects', label: 'phone-router', from: 2025.95, to: 2026.95, href: '/projects/phone-router' },
    { kind: 'education', label: 'FernUni Hagen 2027', from: 2027.0, to: 2027.9, href: '/education/fernuni-mathematics-2027' }
  ];
  const COLORS: Record<Kind, string> = { work: '#58a6ff', education: '#3fb950', projects: '#d29922' };
  const FILTERS: { value: Kind | 'all'; en: string; de: string; href?: string }[] = [
    { value: 'all', en: 'All', de: 'Alle' },
    { value: 'work', en: 'Work', de: 'Beruf', href: '/work' },
    { value: 'projects', en: 'Projects', de: 'Projekte', href: '/projects' },
    { value: 'education', en: 'Education', de: 'Ausbildung', href: '/education' }
  ];

  let filter = $state<Kind | 'all'>('all');
  const visible = $derived(ITEMS.filter((it) => filter === 'all' || it.kind === filter));

  const Y0 = 2009, Y1 = 2028, W = 920, ROW = 34, LEFT = 16;
  const X = (y: number) => LEFT + ((y - Y0) / (Y1 - Y0)) * (W - LEFT - 34);
  const height = $derived(visible.length * ROW + 84);
  const today = 2026 + 356 / 365;
  const years = [2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024, 2026, 2028];
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Berufs- und Ausbildungslaufbahn' : 'Career and education timeline'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Interaktive Zeitleiste: Fahren Sie über einen Balken oder tippen Sie ihn an, um den Zeitraum zu sehen, und klicken Sie, um die Detailseite zu öffnen. Blau ist Beruf, Grün ist Ausbildung, Gelb sind Projekte.'
    : 'Interactive timeline: hover or tap a bar to see the period, click it to open the detail page. Blue is work, green is education, yellow is projects.'}
</p>

<div class="mt-6 flex flex-wrap items-center gap-2">
  {#each FILTERS as f (f.value)}
    <button
      type="button" onclick={() => (filter = f.value)} aria-pressed={filter === f.value}
      class="rounded-full px-4 py-1.5 text-sm transition {filter === f.value
        ? 'bg-[#1f6feb] font-semibold text-white'
        : 'border border-[var(--line)] text-[var(--text2)] hover:border-[#58a6ff]'}"
    >{de ? f.de : f.en}</button>
    {#if f.href}
      <a href="{f.href}{suffix}" title={de ? f.de : f.en} class="text-[var(--muted)] hover:text-[#58a6ff]">↗</a>
    {/if}
  {/each}
</div>

<div class="overflow-x-auto"><svg
  viewBox="0 0 {W} {height}" role="img"
  aria-label={de ? 'Zeitleiste von Beruf, Ausbildung und Projekten' : 'Timeline of work, education, and projects'}
  class="mt-5 block h-auto w-full min-w-[720px] sm:min-w-0 rounded-xl border border-[var(--line)] bg-[var(--card)] transition-all duration-300"
  font-family="system-ui, sans-serif"
>
  <text x={LEFT} y="24" fill={COLORS.work} font-size="13" font-weight="700">■ {de ? 'Beruf' : 'Work'}</text>
  <text x={LEFT + 90} y="24" fill={COLORS.education} font-size="13" font-weight="700">■ {de ? 'Ausbildung' : 'Education'}</text>
  <text x={LEFT + 215} y="24" fill={COLORS.projects} font-size="13" font-weight="700">■ {de ? 'Projekte' : 'Projects'}</text>
  <line x1={X(today)} y1="34" x2={X(today)} y2={height - 40} stroke="#f85149" stroke-dasharray="4 4" />
  <text x={X(today) - 5} y="24" fill="#f85149" font-size="12" text-anchor="end">{de ? 'heute' : 'today'}</text>
  {#each years as y (y)}
    <line x1={X(y)} y1="34" x2={X(y)} y2={height - 40} stroke="var(--line)" />
    <text x={X(y)} y={height - 16} fill="#9fb3c8" font-size="12" text-anchor="middle">{y}</text>
  {/each}
  {#each visible as item, i (item.label + item.from)}
    {@const y = 40 + i * ROW}
    {@const bw = Math.max(8, X(item.to) - X(item.from))}
    {@const inside = bw > item.label.length * 7 + 16}
    {@const tx = inside ? X(item.from) + 8 : Math.min(X(item.to) + 8, W - item.label.length * 7 - 12)}
    <a href="{item.href}{suffix}">
      <rect x={X(item.from)} y={y} width={bw} height="22" rx="6" fill={COLORS[item.kind]} opacity="0.85">
        <title>{item.label} {Math.floor(item.from)}–{Math.floor(item.to)}</title>
      </rect>
      <text x={tx} y={y + 15} fill={inside ? '#fff' : '#c9d6e3'} font-size="12" font-weight="600" stroke="var(--card)" stroke-width="3" paint-order="stroke">{item.label}</text>
    </a>
  {/each}
</svg></div>
