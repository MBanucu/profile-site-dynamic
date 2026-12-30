<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Wohnen' : 'Housing'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Ein Überblick über meine Wohnsituation, meine Wohnungssuche in Karlsruhe und die Werkzeuge, die ich dafür nutze.'
    : 'An overview of my housing situation, my apartment search in Karlsruhe, and the tools I use for it.'}
</p>

<section class="mt-8">
  <h2 class="text-xl font-semibold">{de ? 'Wohnsituation' : 'Housing situation'}</h2>
  <p class="mt-2 max-w-2xl text-[var(--muted)]">
    {de
      ? 'Ich habe in Deutschland in Not- und Regelschutzeinrichtungen gelebt, darunter der Erfrierungsschutz in der Kriegsstraße 88 in Karlsruhe und die Notunterkunft in der Lichtstraße 1 in Essen. Aktuell lebe ich in einer Regelschutzeinrichtung in Karlsruhe.'
      : 'I have lived in emergency and regulatory accommodation in Germany, including the Erfrierungsschutz at Kriegsstraße 88 in Karlsruhe and the Notunterkunft at Lichtstraße 1 in Essen. I currently live in a regulatory accommodation facility in Karlsruhe.'}
  </p>
</section>

<section class="mt-8">
  <h2 class="text-xl font-semibold">{de ? 'Wohnungssuche' : 'Housing search'}</h2>
  <p class="mt-2 max-w-2xl text-[var(--muted)]">
    {de
      ? 'Meine Suchkriterien für Karlsruhe: maximal 45 m², höchstens 558,90 € bruttokalt, unbefristeter Mietvertrag, keine Mindestlaufzeit. Angebote, die diese Kriterien verletzen, werden ausgeschlossen.'
      : 'My search criteria for Karlsruhe: at most 45 m², at most 558.90 € bruttokalt, unlimited tenancy, no minimum term. Offers that violate these criteria are excluded.'}
  </p>
  <a
    href="/housing/mietangebot{suffix}"
    class="group mt-4 block rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition hover:-translate-y-0.5 hover:border-[#58a6ff]"
  >
    <div class="flex items-baseline justify-between gap-4">
      <h3 class="text-lg font-semibold">{de ? 'Mietangebot-Generator' : 'Rental offer generator'}</h3>
      <span class="text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[#58a6ff]">→</span>
    </div>
    <p class="mt-1 text-[var(--muted)]">
      {de
        ? 'Erstellt ein Mietangebot als PDF aus den Eckdaten einer Wohnung.'
        : 'Creates a rental offer as a PDF from apartment details.'}
    </p>
  </a>
</section>

<section class="mt-8">
  <h2 class="text-xl font-semibold">{de ? 'Einsatz für bessere Standards' : 'Advocacy for better standards'}</h2>
  <p class="mt-2 max-w-2xl text-[var(--muted)]">
    {de
      ? 'Am 16. Dezember 2026 habe ich eine Strafanzeige und vier Petitionen zu Sicherheit und Mindeststandards in Unterkunftseinrichtungen eingereicht.'
      : 'On 16 December 2026 I filed a police report and four petitions concerning safety and minimum standards in accommodation facilities.'}
  </p>
</section>
