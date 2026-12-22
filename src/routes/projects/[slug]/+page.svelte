<script lang="ts">
  import { CATEGORY_DE } from '../../../lib/projects';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
  const project = $derived(data.project);
</script>

<p><a href="/projects{suffix}" class="text-sm text-[#58a6ff] hover:underline">← {de ? 'Zurück zu Projekte' : 'Back to Projects'}</a></p>
<p class="mt-6">
  <span class="rounded-full border border-[#238636] px-2.5 py-0.5 text-xs font-medium text-[#3fb950]">
    {de ? CATEGORY_DE[project.category] : project.category}
  </span>
</p>
<h1 class="mt-3 text-3xl font-bold tracking-tight">{de ? project.name_de : project.name_en}</h1>
<p class="mt-4 max-w-3xl leading-relaxed text-[var(--text2)]">{de ? project.detail_de : project.detail_en}</p>
<p class="mt-7">
  <a href={project.url} class="rounded-full bg-[#1f6feb] px-6 py-2.5 font-semibold text-white transition hover:bg-[#388bfd]">
    {de ? 'Auf GitHub ansehen' : 'View on GitHub'} ↗
  </a>
</p>
