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

  // Required relationships from the implementation spec plus the two RoomParticipant ones.
  const RELATIONS = [
    { from_en: 'Room', from_de: 'Raum', to_en: 'Message', to_de: 'Nachricht', label_en: '1 : N', label_de: '1 : N', note_en: 'messages.room_id', note_de: 'messages.room_id', from_card: '1', to_card: 'N' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'Round', to_de: 'Runde', label_en: '1 : N', label_de: '1 : N', note_en: 'rounds.room_id', note_de: 'rounds.room_id', from_card: '1', to_card: 'N' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'RoomParticipant', to_de: 'Raumteilnehmer', label_en: '1 : N', label_de: '1 : N', note_en: 'room_participants.room_id', note_de: 'room_participants.room_id', from_card: '1', to_card: 'N' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'RoomParticipant', to_de: 'Raumteilnehmer', label_en: '1 : N', label_de: '1 : N', note_en: 'room_participants.participant_id', note_de: 'room_participants.participant_id', from_card: '1', to_card: 'N' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'Event', to_de: 'Ereignis', label_en: '1 : N', label_de: '1 : N', note_en: 'events.room_id', note_de: 'events.room_id', from_card: '1', to_card: 'N' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'Summary', to_de: 'Zusammenfassung', label_en: '1 : N', label_de: '1 : N', note_en: 'summaries.room_id', note_de: 'summaries.room_id', from_card: '1', to_card: 'N' },
    { from_en: 'Room', from_de: 'Raum', to_en: 'Pinned item', to_de: 'Angeheftetes Element', label_en: '1 : N', label_de: '1 : N', note_en: 'pinned_items.room_id', note_de: 'pinned_items.room_id', from_card: '1', to_card: 'N' },
    { from_en: 'Round', from_de: 'Runde', to_en: 'Delivery', to_de: 'Zustellung', label_en: '1 : N', label_de: '1 : N', note_en: 'deliveries.round_id', note_de: 'deliveries.round_id', from_card: '1', to_card: 'N' },
    { from_en: 'Message', from_de: 'Nachricht', to_en: 'Mention', to_de: 'Erwähnung', label_en: '1 : N', label_de: '1 : N', note_en: 'message_mentions.message_id', note_de: 'message_mentions.message_id', from_card: '1', to_card: 'N' },
    { from_en: 'Message', from_de: 'Nachricht', to_en: 'Delivery', to_de: 'Zustellung', label_en: '1 : N', label_de: '1 : N', note_en: 'deliveries.message_id', note_de: 'deliveries.message_id', from_card: '1', to_card: 'N' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Delivery', to_de: 'Zustellung', label_en: '1 : N', label_de: '1 : N', note_en: 'deliveries.recipient_id', note_de: 'deliveries.recipient_id', from_card: '1', to_card: 'N' },
    { from_en: 'Delivery', from_de: 'Zustellung', to_en: 'Message', to_de: 'Nachricht', label_en: '0..1 : 1', label_de: '0..1 : 1', note_en: 'deliveries.result_message_id', note_de: 'deliveries.result_message_id', from_card: '0..1', to_card: '1' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Session', to_de: 'Sitzung', label_en: '1 : N', label_de: '1 : N', note_en: 'sessions.participant_id', note_de: 'sessions.participant_id', from_card: '1', to_card: 'N' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'API token', to_de: 'API-Token', label_en: '1 : N', label_de: '1 : N', note_en: 'api_tokens.participant_id', note_de: 'api_tokens.participant_id', from_card: '1', to_card: 'N' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Presence', to_de: 'Präsenz', label_en: '1 : N', label_de: '1 : N', note_en: 'presence.participant_id, bridge_id', note_de: 'presence.participant_id, bridge_id', from_card: '1', to_card: 'N' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Message', to_de: 'Nachricht', label_en: '1 : N', label_de: '1 : N', note_en: 'messages.author_id', note_de: 'messages.author_id', from_card: '1', to_card: 'N' },
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Audit log', to_de: 'Audit-Protokoll', label_en: '1 : N', label_de: '1 : N', note_en: 'audit_logs.actor_id', note_de: 'audit_logs.actor_id', from_card: '1', to_card: 'N' }
  ];

  // Fixed positions for the ER diagram (x, y in a 1200×900 viewBox).
  // RoomParticipant is a virtual join-entity between Room and Participant.
  const ER_POSITIONS: Record<string, { x: number; y: number }> = {
    'Room': { x: 120, y: 120 },
    'Participant': { x: 960, y: 120 },
    'RoomParticipant': { x: 540, y: 120 },
    'Message': { x: 120, y: 320 },
    'Round': { x: 540, y: 320 },
    'Delivery': { x: 960, y: 320 },
    'Mention': { x: 120, y: 520 },
    'Session': { x: 540, y: 520 },
    'API token': { x: 960, y: 520 },
    'Presence': { x: 120, y: 720 },
    'Summary': { x: 340, y: 720 },
    'Pinned item': { x: 560, y: 720 },
    'Event': { x: 780, y: 720 },
    'Audit log': { x: 1000, y: 720 }
  };

  function erName(en: string): string {
    const e = ENTITIES.find(x => x.name_en === en);
    if (e) return de ? e.name_de : e.name_en;
    if (en === 'RoomParticipant') return de ? 'Raumteilnehmer' : 'RoomParticipant';
    if (en === 'API token') {
      const t = ENTITIES.find(x => x.name_en === 'API token');
      return t ? (de ? t.name_de : t.name_en) : en;
    }
    return en;
  }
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

  <!-- ER diagram with connector lines -->
  <div class="mt-8">
    <h3 class="mb-4 text-lg font-semibold text-[var(--text)]">{de ? 'Entitäts-Beziehungsdiagramm' : 'Entity-Relationship diagram'}</h3>
    <div class="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
      <svg viewBox="0 0 1200 900" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={de ? 'Entitäts-Beziehungsdiagramm' : 'Entity-Relationship diagram'}>
        <!-- Relationship lines with cardinality labels -->
        {#each RELATIONS as rel}
          {@const fromPos = ER_POSITIONS[rel.from_en]}
          {@const toPos = ER_POSITIONS[rel.to_en]}
          {#if fromPos && toPos}
            {@const dx = toPos.x - fromPos.x}
            {@const dy = toPos.y - fromPos.y}
            {@const len = Math.hypot(dx, dy)}
            {@const ux = dx / len}
            {@const uy = dy / len}
            {@const pad = 30}
            {@const fromX = fromPos.x + ux * pad}
            {@const fromY = fromPos.y + uy * pad}
            {@const toX = toPos.x - ux * pad}
            {@const toY = toPos.y - uy * pad}
            <line
              x1={fromX} y1={fromY}
              x2={toX} y2={toY}
              stroke="#58a6ff" stroke-width="1.5" stroke-linecap="round" opacity="0.8"
            />
            <!-- Crow's-foot: cardinality label at from end -->
            <text
              x={fromX + ux * 14} y={fromY + uy * 14 + 3}
              font-size="10" fill="#58a6ff" font-weight="bold"
              text-anchor="middle"
            >{rel.from_card}</text>
            <!-- Cardinality label at to end -->
            <text
              x={toX - ux * 14} y={toY - uy * 14 + 3}
              font-size="10" fill="#58a6ff" font-weight="bold"
              text-anchor="middle"
            >{rel.to_card}</text>
          {/if}
        {/each}

        <!-- Entity boxes -->
        {#each ENTITIES as entity (entity.name_en)}
          {@const pos = ER_POSITIONS[entity.name_en]}
          {#if pos}
            <g>
              <rect
                x={pos.x - 70} y={pos.y - 20}
                width="140" height="40"
                rx="6" ry="6"
                fill="var(--card, #161b22)" stroke={entity.accent} stroke-width="2"
              />
              <text
                x={pos.x} y={pos.y + 5}
                font-size="11" fill="var(--text, #e6edf3)" font-weight="bold"
                text-anchor="middle"
              >{de ? entity.name_de : entity.name_en}</text>
            </g>
          {/if}
        {/each}

        <!-- Virtual RoomParticipant box -->
        {#if true}
          {@const rpPos = ER_POSITIONS['RoomParticipant']}
          <g>
            <rect
              x={rpPos.x - 70} y={rpPos.y - 20}
              width="140" height="40"
              rx="6" ry="6"
              fill="var(--card, #161b22)" stroke="#58a6ff" stroke-width="2"
            />
            <text
              x={rpPos.x} y={rpPos.y + 5}
              font-size="11" fill="var(--text, #e6edf3)" font-weight="bold"
              text-anchor="middle"
            >RoomParticipant</text>
          </g>
        {/if}
      </svg>
    </div>
  </div>

  <!-- Cardinality relationships table -->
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
          {#each RELATIONS as rel (rel.from_en + rel.to_en + rel.note_en)}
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