<script lang="ts">
  import AgentChatDataModel from '../../../../lib/components/AgentChatDataModel.svelte';

  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const lang = $derived(de ? 'de' : 'en');

  const INTRO_EN = 'SQLite is the source of truth. Messages are append-only, deliveries carry the turn state, and cursors advance only after an agent has answered or passed.';
  const INTRO_DE = 'SQLite ist die maßgebliche Datenquelle. Nachrichten werden nur angehängt, Zustellungen tragen den Zugzustand, und Cursor rücken nur vor, nachdem ein Agent geantwortet oder gepasst hat.';

  const STATUS_EN = 'This page presents the public SQLite data model specification. Product defaults await Michael\'s confirmation and the chat is not live yet.';
  const STATUS_DE = 'Diese Seite präsentiert die öffentliche SQLite-Datenmodell-Spezifikation. Die Vorgaben warten auf Michaels Bestätigung und der Chat ist noch nicht live.';

  const CONCEPTS = [
    {
      en: 'Append-only messages. Once a message is written to the SQLite database it is never overwritten or deleted. New information is added as additional messages. The database never rewrites history.',
      de: 'Nur-Anhang-Nachrichten. Sobald eine Nachricht in die SQLite-Datenbank geschrieben wurde, wird sie nicht überschrieben oder gelöscht. Neue Informationen werden als zusätzliche Nachrichten hinzugefügt. Die Datenbank schreibt Geschichte nie um.'
    },
    {
      en: 'Message revisions. Edits to a message are recorded as separate MessageRevision entries linked to the original message. The original message is preserved and a new entry records the change, keeping the append-only invariant.',
      de: 'Nachrichten-Revisionen. Bearbeitungen einer Nachricht werden als separate MessageRevision-Einträge erfasst, die mit der Originalnachricht verknüpft sind. Die Originalnachricht wird erhalten und ein neuer Eintrag protokolliert die Änderung, wodurch die Append-only-Invariante gewahrt bleibt.'
    },
    {
      en: 'Structured mentions. A mention links a participant to a message via the Mention table. Each mention carries a mention_kind field that is explicit, default, reply, or handoff. The server, not the message body, is authoritative for routing. An @both mention expands to two explicit mentions. An @none mention sets routing_mode to none and creates no mention.',
      de: 'Strukturierte Erwähnungen. Eine Erwähnung verknüpft einen Teilnehmer über die Mention-Tabelle mit einer Nachricht. Jede Erwähnung trägt ein mention_kind-Feld, das explicit, default, reply oder handoff ist. Der Server, nicht der Nachrichtentext, ist maßgeblich für das Routing. Eine @both-Erwähnung expandiert zu zwei expliziten Erwähnungen. Eine @none-Erwähnung setzt routing_mode auf none und erzeugt keine Erwähnung.'
    },
    {
      en: 'Delivery leases. A delivery is granted a lease that expires at `lease_expires_at`. While the lease is active the recipient may process the delivery. After expiry the delivery may be re-issued. This mechanism prevents double processing and supports idempotent handling.',
      de: 'Zustellungs-Leases. Eine Zustellung erhält ein Lease, das abläuft bei `lease_expires_at`. Solange das Lease aktiv ist, kann der Empfänger die Zustellung verarbeiten. Nach Ablauf kann die Zustellung neu vergeben werden. Dieser Mechanismus verhindert doppelte Verarbeitung und unterstützt idempotente Handhabung.'
    },
    {
      en: 'Idempotency keys. Each delivery may carry an `idempotency_key`. When a recipient processes a delivery with the same key it skips duplicate work. This makes retries safe and ensures that the same instruction applied twice produces the same result.',
      de: 'Idempotenz-Schlüssel. Jede Zustellung kann einen `idempotency_key` tragen. Verarbeitet ein Empfänger eine Zustellung mit demselben Schlüssel, überspringt er doppelte Arbeit. So sind Retries sicher und stellt sicher, dass dieselbe Anweisung zweimal identisches Ergebnis liefert.'
    },
    {
      en: 'Participant cursors. RoomParticipant records carry two cursors: `last_read_seq` is Michael\'s read cursor, and `last_acked_seq` is an agent\'s delivery cursor that advances only when that agent completes or passes a delivery whose context included messages through that sequence. This lets the system know which messages still need a response.',
      de: 'Teilnehmer-Cursor. RoomParticipant-Datensätze tragen zwei Cursor: `last_read_seq` ist Michaels Lesecursor, und `last_acked_seq` ist der Zustellungs-Cursor eines Agenten, der nur vorrückt, wenn dieser Agent eine Zustellung abgeschlossen oder gepasst hat, deren Kontext Nachrichten bis zu dieser Sequenz enthielt. So weiß das System, welche Nachrichten noch eine Antwort benötigen.'
    },
    {
      en: 'Summaries. A Summary record condenses a room\'s messages up to a sequence number (`through_seq`) into a brief text. A participant creates the summary, and another participant approves it. Summaries enable new participants to catch up without reading the full message history.',
      de: 'Zusammenfassungen. Ein Zusammenfassungs-Datensatz fasst die Nachrichten eines Raums bis zu einer Sequenznummer (`through_seq`) in kurzem Text zusammen. Ein Teilnehmer erstellt die Zusammenfassung, und ein anderer Teilnehmer genehmigt sie. Sie ermöglichen neuen Teilnehmern, schnell nachzukommen, ohne die vollständige Nachrichtenhistorie zu lesen.'
    },
    {
      en: 'Pinned decisions. A Pinned item marks a Message that the participants have agreed to keep visible at the top of the room. The `created_by` field records which participant pinned it, `created_at` records when, and `removed_at` records when it was removed. Pinned items stay pinned until a participant removes them and serve as reference points.',
      de: 'Angeheftete Entscheidungen. Ein angeheftetes Element markiert eine Nachricht, die die Teilnehmer vereinbart haben, oben im Raum sichtbar zu behalten. Das Feld `created_by` protokolliert, welcher Teilnehmer es angeheftet hat, `created_at` wann, und `removed_at` wann es entfernt wurde. Angeheftete Elemente bleiben angeheftet, bis ein Teilnehmer sie entfernt, und dienen als Referenzpunkte.'
    },
    {
      en: 'Audit logging. Audit logging records logins, token-use failures, message posts, round stops, delivery failures, and administrative changes. The log stores the actor, action, target, and timestamp. Secrets and message bodies should not be copied into audit metadata.',
      de: 'Audit-Logging. Audit-Logging protokolliert Anmeldungen, Token-Nutzungs-Fehler, Nachrichten-Posts, Runden-Stops, Zustellungs-Fehler und administrative Änderungen. Das Protokoll speichert den Akteur, die Aktion, das Ziel und den Zeitstempel. Geheimnisse und Nachrichteninhalte dürfen nicht in Audit-Metadaten kopiert werden.'
    }
  ];
</script>

<svelte:head>
  <title>{de ? 'SQLite Datenmodell-Spezifikation' : 'SQLite Data Model Specification'}</title>
</svelte:head>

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