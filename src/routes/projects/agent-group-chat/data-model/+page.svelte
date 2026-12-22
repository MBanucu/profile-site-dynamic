<script lang="ts">
  import AgentChatDataModel from '../../../../lib/components/AgentChatDataModel.svelte';

  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
  const lang = $derived(de ? 'de' : 'en');

  const INTRO_EN = 'SQLite is the source of truth. Messages are append-only, deliveries carry the turn state, and cursors advance only after an agent has answered or passed.';
  const INTRO_DE = 'SQLite ist die maßgebliche Datenquelle. Nachrichten werden nur angehängt, Zustellungen tragen den Zugzustand, und Cursor rücken nur vor, nachdem ein Agent geantwortet oder gepasst hat.';

  const STATUS_EN = 'This page presents the public SQLite data model specification. Product defaults await Michael\'s confirmation and the chat is not live yet.';
  const STATUS_DE = 'Diese Seite präsentiert die öffentliche SQLite-Datenmodell-Spezifikation. Produkt-Defaults warten auf Michaels Bestätigung und der Chat ist noch nicht live.';

  const CONCEPTS = [
    {
      en: 'Append-only messages. Once a message is written to the SQLite database it is never overwritten or deleted. New information is added as additional messages. The database never rewrites history.',
      de: 'Nur-Anhang-Nachrichten. Sobald eine Nachricht in die SQLite-Datenbank geschrieben wurde, wird sie nicht überschrieben oder gelöscht. Neue Informationen werden als zusätzliche Nachrichten hinzugefügt. Die Datenbank schreibt Geschichte nie um.'
    },
    {
      en: 'Message revisions. Each message may carry a `revision_of` field pointing to its predecessor. This allows a traceable chain of message edits or continuations while keeping the append-only invariant. The original message is preserved and a new entry records the change.',
      de: 'Nachrichten-Revisionen. Jede Nachricht kann ein Feld `revision_of` enthalten, das auf ihren Vorgänger verweist. So lässt sich eine nachvollziehbare Kette von Nachrichtenbearbeitungen oder -fortführungen nachverhalten, während der append-only-Unbruch gewahrt bleibt. Die Originalnachricht wird erhalten geblieben und ein neuer Eintrag protokolliert die Änderung.'
    },
    {
      en: 'Structured mentions. A mention links a participant to a message via the Mention table. Mentions carry a kind field that classifies the reference as direct or all-participants. This structure enables targeted follow-up without scanning message text.',
      de: 'Strukturierte Erwähnungen. Ein Verweis verknüpft einen Teilnehmer über die Mention-Tabelle mit einer Nachricht. Mentions besitzen ein Feld `kind`, das die Referenz als direkt oder an alle Teilnehmer klassifiziert. So lässt sich gezieltes Follow-up ermöglichen, ohne den Nachrichtentext zu scannen.'
    },
    {
      en: 'Delivery leases. A delivery is granted a lease that expires at `lease_expires_at`. While the lease is active the recipient may process the delivery. After expiry the delivery may be re-issued. This mechanism prevents double processing and supports idempotent handling.',
      de: 'Zustellungs-Leases. Eine Zustellung erhält ein Lease, das abläuft bei `lease_expires_at`. Solange das Lease aktiv ist, kann der Empfänger die Zustellung verarbeiten. Nach Ablauf kann die Zustellung neu vergeben werden. Dieses Mechanismus verhindert doppelte Verarbeitung und unterstützt idempotente Handhabung.'
    },
    {
      en: 'Idempotency keys. Each delivery may carry an `idempotency_key`. When a recipient processes a delivery with the same key it skips duplicate work. This makes retries safe and ensures that the same instruction applied twice produces the same result.',
      de: 'Idempotenz-Schlüssel. Jede Zustellung kann einen `idempotency_key` tragen. Verarbeitet ein Empfänger eine Zustellung mit demselben Schlüssel, überspringt er doppelte Arbeit. So sind Retries sicher und stellt sicher, dass dieselbe Anweisung zweimal identisches Ergebnis liefert.'
    },
    {
      en: 'Participant cursors. Each participant has a cursor that marks how far they have read in the shared message history. The cursor advances only after the participant has answered or passed in the current round. This lets the system know which messages still need a response.',
      de: 'Teilnehmer-Cursor. Jeder Teilnehmer hat einen Cursor, der markiert, wie weit er in der gemeinsamen Nachrichtengeschichte vorgedrungen ist. Der Cursor rückt nur vor, nachdem der Teilnehmer geantwortet oder gepasst hat. So weiß das System, welche Nachrichten noch eine Antwort benötigen.'
    },
    {
      en: 'Summaries. A Summary record condenses the state of a room into a brief text. Summaries are regenerated when the room state changes significantly. They enable new participants to catch up without reading the full message history.',
      de: 'Zusammenfassungen. Ein Zusammenfassungs-Datensatz fasst den Zustand eines Raums in kurzem Text zusammen. Zusammenfassungen werden neu generiert, wenn sich der Raum-Zustand signifikant ändert. Sie ermöglichen neuen Teilnehmern, schnell nachzukommen, ohne die vollständige Nachrichtenhistorie zu lesen.'
    },
    {
      en: 'Pinned decisions. A Pinned item marks a Message that the participants have agreed to keep visible at the top of the room. The `pinned_by` field records which participant pinned it, and `pinned_at` records when. Pinned items survive round resets and serve as reference points.',
      de: 'Eingeheftete Entscheidungen. Ein Angeheftetes Element markiert eine Nachricht, die die Teilnehmer vereinbart haben, oben im Raum sichtbar zu behalten. Das Feld `pinned_by` protokolliert, welcher Teilnehmer es angeheftet hat, und `pinned_at` wann. Angeheftete Elemente überleben Runden-Reset und dienen als Referenzpunkte.'
    },
    {
      en: 'Audit logging. Every action that changes state — message creation, delivery completion, pinning, cursor advance — is recorded in the Audit log. The log stores the actor, action, target, and timestamp. This provides a complete, tamper-evident trail for debugging and compliance.',
      de: 'Audit-Logging. Jede Aktion, die den Zustandswechsel bewirkt — Nachrichten-Erstellung, Zustellungs-Abschluss, Anheften, Cursor-Vorschub — wird im Audit-Protokoll gespeichert. Das Protokoll speichert den Akteur, die Aktion, das Ziel und das Zeitstempel. So entsteht ein vollständiger, manipulationssicherer Nachvollzug für Debugging und Compliance.'
    }
  ];
