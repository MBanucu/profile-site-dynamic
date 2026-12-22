<script lang="ts">
  import { PROJECTS, CATEGORIES, CATEGORY_DE } from '../../lib/projects';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  let query = $state(data.q);
  let category = $state<string>('All');
  const SKILLS = ['C','C++','C#','Java','Kotlin','Python','Go','Rust','TypeScript','Android','Termux','Linux','NixOS','Docker','Git','Jenkins CI','TDD','CAN / CANoe','Arduino','FEM / COMSOL','LaTeX','Tailscale','AI agents','MCP'];

  const visible = $derived(
    PROJECTS.filter((p) => {
      const inCategory = category === 'All' || p.category === category;
      const text = `${p.name_en} ${p.name_de} ${p.summary_en} ${p.summary_de} ${p.category} ${CATEGORY_DE[p.category]}`.toLowerCase();
      return inCategory && text.includes(query.trim().toLowerCase());
    })
  );
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Projekte' : 'Projects'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Open-Source-Werkzeuge für KI-Coding-Agenten, Android und Simulation — durchsuchbar und nach Kategorie filterbar.'
    : 'Open-source tooling for AI coding agents, Android, and simulation — searchable and filterable by category.'}
</p>

<div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
  <label class="sr-only" for="project-search">{de ? 'Projekte suchen' : 'Search projects'}</label>
  <input
    id="project-search" type="search" bind:value={query}
    placeholder={de ? '🔍 Projekte suchen…' : '🔍 Search projects…'}
    class="w-full rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2.5 outline-none placeholder:text-[var(--muted)] focus:border-[#58a6ff] sm:max-w-xs"
  />
  <div class="flex flex-wrap gap-1.5" role="group" aria-label={de ? 'Kategorie' : 'Category'}>
    {#each CATEGORIES as cat (cat)}
      <button
        type="button" onclick={() => (category = cat)} aria-pressed={category === cat}
        class="rounded-full px-3.5 py-1.5 text-sm transition {category === cat
          ? 'bg-[#1f6feb] font-semibold text-white'
          : 'border border-[var(--line)] text-[var(--text2)] hover:border-[#58a6ff]'}"
      >{de ? CATEGORY_DE[cat] : cat}</button>
    {/each}
  </div>
  <span class="text-sm text-[var(--muted)] tabular-nums">{visible.length} / {PROJECTS.length}</span>
</div>

<div class="mt-4 flex flex-wrap gap-2">
  {#each SKILLS as skill (skill)}
    <button
      type="button" onclick={() => { query = skill; category = 'All'; }}
      class="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-sm text-[var(--text2)] transition hover:border-[#58a6ff] hover:text-[#58a6ff]"
    >{de && skill === 'AI agents' ? 'KI-Agenten' : skill}</button>
  {/each}
</div>

<div class="mt-8 space-y-3">
  {#each visible as project (project.slug)}
    <a
      href="/projects/{project.slug}{suffix}"
      class="group block rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition hover:-translate-y-0.5 hover:border-[#58a6ff]"
    >
      <div class="flex items-baseline justify-between gap-4">
        <h2 class="text-lg font-semibold">{de ? project.name_de : project.name_en}</h2>
        <span class="text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[#58a6ff]">→</span>
      </div>
      <p class="mt-1 text-[var(--muted)]">{de ? project.summary_de : project.summary_en}</p>
      <p class="mt-2.5">
        <span class="rounded-full border border-[#238636] px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
          {de ? CATEGORY_DE[project.category] : project.category}
        </span>
      </p>
    </a>
  {:else}
    <p class="rounded-xl border border-dashed border-[var(--line)] p-8 text-center text-[var(--muted)]">
      {de ? 'Keine Projekte gefunden.' : 'No projects match.'}
    </p>
  {/each}
</div>
