<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
  const job = $derived(data.job);
  let wide = $state(false);
  $effect(() => {
    const check = () => (wide = innerWidth >= 1100);
    check();
    addEventListener('resize', check);
    return () => removeEventListener('resize', check);
  });
</script>

<p><a href="/work{suffix}" class="text-sm text-[#58a6ff] hover:underline">← {de ? 'Zurück zu Beruf' : 'Back to Work'}</a></p>
<p class="mt-6 text-sm font-medium text-[#58a6ff] tabular-nums">{job.period}</p>
<h1 class="mt-1 text-3xl font-bold tracking-tight">{de ? job.title_de : job.title_en}</h1>
<p class="mt-4 max-w-3xl leading-relaxed text-[var(--text2)]">{de ? job.detail_de : job.detail_en}</p>

{#each job.docs as doc (doc.file)}
  <section class="mt-8 rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
    <h2 class="font-semibold">📄 {doc.label}</h2>
    <p class="mt-2">
      <a
        href="/docs/{doc.file}#navpanes={wide ? 1 : 0}&view=FitH"
        target="_blank" rel="noopener"
        class="text-[#58a6ff] hover:underline"
      >{de ? 'PDF öffnen' : 'Open PDF'} ↗</a>
    </p>
    <iframe
      title={doc.label}
      src="/docs/{doc.file}#navpanes={wide ? 1 : 0}&toolbar=0&view=FitH"
      class="mt-4 h-[70vh] w-full rounded-lg border border-[var(--line)] bg-white"
    ></iframe>
  </section>
{/each}
