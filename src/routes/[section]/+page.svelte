<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
</script>

<h1 class="text-3xl font-bold">{de ? data.section.de : data.section.en}</h1>
<p class="mt-4 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Dieser Bereich wird gerade Schritt für Schritt von der alten Website hierher migriert und ist noch nicht fertig.'
    : 'This section is being migrated here from the old website one step at a time and is not finished yet.'}
</p>
<p class="mt-4">
  <a class="text-[#58a6ff] hover:underline" href="https://phone-router-phone.taila03a31.ts.net/{data.section.old}">
    {de ? 'Bis dahin: die aktuelle Version auf der alten Website ansehen' : 'Until then: view the current version on the old website'} ↗
  </a>
</p>
