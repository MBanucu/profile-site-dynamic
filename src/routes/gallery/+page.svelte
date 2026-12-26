<script lang="ts">
  import { CHILDHOOD, PORTRAITS } from '../../lib/photos';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Galerie' : 'Gallery'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Porträts von 2012 bis 2025 und zwei Kindheitsfotos.'
    : 'Portraits from 2012 to 2025 and two childhood photos.'}
</p>

<section class="mt-10">
  <h2 class="text-2xl font-semibold">{de ? 'Porträts' : 'Portraits'}</h2>
  <p class="mt-2 text-[var(--muted)]">
    {de
      ? 'Neueste zuerst: zwei Porträts von 2025 (GitHub-Profil und Porträt), der Studiotermin 2019 in Farbe und Schwarz-Weiß, Bewerbungsporträts von 2018 und 2016 und ein Porträt von 2012.'
      : 'Newest first: two 2025 portraits (GitHub profile and portrait), the 2019 studio session in colour and black-and-white, application portraits from 2018 and 2016, and a portrait from 2012.'}
  </p>
  <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {#each PORTRAITS as photo, i (photo.src)}
      <figure class="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] {i === PORTRAITS.length - 1 && PORTRAITS.length % 3 === 1 ? 'lg:col-start-2' : ''}">
        <a href={photo.src} target="_blank" rel="noopener" class="block aspect-square overflow-hidden" aria-label={de ? photo.altDe : photo.altEn}>
          <img
            src={photo.src}
            alt={de ? photo.altDe : photo.altEn}
            width={photo.width}
            height={photo.height}
            decoding="async"
            class="block h-full w-full object-cover transition duration-500 hover:scale-[1.015]"
            style={`object-position: ${photo.position ?? '50% 0%'}`}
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
  <h2 class="text-2xl font-semibold">{de ? 'Kindheit' : 'Childhood'}</h2>
  <p class="mt-2 text-[var(--muted)]">
    {de
      ? 'Zwei Fotos aus der Kindheit – meine Einschulung um 2000 und der Kindergarten um 1998.'
      : 'Two childhood photos — my first day of school around 2000 and kindergarten around 1998.'}
  </p>
  <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
    {#each CHILDHOOD as photo (photo.src)}
      <figure class="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)]">
        <a href={photo.src} target="_blank" rel="noopener" class="block aspect-[5/7] overflow-hidden" aria-label={de ? photo.altDe : photo.altEn}>
          <img
            src={photo.src}
            alt={de ? photo.altDe : photo.altEn}
            width={photo.width}
            height={photo.height}
            decoding="async"
            class="block h-full w-full object-cover transition duration-500 hover:scale-[1.015]"
            style={`object-position: ${photo.position ?? '50% 0%'}`}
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
