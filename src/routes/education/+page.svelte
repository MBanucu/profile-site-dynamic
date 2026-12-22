<script lang="ts">
  import { EDUCATION } from '../../lib/education';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Ausbildung' : 'Education'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Elektrotechnik, Physik und Mathematik in Stuttgart und Karlsruhe — mit Zeugnissen und Leistungsübersichten auf den Detailseiten.'
    : 'Electrical engineering, physics, and mathematics in Stuttgart and Karlsruhe — with certificates and transcripts on the detail pages.'}
</p>

<div class="mt-8 space-y-3">
  {#each EDUCATION as entry (entry.slug)}
    <a
      href="/education/{entry.slug}{suffix}"
      class="group block rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition hover:-translate-y-0.5 hover:border-[#58a6ff]"
    >
      <div class="flex items-baseline justify-between gap-4">
        <span class="text-sm font-medium whitespace-nowrap text-[#58a6ff] tabular-nums">{entry.period}</span>
        <span class="text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[#58a6ff]">→</span>
      </div>
      <h2 class="mt-1.5 text-lg font-semibold">{de ? entry.title_de : entry.title_en}</h2>
      {#if entry.docs.length}
        <p class="mt-2 text-sm text-[#3fb950]">
          📄 {entry.docs.length} {de ? (entry.docs.length === 1 ? 'Dokument' : 'Dokumente') : entry.docs.length === 1 ? 'document' : 'documents'}
        </p>
      {/if}
    </a>
  {/each}
</div>