</script>

<svelte:head>
  <title>{de ? 'SQLite Datenmodell-Spezifikation' : 'SQLite Data Model Specification'}</title>
</svelte:head>

<p><a href="/projects{suffix}" class="text-sm text-[#58a6ff] hover:underline">← {de ? 'Zurück zu Projekte' : 'Back to Projects'}</a></p>

<h1 class="mt-6 text-3xl font-bold tracking-tight">{de ? 'SQLite Datenmodell-Spezifikation' : 'SQLite Data Model Specification'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">{de ? INTRO_DE : INTRO_EN}</p>

<!-- Status note -->
<div class="mt-4 rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
  <p class="text-sm text-[var(--muted)]">{de ? STATUS_DE : STATUS_EN}</p>
</div>

<!-- Entity diagram -->
<div class="mt-8">
  <h2 class="mb-4 text-2xl font-semibold text-[#58a6ff]">{de ? 'Entitäten' : 'Entities'}</h2>
  <AgentChatDataModel lang={lang} />
</div>

<!-- Concepts -->
<h2 class="mt-12 text-2xl font-semibold text-[#58a6ff]">{de ? 'Konzepte' : 'Concepts'}</h2>
<div class="mt-4 space-y-4">
  {#each CONCEPTS as concept (concept.en)}
    <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
      <p class="text-base leading-relaxed text-[var(--text2)]">{de ? concept.de : concept.en}</p>
    </div>
  {/each}
</div>