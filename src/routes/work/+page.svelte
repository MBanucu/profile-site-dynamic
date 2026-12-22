<script lang="ts">
  import { JOBS } from '../../lib/work';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Beruf' : 'Work'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Automotive-Software, Lasermikrobearbeitung, Echtzeit-Visualisierung und ein eigenes Unternehmen — jede Station mit Details und, wo vorhanden, dem Arbeitszeugnis.'
    : 'Automotive software, laser micromachining, real-time visualisation, and my own company — each station with details and, where available, the employment reference.'}
</p>

<div class="mt-8 space-y-3">
  {#each JOBS as job (job.slug)}
    <a
      href="/work/{job.slug}{suffix}"
      class="group block rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition hover:-translate-y-0.5 hover:border-[#58a6ff]"
    >
      <div class="flex items-baseline justify-between gap-4">
        <span class="text-sm font-medium whitespace-nowrap text-[#58a6ff] tabular-nums">{job.period}</span>
        <span class="text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[#58a6ff]">→</span>
      </div>
      <h2 class="mt-1.5 text-lg font-semibold">{de ? job.title_de : job.title_en}</h2>
      <p class="mt-1 text-[var(--muted)]">{de ? job.summary_de : job.summary_en}</p>
      {#if job.docs.length}
        <p class="mt-2 text-sm text-[#3fb950]">📄 {de ? 'Arbeitszeugnis verfügbar' : 'Employment reference available'}</p>
      {/if}
    </a>
  {/each}
</div>
