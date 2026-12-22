<script lang="ts">
  let { data, form } = $props();
  const de = $derived(data.lang === 'de');
  let copied = $state(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('michael.banucu@googlemail.com');
      copied = true;
      setTimeout(() => (copied = false), 1800);
    } catch { /* clipboard unavailable */ }
  }
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Kontakt' : 'Contact'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
  {de
    ? 'Wenn Sie Hilfe bei einem schwierigen Systemproblem brauchen, kontaktieren Sie mich — ich habe Zeit und baue gerne Dinge, die funktionieren.'
    : 'If you need help with a hard systems problem, contact me — I have time, and I like building things that work.'}
</p>

<section class="mt-8 rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
  <p class="flex flex-wrap items-center gap-2">
    <span aria-hidden="true">📧</span>
    <a href="mailto:michael.banucu@googlemail.com" class="text-[#58a6ff] hover:underline">michael.banucu@googlemail.com</a>
    <button type="button" onclick={copyEmail}
      class="rounded-full border border-[var(--line)] px-3 py-0.5 text-sm transition hover:border-[#58a6ff] hover:text-[#58a6ff]">
      {copied ? (de ? 'E-Mail kopiert ✓' : 'Email copied ✓') : de ? 'kopieren' : 'copy'}
    </button>
  </p>
  <p class="mt-3">🐙 <a href="https://github.com/MBanucu" class="text-[#58a6ff] hover:underline">github.com/MBanucu</a></p>
  <p class="mt-3">
    📄 {de ? 'Vollständige Bewerbungsunterlagen (Lebenslauf, Zeugnisse):' : 'Full application documents (CV, certificates):'}
    <a href="https://github.com/MBanucu/application/tree/master/Bewerbung/build/English" class="text-[#58a6ff] hover:underline">github.com/MBanucu/application</a>
  </p>
</section>

<section class="mt-6 rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
  <h2 class="text-xl font-semibold">{de ? 'Nachricht schreiben' : 'Write a message'}</h2>
  <p class="mt-1 text-sm text-[var(--muted)]">
    {de
      ? 'Die Nachricht wird in der Datenbank auf meinem Handy gespeichert.'
      : 'Your message is stored in the database on my phone.'}
  </p>
  {#if form?.success}
    <p class="mt-4 rounded-lg border border-[#3fb950] p-3 text-[#3fb950]" role="status">
      {de ? 'Vielen Dank — Nachricht gespeichert.' : 'Thank you — message stored.'}
    </p>
  {/if}
  {#if form?.error}
    <p class="mt-4 rounded-lg border border-[#f85149] p-3 text-[#f85149]" role="alert">{form.error}</p>
  {/if}
  <form method="POST" action="?/contact" autocomplete="on" class="mt-4 space-y-3">
    <div>
      <label for="contact-name" class="mb-1 block text-sm text-[var(--muted)]">Name</label>
      <input id="contact-name" name="name" type="text" autocomplete="name" required placeholder="Name"
        class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
    </div>
    <div>
      <label for="contact-email" class="mb-1 block text-sm text-[var(--muted)]">{de ? 'E-Mail' : 'Email'}</label>
      <input id="contact-email" name="email" type="email" autocomplete="email" inputmode="email" required placeholder={de ? 'E-Mail' : 'Email'}
        class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
    </div>
    <div>
      <label for="contact-message" class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Nachricht' : 'Message'}</label>
      <textarea id="contact-message" name="body" autocomplete="off" required rows="5" placeholder={de ? 'Nachricht' : 'Message'}
        class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2"></textarea>
    </div>
    <div class="hidden" aria-hidden="true">
      <label>Website <input name="website" type="text" tabindex="-1" autocomplete="off" /></label>
    </div>
    <button type="submit" class="rounded-full bg-[#238636] px-6 py-2.5 font-semibold text-white transition hover:bg-[#2ea043]">
      {de ? 'Senden' : 'Send'}
    </button>
  </form>
</section>
