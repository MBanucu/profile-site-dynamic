<script lang="ts">
  import '../app.css';
  let { children, data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  const NAV = [
    { href: '/', en: 'Home', de: 'Start' },
    { href: '/work', en: 'Work', de: 'Beruf' },
    { href: '/projects', en: 'Projects', de: 'Projekte' },
    { href: '/education', en: 'Education', de: 'Ausbildung' },
    { href: '/timeline', en: 'Timeline', de: 'Zeitstrahl' },
    { href: '/how-it-works', en: 'How this site works', de: 'So funktioniert diese Seite' },
    { href: '/contact', en: 'Contact', de: 'Kontakt' }
  ];
  const FOOTER = [
    { href: '/imprint', en: 'Imprint', de: 'Impressum' },
    { href: '/privacy', en: 'Privacy', de: 'Datenschutz' }
  ];
  $effect(() => {
    // A visit is a person-session: tabs share localStorage, and a new visit
    // only starts after 30 minutes without a page view.
    const lastVisit = Number(localStorage.getItem('last-visit') ?? 0);
    const newVisit = Date.now() - lastVisit > 30 * 60 * 1000;
    localStorage.setItem('last-visit', String(Date.now()));
    const params = new URLSearchParams(location.search);
    let referrerHost = '';
    try { referrerHost = document.referrer ? new URL(document.referrer).hostname : ''; } catch { /* ignore */ }
    const payload = JSON.stringify({
      path: location.pathname,
      lang: data.lang,
      new_visit: newVisit,
      referrer_host: referrerHost,
      ref: params.get('ref') ?? ''
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/hit', new Blob([payload], { type: 'application/json' }));
    } else {
      fetch('/api/hit', { method: 'POST', body: payload, headers: { 'content-type': 'application/json' }, keepalive: true });
    }
  });
  let light = $state(false);
  $effect(() => { light = document.documentElement.classList.contains('light'); });
  function toggleTheme() {
    light = !light;
    document.documentElement.classList.toggle('light', light);
    localStorage.theme = light ? 'light' : 'dark';
  }
  const isActive = (href: string) =>
    href === '/' ? data.pathname === '/' : data.pathname.startsWith(href);
</script>

<div class="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
  <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-[var(--card)] focus:px-4 focus:py-2">
    {de ? 'Zum Inhalt springen' : 'Skip to content'}
  </a>

  <header class="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-md">
    <div class="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
      <a href="/{suffix}" class="flex items-center gap-2.5 font-bold whitespace-nowrap">
        <span class="grid h-8 w-8 place-items-center rounded-lg bg-[#1f6feb] text-sm text-white">MB</span>
        <span class="hidden sm:inline">Michael Banucu</span>
      </a>
      <span class="hidden rounded-full border border-[#f0883e] px-2 py-0.5 text-xs whitespace-nowrap text-[#f0883e] md:inline">
        {de ? 'dynamischer Prototyp' : 'dynamic prototype'}
      </span>

      <nav aria-label={de ? 'Hauptnavigation' : 'Main navigation'} class="ml-auto hidden items-center gap-1 lg:flex">
        {#each NAV as item (item.href)}
          <a
            href="{item.href}{suffix}"
            aria-current={isActive(item.href) ? 'page' : undefined}
            class="rounded-full px-3 py-1.5 text-sm whitespace-nowrap transition {isActive(item.href)
              ? 'bg-[#1f6feb] font-semibold text-white'
              : 'text-[var(--text2)] hover:bg-[var(--hover)] hover:text-[var(--text)]'}"
          >
            {de ? item.de : item.en}
          </a>
        {/each}
      </nav>

      <button
        type="button" onclick={toggleTheme}
        aria-label={de ? 'Farbschema wechseln' : 'Toggle colour theme'}
        class="ml-auto rounded-md px-2 py-1 text-base lg:ml-2"
      >{light ? '☀️' : '🌙'}</button>
      <div class="flex items-center gap-1" role="group" aria-label={de ? 'Sprache' : 'Language'}>
        <a
          href="{data.pathname}?lang=en"
          aria-current={!de ? 'true' : undefined}
          class="rounded-md px-2 py-1 text-sm {!de ? 'bg-[var(--hover)] font-semibold text-[var(--text)]' : 'text-[var(--muted)] hover:text-[var(--text)]'}"
        >EN</a>
        <a
          href="{data.pathname}?lang=de"
          aria-current={de ? 'true' : undefined}
          class="rounded-md px-2 py-1 text-sm {de ? 'bg-[var(--hover)] font-semibold text-[var(--text)]' : 'text-[var(--muted)] hover:text-[var(--text)]'}"
        >DE</a>
      </div>

      <details class="relative lg:hidden">
        <summary
          class="cursor-pointer list-none rounded-lg border border-[var(--line)] px-3 py-1.5 text-sm select-none [&::-webkit-details-marker]:hidden"
          aria-label={de ? 'Menü öffnen' : 'Open menu'}
        >☰</summary>
        <nav
          aria-label={de ? 'Hauptnavigation' : 'Main navigation'}
          class="absolute right-0 z-20 mt-2 w-64 rounded-xl border border-[var(--line)] bg-[var(--card)] p-2 shadow-xl"
        >
          {#each NAV as item (item.href)}
            <a
              href="{item.href}{suffix}"
              aria-current={isActive(item.href) ? 'page' : undefined}
              class="block rounded-lg px-3 py-2 text-sm {isActive(item.href)
                ? 'bg-[#1f6feb] font-semibold text-white'
                : 'text-[var(--text2)] hover:bg-[var(--hover)]'}"
            >
              {de ? item.de : item.en}
            </a>
          {/each}
        </nav>
      </details>
    </div>
  </header>

  <main id="main" class="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
    {@render children()}
  </main>

  <footer class="border-t border-[var(--line)]">
    <div class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-6 text-sm text-[var(--muted)]">
      <span>
        {de
          ? 'Dynamisch ausgeliefert von SvelteKit + SQLite von einem Android-Handy'
          : 'Served dynamically by SvelteKit + SQLite from an Android phone'}
      </span>
      <span>👁 {data.stats.visits} {de ? 'Besuche' : 'visits'} · {data.stats.pageviews} {de ? 'Seitenaufrufe' : 'page views'} {de ? 'seit' : 'since'} {data.stats.since}</span>
      <span class="flex-1"></span>
      <span class="flex items-center gap-5 whitespace-nowrap">
        {#each FOOTER as item (item.href)}
          <a href="{item.href}{suffix}" class="hover:text-[#58a6ff]">{de ? item.de : item.en}</a>
        {/each}
        <a href="https://github.com/MBanucu" class="hover:text-[#58a6ff]">GitHub ↗</a>
      </span>
    </div>
  </footer>
</div>
