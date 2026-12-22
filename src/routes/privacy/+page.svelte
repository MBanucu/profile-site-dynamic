<script lang="ts">
  let { data } = $props();
  const de = $derived(data.lang === 'de');
</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Datenschutzerklärung' : 'Privacy notice'}</h1>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Verantwortlicher' : 'Controller'}</h2>
<p class="mt-3 leading-relaxed text-[var(--text2)]">
  Michael Banucu, Hardeckstr. 11, Zimmer 11, 76185 Karlsruhe, {de ? 'Deutschland' : 'Germany'}<br />
  {de ? 'E-Mail:' : 'Email:'}
  <a href="mailto:michael.banucu@googlemail.com" class="text-[#58a6ff] hover:underline">michael.banucu@googlemail.com</a>
</p>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Welche Daten verarbeitet werden' : 'What data is processed'}</h2>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Diese Website wird über Tailscale Funnel vom eigenen Android-Handy des Verantwortlichen ausgeliefert. Beim Besuch werden technische Verbindungsdaten wie Ihre IP-Adresse, der Browsertyp und der Zugriffszeitpunkt an Tailscale als Tunnelanbieter und an das Handy übermittelt, soweit dies zur Auslieferung der Seiten technisch erforderlich ist (Art. 6 Abs. 1 lit. f DSGVO). Das Profilfoto wird vom Avatar-Server von GitHub geladen, sodass Ihre IP-Adresse beim Laden der Startseite auch an GitHub übermittelt wird.'
    : 'This website is served from the controller’s own Android phone via Tailscale Funnel. When you visit, technical connection data such as your IP address, browser type, and the time of access is transmitted to Tailscale as the tunnel provider and to the phone, as is technically necessary to deliver the pages (Art. 6(1)(f) GDPR). The profile photo is loaded from GitHub’s avatar server, so your IP address is also transmitted to GitHub when the home page loads.'}
</p>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Cookies, lokaler Speicher und Besucherzählung' : 'Cookies, local storage and visitor counting'}</h2>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Diese Website setzt keine Tracking-Cookies und verwendet keine Analysewerkzeuge von Dritten. Ein einziges funktionales Cookie speichert Ihre gewählte Sprache, damit sie über Seiten hinweg erhalten bleibt. Um zu sehen, wie viele Menschen die Seite besuchen, zählt die Website Seitenaufrufe und Besuche selbst, auf dem eigenen Handy des Verantwortlichen: Gespeichert werden nur Summen pro Tag, niemals eine Liste einzelner Besuche, und IP-Adressen werden nicht gespeichert. Downloads der PDF-Dokumente werden auf dieselbe summierte Weise gezählt. Grundlage ist das berechtigte Interesse des Verantwortlichen zu wissen, ob die Seite besucht wird (Art. 6 Abs. 1 lit. f DSGVO). Alle Besuche werden auf diese Weise gezählt.'
    : 'This website sets no tracking cookies and uses no third-party analytics. A single functional cookie stores your chosen language so it persists across pages. To see how many people visit, the site counts page views and visits itself, on the controller’s own phone: only aggregate totals per day are stored, never a list of individual visits, and IP addresses are not stored. Downloads of the PDF documents are counted the same aggregate way. The basis is the controller’s legitimate interest in knowing whether the site is visited (Art. 6(1)(f) GDPR). All visits are counted this way.'}
</p>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Kontaktformular' : 'Contact form'}</h2>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Wenn Sie das Kontaktformular nutzen, werden Ihr Name, Ihre E-Mail-Adresse und Ihre Nachricht in einer Datenbank auf dem Handy des Verantwortlichen gespeichert, damit er antworten kann (Art. 6 Abs. 1 lit. b und f DSGVO). Die Daten werden nicht an Dritte weitergegeben und gelöscht, sobald sie für die Korrespondenz nicht mehr benötigt werden.'
    : 'If you use the contact form, your name, email address, and message are stored in a database on the controller’s phone so he can reply (Art. 6(1)(b) and (f) GDPR). The data is not passed to third parties and is deleted once it is no longer needed for the correspondence.'}
</p>

<h2 class="mt-8 text-xl font-semibold">{de ? 'Ihre Rechte' : 'Your rights'}</h2>
<p class="mt-3 max-w-3xl leading-relaxed text-[var(--text2)]">
  {de
    ? 'Sie haben das Recht auf Auskunft über die zu Ihrer Person gespeicherten Daten sowie auf Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch, außerdem das Recht, sich bei einer Aufsichtsbehörde zu beschweren. Wenden Sie sich zur Ausübung dieser Rechte per E-Mail an den Verantwortlichen.'
    : 'You have the right to information about stored data concerning you, and to rectification, erasure, restriction of processing, and objection, as well as the right to lodge a complaint with a supervisory authority. Contact the controller by email to exercise these rights.'}
</p>
