<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Wohnen' : 'Housing'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Werkzeuge rund um Wohnungssuche und Mietangebote.'
    : 'Tools for apartment search and rental offers.'}
</p>

<div class="mt-8 space-y-3">
  <a
    href="/housing/mietangebot{suffix}"
    class="group block rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition hover:-translate-y-0.5 hover:border-[#58a6ff]"
  >
    <div class="flex items-baseline justify-between gap-4">
      <h2 class="text-lg font-semibold">{de ? 'Mietangebot-Generator' : 'Rental offer generator'}</h2>
      <span class="text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[#58a6ff]">→</span>
    </div>
    <p class="mt-1 text-[var(--muted)]">
      {de
        ? 'Erstellt ein Mietangebot als PDF aus den Eckdaten einer Wohnung.'
        : 'Creates a rental offer as a PDF from apartment details.'}
    </p>
  </a>
</div>
