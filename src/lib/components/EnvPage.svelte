<script lang="ts">
  import { ENVS, type EnvPage } from '../env';
  let { env, slug, page, lang, backHref = '/projects', backEn = 'Back to Projects', backDe = 'Zurück zu Projekte', basePath = '' }: { env: string; slug: string; page: EnvPage; lang: string; backHref?: string; backEn?: string; backDe?: string; basePath?: string } = $props();
  const de = $derived(lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
  const meta = $derived(ENVS[env]);

  let container: HTMLDivElement;
  $effect(() => {
    document.documentElement.lang = lang;
    (window as unknown as { lang: string }).lang = lang;
    // Shims for the old pages' scripts: language is server-rendered here.
    (window as unknown as { applyLang: () => void }).applyLang = () => {};
    for (const id of ['langBtn', 'themeBtn']) {
      if (!document.getElementById(id)) {
        const stub = document.createElement('button');
        stub.id = id;
        stub.hidden = true;
        container.appendChild(stub);
      }
    }
    for (const code of page.scripts) {
      const script = document.createElement('script');
      script.textContent = code;
      container.appendChild(script);
    }
    // Hydration can reset the injected HTML after scripts ran; re-run the
    // diagrams' init functions once the DOM has settled.
    const timer = setTimeout(() => {
      const w = window as unknown as Record<string, unknown>;
      for (const name of ['showStep', 'showTStep', 'lcRender', 'showRStep', 'showAStep', 'pShow']) {
        const fn = w[name];
        if (typeof fn === 'function') {
          try { (fn as (n: number) => void)(1); } catch { /* diagram variant without this init */ }
        }
      }
    }, 400);
    return () => clearTimeout(timer);
  });
</script>

<svelte:head>
  <title>{page.title}</title>
  {@html `<style>${page.styles}</style>`}
</svelte:head>

<p><a href="{backHref}{suffix}" class="text-sm text-[#58a6ff] hover:underline">← {de ? backDe : backEn}</a></p>

<div class="mt-4 flex flex-wrap items-center gap-2">
  <span class="text-lg font-bold text-[#58a6ff]">{env === 'site' && de ? 'So funktioniert diese Seite' : meta.label}</span>
  <nav aria-label={meta.label} class="flex flex-wrap gap-1">
    {#each meta.pages as item (item.slug)}
      <a
        href="{basePath || '/projects/' + env}{item.slug === 'index' ? '' : '/' + item.slug}{suffix}"
        aria-current={slug === item.slug ? 'page' : undefined}
        class="rounded-full px-3 py-1 text-sm whitespace-nowrap transition {slug === item.slug
          ? 'bg-[#1f6feb] font-semibold text-white'
          : 'text-[var(--text2)] hover:bg-[var(--hover)]'}"
      >{de ? item.de : item.en}</a>
    {/each}
  </nav>
</div>

<div bind:this={container} class="env-content mt-6">
  {@html de ? page.html_de : page.html_en}
</div>

<style>
  .env-content {
    --fg: var(--text);
    --mut: var(--muted);
    --acc: #58a6ff;
    --acc2: #3fb950;
    line-height: 1.65;
  }
  .env-content :global(h1) { font-size: 2.1rem; font-weight: 700; margin: 0.5rem 0 0.8rem; }
  .env-content :global(h2) { color: var(--acc); border-bottom: 1px solid var(--line); padding-bottom: 0.3rem; font-size: 1.5rem; font-weight: 600; margin: 1.8rem 0 0.8rem; }
  .env-content :global(h3) { font-weight: 600; }
  .env-content :global(a) { color: var(--acc); text-decoration: none; }
  .env-content :global(a:hover) { text-decoration: underline; }
  .env-content :global(.card) { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 1rem 1.3rem; margin: 0.8rem 0; }
  .env-content :global(.card h3) { margin: 0.2rem 0; }
  .env-content :global(.when) { color: var(--acc2); font-size: 0.9rem; font-weight: 600; }
  .env-content :global(.pill) { background: var(--card); color: var(--fg); border: 1px solid var(--line); border-radius: 999px; padding: 0.4rem 1rem; cursor: pointer; font-size: 0.95rem; }
  .env-content :global(.pill:hover) { border-color: #58a6ff; }
  .env-content :global(img) { max-width: 100%; height: auto; border-radius: 8px; }
  .env-content :global(svg) { max-width: 100%; height: auto; }
  @media (max-width: 700px) {
    .env-content { overflow-x: auto; }
    .env-content :global(svg) { min-width: 640px; }
  }
  .env-content :global(code) { font-family: ui-monospace, Menlo, monospace; overflow-wrap: anywhere; }
  .env-content :global(pre) { overflow-x: auto; }
  .env-content :global(table) { border-collapse: collapse; }
</style>
