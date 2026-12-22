<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Impressum' : 'Imprint'}</h1>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Angaben gemäß § 5 DDG' : 'Information according to § 5 DDG'}</h2>
<p class="mt-3 leading-relaxed text-[var(--text2)]">
  Michael Banucu<br />Hardeckstr. 11, Zimmer 11<br />76185 Karlsruhe<br />{de ? 'Deutschland' : 'Germany'}
</p>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Kontakt' : 'Contact'}</h2>
<p class="mt-3 leading-relaxed text-[var(--text2)]">
  {de ? 'E-Mail:' : 'Email:'}
  <a href="mailto:michael.banucu@googlemail.com" class="text-[#58a6ff] hover:underline">michael.banucu@googlemail.com</a><br />
  GitHub: <a href="https://github.com/MBanucu" class="text-[#58a6ff] hover:underline">github.com/MBanucu</a>
</p>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Verantwortlich für den Inhalt' : 'Responsible for the content'}</h2>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Michael Banucu ist für den Inhalt dieser Website verantwortlich. Dies ist eine private, nicht kommerzielle Website zur Darstellung seines beruflichen Profils und seiner Projekte. Sie wird von seinem eigenen Android-Handy ausgeliefert.'
    : 'Michael Banucu is responsible for the content of this website. This is a private, non-commercial website presenting his professional profile and projects. It is served from his own Android phone.'}
</p>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Haftung für Links' : 'Liability for links'}</h2>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Diese Website enthält Links zu externen Websites. Für deren Inhalte sind die jeweiligen Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar.'
    : 'This website contains links to external websites. The respective providers are responsible for their content. At the time of linking, no legal violations were apparent.'}
</p>
