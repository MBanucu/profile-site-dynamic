<script lang="ts">
  let { lang = 'en' }: { lang?: string } = $props();
  const de = $derived(lang === 'de');

  interface Field { name: string; note_en?: string; note_de?: string }
  interface Entity { name_en: string; name_de: string; fields: Field[]; accent: string }

  const ENTITIES: Entity[] = [
    {
      name_en: 'Room', name_de: 'Raum',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'slug', note_en: 'room slug', note_de: 'Raum-Slug' },
        { name: 'title', note_en: 'room title', note_de: 'Raumtitel' },
        { name: 'mode', note_en: 'mode (e.g. both-sequential)', note_de: 'Modus (z. B. both-sequential)' },
        { name: 'default_order_json', note_en: 'default participant order', note_de: 'Standard-Teilnehmer-Reihenfolge' },
        { name: 'max_turns_per_round', note_en: 'max turns per round', note_de: 'Maximalrunden pro Runde' },
        { name: 'round_wall_clock_seconds', note_en: 'round wall-clock cap', note_de: 'Runden-Wall-Clock-Sekunden' },
        { name: 'created_at', note_en: 'creation time', note_de: 'Erstellungszeit' },
        { name: 'archived_at', note_en: 'archival time', note_de: 'Archivierungszeit' }
      ],
      accent: '#58a6ff'
    },
    {
      name_en: 'Participant', name_de: 'Teilnehmer',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'kind', note_en: 'human/agent/system', note_de: 'mensch/Agent/System' },
        { name: 'slug', note_en: 'unique mention name', note_de: 'einzigartiger Erwähnungs-Name' },
        { name: 'display_name', note_en: 'display name', note_de: 'Anzeigename' },
        { name: 'color', note_en: 'color code', note_de: 'Farbcode' },
        { name: 'avatar_url', note_en: 'avatar image URL', note_de: 'Avatar-Bild-URL' },
        { name: 'enabled', note_en: 'enabled flag', note_de: 'aktiviert-Flag' },
        { name: 'created_at', note_en: 'creation time', note_de: 'Erstellungszeit' }
      ],
      accent: '#3fb950'
    },
    {
      name_en: 'Message', name_de: 'Nachricht',
      fields: [
        { name: 'id', note_en: 'primary key (ULID)', note_de: 'Primärschlüssel (ULID)' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'author_id', note_en: 'participant who wrote', note_de: 'Teilnehmer, der schrieb' },
        { name: 'kind', note_en: 'human/agent/system', note_de: 'mensch/Agent/System' },
        { name: 'body_markdown', note_en: 'message body in Markdown', note_de: 'Nachrichtentext in Markdown' },
        { name: 'reply_to_message_id', note_en: 'replied message ID', note_de: 'Antwort-Nachrichten-ID' },
        { name: 'round_id', note_en: 'round this message belongs to', note_de: 'Runde, zu dieser Nachricht gehört' },
        { name: 'causation_message_id', note_en: 'causation chain predecessor', note_de: 'Kausalitäts-Ketten-Vorgänger' },
        { name: 'hop_count', note_en: 'hop count for routing', note_de: 'Hop-Zähler für Routing' },
        { name: 'routing_mode', note_en: 'default/explicit/none', note_de: 'standard/explicit/keine' },
        { name: 'client_message_id', note_en: 'idempotent post identifier', note_de: 'Idempotenten-Post-Identifier' },
        { name: 'status', note_en: 'visible/edited/deleted/cancelled', note_de: 'sichtbar/bearbeitet/gelöscht/storniert' },
        { name: 'metadata_json', note_en: 'additional metadata', note_de: 'zusätzliche Metadaten' },
        { name: 'edited_at', note_en: 'last edit time', note_de: 'Letztes Bearbeitungszeit' },
        { name: 'deleted_at', note_en: 'deletion time', note_de: 'Löschzeit' }
      ],
      accent: '#f0883e'
    },
    {
      name_en: 'Mention', name_de: 'Erwähnung',
      fields: [
        { name: 'message_id', note_en: 'foreign key to Message', note_de: 'Fremdschlüssel zu Nachricht' },
        { name: 'participant_id', note_en: 'mentioned participant', note_de: 'Erwähnter Teilnehmer' },
        { name: 'kind', note_en: 'explicit/default/reply/handoff', note_de: 'explizit/default/Reply/Übergabe' }
      ],
      accent: '#bc8cff'
    },
    {
      name_en: 'Round', name_de: 'Runde',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'root_message_id', note_en: 'first message of round', note_de: 'Erste Nachrichten-ID der Runde' },
        { name: 'state', note_en: 'active/paused/completed/budget_exhausted/timed_out/stopped/failed', note_de: 'aktiv/pausiert/budget_exhausted/zeitabgelaufen/gestoppt/fehlgeschlagen' },
        { name: 'turn_budget_total', note_en: 'total turn budget', note_de: 'gesamter Turn-Budget' },
        { name: 'turns_used', note_en: 'turns used so far', note_de: 'verbrauchte Runden' },
        { name: 'started_at', note_en: 'round start time', note_de: 'Runden-Startzeit' },
        { name: 'deadline_at', note_en: 'round deadline', note_de: 'Runden-Frist' },
        { name: 'closed_at', note_en: 'round close time', note_de: 'Runden-Schlusszeit' },
        { name: 'close_reason', note_en: 'reason for closing', note_de: 'Grund für Schließen' }
      ],
      accent: '#58a6ff'
    },
    {
      name_en: 'Delivery', name_de: 'Zustellung',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'round_id', note_en: 'foreign key to Round', note_de: 'Fremdschlüssel zu Runde' },
        { name: 'message_id', note_en: 'triggering message', note_de: 'Auslösende Nachricht' },
        { name: 'recipient_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'position', note_en: 'position within round', note_de: 'Position innerhalb der Runde' },
        { name: 'state', note_en: 'pending/leased/completed/passed/failed/cancelled/expired', note_de: 'wartend/verliehen/erledigt/übergabegelassen/fehlgeschlagen/abgebrochen/abläuft' },
        { name: 'pass_allowed', note_en: 'whether PASS is allowed', note_de: 'ob PASS erlaubt ist' },
        { name: 'idempotency_key', note_en: 'deduplication key', note_de: 'Entduplizierungsschlüssel' },
        { name: 'lease_owner', note_en: 'who leased this delivery', note_de: 'wer dieses Lease besitzt' },
        { name: 'lease_expires_at', note_en: 'lease expiry time', note_de: 'Lease-Ablaufzeit' },
        { name: 'attempts', note_en: 'retry attempt count', note_de: 'Wiederholungsanzahl' },
        { name: 'available_at', note_en: 'when delivery became available', note_de: 'wann Lieferung verfügbar wurde' },
        { name: 'acked_at', note_en: 'when delivery was acknowledged', note_de: 'wann Lieferung bestätigt wurde' },
        { name: 'result_message_id', note_en: 'result message ID if produced', note_de: 'Ergebnisnachrichten-ID falls erzeugt' },
        { name: 'last_error', note_en: 'last error string if failed', note_de: 'letzter Fehler-String wenn fehlgeschlagen' },
        { name: 'created_at', note_en: 'creation time', note_de: 'Erstellungszeit' },
        { name: 'updated_at', note_en: 'last update time', note_de: 'Letztes Aktualisierungszeit' }
      ],
      accent: '#f0883e'
    },
    {
      name_en: 'Event', name_de: 'Ereignis',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'type', note_en: 'event type', note_de: 'Ereignistyp' },
        { name: 'payload_json', note_en: 'event data as JSON', note_de: 'Ereignisdaten als JSON' },
        { name: 'created_at', note_en: 'event time', note_de: 'Ereigniszeit' }
      ],
      accent: '#bc8cff'
    },
    {
      name_en: 'Session', name_de: 'Sitzung',
      fields: [
        { name: 'id_hash', note_en: 'hashed session ID', note_de: 'gehasste Sitzungs-ID' },
        { name: 'participant_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'created_at', note_en: 'session start', note_de: 'Sitzungsbeginn' },
        { name: 'expires_at', note_en: 'expiry time', note_de: 'Ablaufzeit' },
        { name: 'last_seen_at', note_en: 'last seen timestamp', note_de: 'Zuletzt gesehen-Zeitstempel' },
        { name: 'user_agent', note_en: 'browser user agent', note_de: 'Browser-User-Agent' },
        { name: 'revoked_at', note_en: 'revocation time', note_de: 'Entzugszeit' }
      ],
      accent: '#3fb950'
    },
    {
      name_en: 'API token', name_de: 'API-Token',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'participant_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'name', note_en: 'token name', note_de: 'Token-Name' },
        { name: 'token_hash', note_en: 'hashed token value', note_de: 'gehasster Token-Wert' },
        { name: 'scopes_json', note_en: 'scopes as JSON', note_de: 'Bereiche als JSON' },
        { name: 'room_ids_json', note_en: 'room IDs as JSON', note_de: 'Raum-IDs als JSON' },
        { name: 'created_at', note_en: 'issue time', note_de: 'Ausstellungszeit' },
        { name: 'expires_at', note_en: 'expiry time', note_de: 'Ablaufzeit' },
        { name: 'last_used_at', note_en: 'last use timestamp', note_de: 'Letztes Verwendungs-Zeitstempel' },
        { name: 'revoked_at', note_en: 'revocation time', note_de: 'Entzugszeit' }
      ],
      accent: '#3fb950'
    },
    {
      name_en: 'Presence', name_de: 'Präsenz',
      fields: [
        { name: 'participant_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'bridge_id', note_en: 'bridge identifier', note_de: 'Bridge-Identifikator' },
        { name: 'state', note_en: 'online/thinking/working/blocked/offline/error', note_de: 'online/denkend/arbeiten/blockiert/offline/Fehler' },
        { name: 'detail', note_en: 'detail string', note_de: 'Detail-String' },
        { name: 'current_delivery_id', note_en: 'current leased delivery', note_de: 'aktuelle verleihter Lieferung' },
        { name: 'last_heartbeat_at', note_en: 'last heartbeat timestamp', note_de: 'letzter Heartbeat-Zeitstempel' }
      ],
      accent: '#bc8cff'
    },
    {
      name_en: 'Summary', name_de: 'Zusammenfassung',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'through_seq', note_en: 'last seq through', note_de: 'letzte seq durch' },
        { name: 'body', note_en: 'summary text', note_de: 'Zusammenfassungstext' },
        { name: 'created_by', note_en: 'participant who created', note_de: 'Teilnehmer, der erstellte' },
        { name: 'created_at', note_en: 'creation time', note_de: 'Erstellungszeit' },
        { name: 'approved_by', note_en: 'approving participant', note_de: 'teilnehmender Genehmiger' }
      ],
      accent: '#58a6ff'
    },
    {
      name_en: 'Pinned item', name_de: 'Angeheftetes Element',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'message_id', note_en: 'foreign key to Message', note_de: 'Fremdschlüssel zu Nachricht' },
        { name: 'body', note_en: 'pinned text', note_de: 'angehefteter Text' },
        { name: 'created_by', note_en: 'participant who pinned', note_de: 'Teilnehmer, der angeheftet hat' },
        { name: 'created_at', note_en: 'pin creation time', note_de: 'Anheftungs-Erstellungszeit' },
        { name: 'removed_at', note_en: 'removal time', note_de: 'Entfernungszeit' }
      ],
      accent: '#f0883e'
    },
    {
      name_en: 'Audit log', name_de: 'Audit-Protokoll',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'actor_id', note_en: 'acting participant', note_de: 'handelnder Teilnehmer' },
        { name: 'action', note_en: 'action taken', note_de: 'durchgeführte Aktion' },
        { name: 'target_type', note_en: 'affected entity type', note_de: 'betroffenes Element-Typ' },
        { name: 'target_id', note_en: 'affected entity ID', note_de: 'betroffene Element-ID' },
        { name: 'metadata_json', note_en: 'auxiliary metadata (no secrets)', note_de: 'auxiliäre Metadaten (keine Geheimnisse)' },
        { name: 'created_at', note_en: 'log time', note_de: 'Protokollzeit' }
      ],
      accent: '#bc8cff'
    }
  ];

  const RELATIONS = [
    { from_en: 'Room', from_de: 'Raum', to_en: 'Message', to_de: 'Nachricht', label_en: '1 : many', label_de: '1 : viele', note_en: 'one room has many messages', note_de: 'ein Raum hat viele Nachrichten' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'Round', to_de: 'Runde', label_en: '1 : many', label_de: '1 : viele', note_en: 'one room has many rounds', note_de: 'ein Raum hat viele Runden' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'Event', to_de: 'Ereignis', label_en: '1 : many', label_de: '1 : viele', note_en: 'one room has many events', note_de: 'ein Raum hat viele Ereignisse' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'Summary', to_de: 'Zusammenfassung', label_en: '1 : many', label_de: '1 : viele', note_en: 'one room has many summaries', note_de: 'ein Raum hat viele Zusammenfassungen' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'Pinned item', to_de: 'Angeheftetes Element', label_en: '1 : many', label_de: '1 : viele', note_en: 'one room has many pinned items', note_de: 'ein Raum hat viele angeheftete Elemente' },
    { from_en: 'Round', from_de: 'Runde', to_en: 'Delivery', to_de: 'Zustellung', label_en: '1 : many', label_de: '1 : viele', note_en: 'one round has many deliveries', note_de: 'eine Runde hat viele Zustellungen' },
    { from_en: 'Message', from_de: 'Nachricht', to_en: 'Mention', to_de: 'Erwähnung', label_en: '1 : many', label_de: '1 : viele', note_en: 'one message has many mentions', note_de: 'eine Nachricht hat viele Erwähnungen' },
    { from_en: 'Message', from_de: 'Nachricht', to_en: 'Delivery', to_de: 'Zustellung', label_en: '1 : many', label_de: '1 : viele', note_en: 'one message can trigger many deliveries', note_de: 'eine Nachricht kann viele Zustellungen auslösen' },
    { from_en: 'Delivery', from_de: 'Zustellung', to_en: 'Participant', to_de: 'Teilnehmer', label_en: 'many : 1', label_de: 'viele : 1', note_en: 'one delivery belongs to one recipient', note_de: 'eine Zustellung gehört zu einem Empfänger' },
    { from_en: 'Delivery', from_de: 'Zustellung', to_en: 'Message', to_de: 'Nachricht', label_en: '0..1 : 1', label_de: '0..1 : 1', note_en: 'one delivery may produce one result message', note_de: 'eine Zustellung kann eine Ergebnisnachricht erzeugen' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Session', to_de: 'Sitzung', label_en: '1 : many', label_de: '1 : viele', note_en: 'one participant has many sessions', note_de: 'ein Teilnehmer hat viele Sitzungen' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'API token', to_de: 'API-Token', label_en: '1 : many', label_de: '1 : viele', note_en: 'one participant has many tokens', note_de: 'ein Teilnehmer hat viele Tokens' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Presence', to_de: 'Präsenz', label_en: '1 : many', label_de: '1 : viele', note_en: 'one participant has many presence rows (per bridge)', note_de: 'ein Teilnehmer hat viele Präsenz-Zeilen (pro Bridge)' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Message', to_de: 'Nachricht', label_en: '1 : many', label_de: '1 : viele', note_en: 'one participant authors many messages', note_de: 'ein Teilnehmer verfasst viele Nachrichten' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Audit log', to_de: 'Audit-Protokoll', label_en: '1 : many', label_de: '1 : viele', note_en: 'one participant performs many audited actions', note_de: 'ein Teilnehmer führt viele geprüfte Aktionen aus' }
  ];
