<script lang="ts">
  let { data, form } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  const LINES = [
    '$ whoami',
    'michael — software engineer',
    '$ ls ~/projects',
    'phone-router  freebuff  herdr  agentphone …',
    '$ ./build.sh && echo shipped',
    'shipped ✓'
  ];
  let typed = $state('');
  $effect(() => {
    let li = 0, ci = 0, timer: ReturnType<typeof setTimeout>;
    const type = () => {
      const line = LINES[li];
      typed = line.slice(0, ++ci);
      if (ci < line.length) timer = setTimeout(type, 45);
      else timer = setTimeout(() => { ci = 0; li = (li + 1) % LINES.length; type(); }, 1600);
    };
    type();
    return () => clearTimeout(timer);
  });

  const STATS = [
    { value: 89, en: 'public repos', de: 'öffentliche Repos' },
    { value: 12, en: 'years building', de: 'Jahre Erfahrung' },
    { value: 10, en: 'featured projects', de: 'ausgewählte Projekte' },
    { value: 3, en: 'universities', de: 'Universitäten' }
  ];
  let shown = $state(STATS.map(() => 0));
  $effect(() => {
    const timer = setInterval(() => {
      shown = shown.map((n, i) => Math.min(STATS[i].value, n + Math.max(1, Math.ceil(STATS[i].value / 40))));
      if (shown.every((n, i) => n >= STATS[i].value)) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  });

  const SKILLS = ['C','C++','C#','Java','Kotlin','Python','Go','Rust','TypeScript','Android','Termux','Linux','NixOS','Docker','Git','Jenkins CI','TDD','CAN / CANoe','Arduino','FEM / COMSOL','LaTeX','Tailscale','AI agents','MCP'];
</script>

<header class="text-center">
  <img
    src="https://avatars.githubusercontent.com/u/23436598?v=4"
    alt="Michael Banucu"
    width="112" height="112"
    class="mx-auto h-28 w-28 rounded-full border-2 border-[var(--line)] object-cover"
  />
  <h1 class="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Michael Banucu</h1>
  <p class="mt-3 text-lg text-[#58a6ff]">
    {de
      ? 'Softwareentwickler · B.Sc. Elektrotechnik & Informationstechnik · Mathematik B.Sc. ab 2027'
      : 'Software Engineer · Electrical Engineering B.Sc. · Mathematics B.Sc. from 2027'}
  </p>
  <p class="mx-auto mt-4 max-w-2xl text-[var(--muted)]">
    {de
      ? 'Deutschland · Offen für Arbeit. Ich baue Systeme, bei denen Software auf Hardware trifft: Automotive-Werkzeuge, Android-Apps, eingebettete Controller, numerische Simulation — und Infrastruktur für KI-Coding-Agenten.'
      : 'Germany · Open to work. I build systems where software meets hardware: automotive tooling, Android apps, embedded controllers, numerical simulation — and infrastructure for AI coding agents.'}
  </p>

  <div
    aria-hidden="true"
    class="mx-auto mt-6 flex h-11 max-w-xl items-center rounded-xl border border-[var(--line)] bg-[#010409] text-[#3fb950] px-4 text-left font-mono text-sm text-[#3fb950]"
  >
    <span class="whitespace-pre">{typed}</span><span class="ml-0.5 animate-pulse">▋</span>
  </div>

  <section class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
    {#each STATS as stat, i (stat.en)}
      <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
        <b class="block text-3xl text-[#58a6ff] tabular-nums">{shown[i]}</b>
        <span class="text-sm text-[var(--muted)]">{de ? stat.de : stat.en}</span>
      </div>
    {/each}
  </section>

  <p class="mt-7 flex flex-wrap justify-center gap-3">
    <a href="/contact{suffix}" class="rounded-full bg-[#1f6feb] px-6 py-2.5 font-semibold text-white transition hover:bg-[#388bfd]">
      {de ? 'Kontakt aufnehmen' : 'Contact me'}
    </a>
    <a href="https://github.com/MBanucu" class="rounded-full border border-[var(--line)] px-6 py-2.5 font-semibold transition hover:border-[#58a6ff] hover:text-[#58a6ff]">
      GitHub ↗
    </a>
  </p>
</header>

<section class="mt-12">
  <h2 class="text-2xl font-semibold">{de ? 'Über mich' : 'About'}</h2>
  <p class="mt-3 leading-relaxed text-[var(--text2)]">
    {de
      ? 'Ingenieur mit B.Sc. in Elektrotechnik und Informationstechnik von der Universität Stuttgart, wo meine Bachelorarbeit die optimierte Schwarz-Methode in der Magnetostatik mit FEM-Simulation (COMSOL) behandelte. Ich habe außerdem Physik und Mathematik in Stuttgart studiert und bin für einen B.Sc. in Mathematik an der FernUniversität Hagen mit Start 2027 eingeschrieben. Beruflich habe ich Automotive-Software bei Vector Informatik und als Berater bei BMW ausgeliefert, CAD-Werkzeuge für Lasermikrobearbeitung sowie Echtzeit-Sensorvisualisierung. Von 2019 bis 2023 betrieb ich in Berlin mein eigenes Tesla-Model-3-Vermietungsunternehmen. Heute baue ich Open-Source-Werkzeuge für KI-Coding-Agenten auf Android/Termux, NixOS und Tailscale. Diese Seite wird von meinem Handy ausgeliefert.'
      : 'Engineer with a B.Sc. in Electrical Engineering and Information Technology from the University of Stuttgart, where my bachelor thesis optimized the Schwarz domain-decomposition method in magnetostatics with FEM simulation (COMSOL). I also studied physics and mathematics in Stuttgart and am enrolled for a B.Sc. in Mathematics at FernUniversität Hagen starting 2027. Professionally I have shipped automotive software at Vector Informatik and as a consultant at BMW, CAD tooling for laser micromachining, and real-time sensor visualisation. In 2019–2023 I ran my own Tesla Model 3 rental business in Berlin end to end. Today I build open-source tooling for AI coding agents on Android/Termux, NixOS and Tailscale. This page is served from my phone.'}
  </p>
  <div class="mt-5 flex flex-wrap gap-2">
    {#each SKILLS as skill (skill)}
      <a
        href="/projects{suffix ? suffix + '&' : '?'}q={encodeURIComponent(skill)}"
        class="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-sm text-[var(--text2)] transition hover:border-[#58a6ff] hover:text-[#58a6ff]"
      >{de && skill === 'AI agents' ? 'KI-Agenten' : skill}</a>
    {/each}
  </div>
</section>

<p class="mt-10 rounded-xl border border-dashed border-[var(--line)] px-4 py-3 text-center text-sm text-[var(--muted)]">
  {de ? 'Live aus der Datenbank dieses Handys' : 'Live from this phone’s database'}:
  {data.stats.pageviews} {de ? 'Seitenaufrufe' : 'page views'} · {data.messages} {de ? (data.messages === 1 ? 'Nachricht' : 'Nachrichten') : data.messages === 1 ? 'message' : 'messages'} ·
  Node {data.node} · {data.platform} · {de ? 'gerendert um' : 'rendered at'} {data.renderedAt}
</p>
