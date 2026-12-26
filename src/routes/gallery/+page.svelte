<script lang="ts">
  import { EARLIER, PORTRAITS } from '../../lib/photos';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Galerie' : 'Gallery'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Porträts aus den Jahren 2012 bis 2025 und frühere Fotos.'
    : 'Portraits from 2012 to 2025, plus earlier photos.'}
</p>

<section class="mt-10">
  <h2 class="text-2xl font-semibold">{de ? 'Porträts' : 'Portraits'}</h2>
  <p class="mt-2 text-[var(--muted)]">
    {de
      ? 'Ein Porträt von 2012, ein Studiotermin 2019 – in Farbe und Schwarz-Weiß – und ein Porträt von 2025.'
      : 'A 2012 portrait, a 2019 studio session — in colour and black-and-white — and a 2025 portrait.'}
  </p>
  <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
    {#each PORTRAITS.slice(0, 4) as photo (photo.src)}
      <figure class="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)]">
        <a href={photo.src} target="_blank" rel="noopener" class="block overflow-hidden" aria-label={de ? photo.altDe : photo.altEn}>
          <img
            src={photo.src}
            alt={de ? photo.altDe : photo.altEn}
            width={photo.width}
            height={photo.height}
            decoding="async"
            class="block h-auto w-full transition duration-500 hover:scale-[1.015]"
          />
        </a>
        <figcaption class="flex items-baseline justify-between gap-3 px-3.5 py-2.5 text-sm text-[var(--fg)] opacity-75">
          <span>{de ? photo.de : photo.en}</span>
          <span class="font-medium tabular-nums">{photo.year}</span>
        </figcaption>
      </figure>
    {/each}
  </div>
  <div class="mx-auto mt-4 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
    {#each PORTRAITS.slice(4) as photo (photo.src)}
      <figure class="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)]">
        <a href={photo.src} target="_blank" rel="noopener" class="block aspect-[4/5] overflow-hidden" aria-label={de ? photo.altDe : photo.altEn}>
          <img
            src={photo.src}
            alt={de ? photo.altDe : photo.altEn}
            width={photo.width}
            height={photo.height}
            decoding="async"
            class="block h-full w-full object-cover object-top transition duration-500 hover:scale-[1.015]"
          />
        </a>
        <figcaption class="flex items-baseline justify-between gap-3 px-3.5 py-2.5 text-sm text-[var(--fg)] opacity-75">
          <span>{de ? photo.de : photo.en}</span>
          <span class="font-medium tabular-nums">{photo.year}</span>
        </figcaption>
      </figure>
    {/each}
  </div>
</section>

<section class="mt-12">
  <h2 class="text-2xl font-semibold">{de ? 'Früher' : 'Earlier'}</h2>
  <p class="mt-2 text-[var(--muted)]">
    {de
      ? 'Zwei Bewerbungsporträts von 2016 und 2018 und zwei Kindheitsfotos – Kindergarten und Einschulung.'
      : 'Two application portraits from 2016 and 2018 and two childhood photos — kindergarten and my first day of school.'}
  </p>
  <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {#each EARLIER as photo (photo.src)}
      <figure class="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)]">
        <a href={photo.src} target="_blank" rel="noopener" class="block aspect-[5/7] overflow-hidden" aria-label={de ? photo.altDe : photo.altEn}>
          <img
            src={photo.src}
            alt={de ? photo.altDe : photo.altEn}
            width={photo.width}
            height={photo.height}
            decoding="async"
            class="block h-full w-full object-cover object-top transition duration-500 hover:scale-[1.015]"
          />
        </a>
        <figcaption class="flex items-baseline justify-between gap-3 px-3.5 py-2.5 text-sm text-[var(--fg)] opacity-75">
          <span>{de ? photo.de : photo.en}</span>
          <span class="font-medium tabular-nums">{photo.year}</span>
        </figcaption>
      </figure>
    {/each}
  </div>
</section>