</script>

<div class="space-y-6">
  <!-- Entity blocks -->
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {#each ENTITIES as entity (entity.name_en)}
      <div class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
        <div class="mb-3 flex items-center gap-2">
          <span class="h-3 w-3 rounded-full" style="background:{entity.accent}"></span>
          <h3 class="font-bold text-[var(--text)]">{de ? entity.name_de : entity.name_en}</h3>
        </div>
        <ul class="space-y-1 text-sm">
          {#each entity.fields as field (field.name)}
            <li class="flex items-baseline gap-2">
              <code class="text-xs font-mono text-[var(--text2)]">{field.name}</code>
              <span class="text-xs text-[var(--muted)]">{de ? field.note_de : field.note_en}</span>
            </li>
          {/each}
        </ul>
      </div>
    {/each}
  </div>

  <!-- Cardinality relationships -->
  <div class="mt-8">
    <h3 class="mb-4 text-lg font-semibold text-[var(--text)]">{de ? 'Beziehungen und Kardinalitäten' : 'Relationships and cardinalities'}</h3>
    <div class="overflow-x-auto rounded-xl border border-[var(--line)]">
      <table class="w-full min-w-[600px] text-left text-sm">
        <thead class="bg-[var(--card)] text-[var(--muted)]">
          <tr>
            <th class="px-4 py-3 font-semibold">{de ? 'Von' : 'From'}</th>
            <th class="px-4 py-3 font-semibold">{de ? 'Nach' : 'To'}</th>
            <th class="px-4 py-3 font-semibold">{de ? 'Kardinalität' : 'Cardinality'}</th>
            <th class="px-4 py-3 font-semibold">{de ? 'Bedeutung' : 'Meaning'}</th>
          </tr>
        </thead>
        <tbody>
          {#each RELATIONS as rel (rel.from_en + rel.to_en)}
            <tr class="border-t border-[var(--line)]">
              <td class="px-4 py-3 font-semibold text-[var(--text)]">{de ? rel.from_de : rel.from_en}</td>
              <td class="px-4 py-3 text-[var(--text2)]">{de ? rel.to_de : rel.to_en}</td>
              <td class="px-4 py-3">
                <span class="rounded-full bg-[var(--card)] px-2.5 py-0.5 text-xs font-medium text-[#58a6ff] border border-[var(--line)]">{de ? rel.label_de : rel.label_en}</span>
              </td>
              <td class="px-4 py-3 text-[var(--muted)]">{de ? rel.note_de : rel.note_en}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>