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
        { name: 'max_turns_per_round', note_en: 'max turns per round', note_de: 'Höchstens vier Agentenzüge pro Runde' },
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
      name_en: 'RoomParticipant', name_de: 'Raumteilnehmer',
      fields: [
        { name: 'room', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'participant', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'role', note_en: 'role in the room', note_de: 'Rolle im Raum' },
        { name: 'last_read_seq', note_en: 'last read sequence', note_de: 'zuletzt gelesene Sequenz' },
        { name: 'last_acked_seq', note_en: 'last acknowledged sequence', note_de: 'zuletzt bestätigte Sequenz' }
      ],
      accent: '#58a6ff'
    },
    {
      name_en: 'Message', name_de: 'Nachricht',
      fields: [
        { name: 'id', note_en: 'primary key (ULID)', note_de: 'Primärschlüssel (ULID)' },
        { name: 'seq', note_en: 'monotonic sequence number', note_de: 'fortlaufende Sequenznummer' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'author_id', note_en: 'participant who wrote', note_de: 'Teilnehmer, der schrieb' },
        { name: 'kind', note_en: 'human/agent/system', note_de: 'mensch/Agent/System' },
        { name: 'body_markdown', note_en: 'message body in Markdown', note_de: 'Nachrichtentext in Markdown' },
        { name: 'reply_to_message_id', note_en: 'replied message ID', note_de: 'Antwort-Nachrichten-ID' },
        { name: 'round_id', note_en: 'round this message belongs to', note_de: 'Runde, zu der diese Nachricht gehört' },
        { name: 'causation_message_id', note_en: 'causation chain predecessor', note_de: 'Kausalitäts-Ketten-Vorgänger' },
        { name: 'hop_count', note_en: 'hop count for routing', note_de: 'Hop-Zähler für Routing' },
        { name: 'routing_mode', note_en: 'default/explicit/none', note_de: 'standard/explicit/keine' },
        { name: 'client_message_id', note_en: 'idempotent post identifier', note_de: 'Idempotenter Post-Identifier' },
        { name: 'status', note_en: 'visible/edited/deleted/cancelled', note_de: 'sichtbar/bearbeitet/gelöscht/storniert' },
        { name: 'edited_at', note_en: 'last edit time', note_de: 'Letzte Bearbeitungszeit' },
        { name: 'deleted_at', note_en: 'deletion time', note_de: 'Löschzeit' }
      ],
      accent: '#f0883e'
    },
    {
      name_en: 'Mention', name_de: 'Erwähnung',
      fields: [
        { name: 'message_id', note_en: 'foreign key to Message', note_de: 'Fremdschlüssel zu Nachricht' },
        { name: 'participant_id', note_en: 'mentioned participant', note_de: 'Erwähnter Teilnehmer' },
        { name: 'mention_kind', note_en: 'explicit/default/reply/handoff', note_de: 'explizit/default/Antwort/Übergabe' }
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
        { name: 'turn_budget_total', note_en: 'total turn budget', note_de: 'gesamtes Zugbudget' },
        { name: 'turns_used', note_en: 'turns used so far', note_de: 'verbrauchte Züge' },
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
        { name: 'state', note_en: 'pending/leased/completed/passed/failed/cancelled/expired', note_de: 'wartend/verliehen/erledigt/gepasst/fehlgeschlagen/abgebrochen/abläuft' },
        { name: 'pass_allowed', note_en: 'whether PASS is allowed', note_de: 'ob PASS erlaubt ist' },
        { name: 'idempotency_key', note_en: 'deduplication key', note_de: 'Entduplizierungsschlüssel' },
        { name: 'lease_owner', note_en: 'who leased this delivery', note_de: 'wer dieses Lease besitzt' },
        { name: 'lease_expires_at', note_en: 'lease expiry time', note_de: 'Lease-Ablaufzeit' },
        { name: 'attempts', note_en: 'retry attempt count', note_de: 'Wiederholungsanzahl' },
        { name: 'available_at', note_en: 'when delivery became available', note_de: 'wann die Zustellung verfügbar wurde' },
        { name: 'acked_at', note_en: 'when delivery was acknowledged', note_de: 'wann die Zustellung bestätigt wurde' },
        { name: 'result_message_id', note_en: 'result message ID (zero or one)', note_de: 'Ergebnisnachrichten-ID (null oder eins)' },
        { name: 'last_error', note_en: 'last error string if failed', note_de: 'letzter Fehler-String wenn fehlgeschlagen' },
        { name: 'created_at', note_en: 'creation time', note_de: 'Erstellungszeit' },
        { name: 'updated_at', note_en: 'last update time', note_de: 'Letzte Aktualisierungszeit' }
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
        { name: 'participant_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'created_at', note_en: 'session start', note_de: 'Sitzungsbeginn' },
        { name: 'expires_at', note_en: 'expiry time', note_de: 'Ablaufzeit' },
        { name: 'last_seen_at', note_en: 'last seen timestamp', note_de: 'Zuletzt gesehen-Zeitstempel' },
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
        { name: 'current_delivery_id', note_en: 'current leased delivery', note_de: 'aktuelle verliehene Zustellung' },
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
        { name: 'approved_by', note_en: 'approving participant', note_de: 'genehmigender Teilnehmer' }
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
        { name: 'created_at', note_en: 'log time', note_de: 'Protokollzeit' }
      ],
      accent: '#bc8cff'
    }
  ];

  type MarkType = 'one' | 'many' | 'zero-or-one';
  type LabelAnchor = 'start' | 'middle' | 'end';
  interface LabelPos { x: number; y: number; anchor: LabelAnchor }
  interface LineLabel extends LabelPos { en: string; de: string }
  interface Relation {
    from_en: string; from_de: string; to_en: string; to_de: string;
    from_card: string; to_card: string;
    label_en: string; label_de: string;
    note_en: string; note_de: string;
    path: [number, number][];
    fromMark: MarkType; toMark: MarkType;
    fromLabel: LabelPos; toLabel: LabelPos;
    lineLabel?: LineLabel;
  }

  // Box centres in the 1580×980 diagram. Each box is 150×52.
  const ER_POSITIONS: Record<string, { x: number; y: number }> = {
    'Room': { x: 170, y: 120 },
    'RoomParticipant': { x: 780, y: 120 },
    'Participant': { x: 1390, y: 120 },
    'Message': { x: 170, y: 320 },
    'Round': { x: 780, y: 320 },
    'Delivery': { x: 1390, y: 320 },
    'Mention': { x: 170, y: 520 },
    'Session': { x: 780, y: 520 },
    'API token': { x: 1390, y: 520 },
    'Presence': { x: 170, y: 720 },
    'Summary': { x: 780, y: 720 },
    'Pinned item': { x: 1390, y: 720 },
    'Event': { x: 470, y: 890 },
    'Audit log': { x: 1090, y: 890 }
  };

  // Every path is orthogonal and runs through the gaps between boxes.
  // Path order: from box edge -> ... -> to box edge.
  const RELATIONS: Relation[] = [
    {
      from_en: 'Room', from_de: 'Raum', to_en: 'Message', to_de: 'Nachricht',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'messages.room_id', note_de: 'messages.room_id',
      path: [[140, 146], [140, 294]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 150, y: 164, anchor: 'start' },
      toLabel: { x: 150, y: 272, anchor: 'start' }
    },
    {
      from_en: 'Room', from_de: 'Raum', to_en: 'Round', to_de: 'Runde',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'rounds.room_id', note_de: 'rounds.room_id',
      path: [[190, 146], [190, 230], [735, 230], [735, 294]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 200, y: 172, anchor: 'start' },
      toLabel: { x: 745, y: 284, anchor: 'start' }
    },
    {
      from_en: 'Room', from_de: 'Raum', to_en: 'RoomParticipant', to_de: 'Raumteilnehmer',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'room_participants.room_id', note_de: 'room_participants.room_id',
      path: [[245, 120], [705, 120]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 250, y: 106, anchor: 'start' },
      toLabel: { x: 688, y: 106, anchor: 'end' }
    },
    {
      from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'RoomParticipant', to_de: 'Raumteilnehmer',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'room_participants.participant_id', note_de: 'room_participants.participant_id',
      path: [[1315, 120], [855, 120]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 1310, y: 106, anchor: 'end' },
      toLabel: { x: 872, y: 106, anchor: 'start' }
    },
    {
      from_en: 'Room', from_de: 'Raum', to_en: 'Event', to_de: 'Ereignis',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'events.room_id', note_de: 'events.room_id',
      path: [[95, 120], [45, 120], [45, 820], [470, 820], [470, 864]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 82, y: 108, anchor: 'end' },
      toLabel: { x: 480, y: 852, anchor: 'start' }
    },
    {
      from_en: 'Room', from_de: 'Raum', to_en: 'Summary', to_de: 'Zusammenfassung',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'summaries.room_id', note_de: 'summaries.room_id',
      path: [[160, 146], [160, 255], [655, 255], [655, 720], [705, 720]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 170, y: 178, anchor: 'start' },
      toLabel: { x: 686, y: 708, anchor: 'end' }
    },
    {
      from_en: 'Room', from_de: 'Raum', to_en: 'Pinned item', to_de: 'Angeheftetes Element',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'pinned_items.room_id', note_de: 'pinned_items.room_id',
      path: [[120, 94], [120, 44], [1250, 44], [1250, 668], [1390, 668], [1390, 694]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 130, y: 80, anchor: 'start' },
      toLabel: { x: 1400, y: 678, anchor: 'start' }
    },
    {
      from_en: 'Round', from_de: 'Runde', to_en: 'Delivery', to_de: 'Zustellung',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'deliveries.round_id', note_de: 'deliveries.round_id',
      path: [[855, 320], [1315, 320]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 870, y: 336, anchor: 'start' },
      toLabel: { x: 1296, y: 336, anchor: 'end' }
    },
    {
      from_en: 'Message', from_de: 'Nachricht', to_en: 'Mention', to_de: 'Erwähnung',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'message_mentions.message_id', note_de: 'message_mentions.message_id',
      path: [[170, 346], [170, 494]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 180, y: 366, anchor: 'start' },
      toLabel: { x: 180, y: 470, anchor: 'start' }
    },
    {
      from_en: 'Message', from_de: 'Nachricht', to_en: 'Delivery', to_de: 'Zustellung',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'triggering message — deliveries.message_id', note_de: 'auslösende Nachricht — deliveries.message_id',
      path: [[245, 302], [310, 302], [310, 170], [1225, 170], [1225, 302], [1315, 302]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 258, y: 292, anchor: 'start' },
      toLabel: { x: 1296, y: 288, anchor: 'end' },
      lineLabel: { x: 500, y: 162, anchor: 'middle', en: 'triggering message', de: 'auslösende Nachricht' }
    },
    {
      from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Delivery', to_de: 'Zustellung',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'deliveries.recipient_id', note_de: 'deliveries.recipient_id',
      path: [[1390, 146], [1390, 294]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 1400, y: 166, anchor: 'start' },
      toLabel: { x: 1400, y: 282, anchor: 'start' }
    },
    {
      from_en: 'Delivery', from_de: 'Zustellung', to_en: 'Message', to_de: 'Nachricht',
      from_card: '1', to_card: '0..1', label_en: '1 : 0..1', label_de: '1 : 0..1',
      note_en: 'one delivery may produce zero or one result message — deliveries.result_message_id',
      note_de: 'eine Zustellung kann null oder eine Ergebnisnachricht erzeugen — deliveries.result_message_id',
      path: [[1315, 338], [1200, 338], [1200, 195], [335, 195], [335, 338], [245, 338]],
      fromMark: 'one', toMark: 'zero-or-one',
      fromLabel: { x: 1302, y: 360, anchor: 'end' },
      toLabel: { x: 278, y: 360, anchor: 'start' },
      lineLabel: { x: 500, y: 214, anchor: 'middle', en: 'result message', de: 'Ergebnisnachricht' }
    },
    {
      from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Session', to_de: 'Sitzung',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'sessions.participant_id', note_de: 'sessions.participant_id',
      path: [[1330, 94], [1330, 68], [1500, 68], [1500, 420], [810, 420], [810, 494]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 1340, y: 82, anchor: 'start' },
      toLabel: { x: 820, y: 470, anchor: 'start' }
    },
    {
      from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'API token', to_de: 'API-Token',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'api_tokens.participant_id', note_de: 'api_tokens.participant_id',
      path: [[1410, 94], [1410, 50], [1540, 50], [1540, 520], [1465, 520]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 1420, y: 82, anchor: 'start' },
      toLabel: { x: 1484, y: 512, anchor: 'start' }
    },
    {
      from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Presence', to_de: 'Präsenz',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'presence.participant_id, bridge_id', note_de: 'presence.participant_id, bridge_id',
      path: [[1365, 94], [1365, 30], [25, 30], [25, 720], [95, 720]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 1375, y: 82, anchor: 'start' },
      toLabel: { x: 80, y: 704, anchor: 'end' }
    },
    {
      from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Message', to_de: 'Nachricht',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'messages.author_id', note_de: 'messages.author_id',
      path: [[1440, 94], [1440, 16], [280, 16], [280, 250], [210, 250], [210, 294]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 1450, y: 82, anchor: 'start' },
      toLabel: { x: 220, y: 280, anchor: 'start' }
    },
    {
      from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Audit log', to_de: 'Audit-Protokoll',
      from_card: '1', to_card: 'N', label_en: '1 : N', label_de: '1 : N',
      note_en: 'audit_logs.actor_id', note_de: 'audit_logs.actor_id',
      path: [[1465, 120], [1560, 120], [1560, 800], [1090, 800], [1090, 864]],
      fromMark: 'one', toMark: 'many',
      fromLabel: { x: 1480, y: 108, anchor: 'start' },
      toLabel: { x: 1100, y: 852, anchor: 'start' }
    }
  ];

  function outward(a: [number, number], b: [number, number]): [number, number] {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len];
  }

  interface EndMark {
    lines: [number, number, number, number][];
    circle?: { cx: number; cy: number; r: number };
  }

  // Crow's-foot marks sit just outside the box edge, pointing outward along the path.
  function markGeometry(x: number, y: number, ox: number, oy: number, type: MarkType): EndMark {
    const px = -oy;
    const py = ox;
    const line = (d1: number, s1: number, d2: number, s2: number): [number, number, number, number] => [
      x + ox * d1 + px * s1, y + oy * d1 + py * s1,
      x + ox * d2 + px * s2, y + oy * d2 + py * s2
    ];
    if (type === 'one') {
      return { lines: [line(8, -8, 8, 8)] };
    }
    if (type === 'zero-or-one') {
      return {
        circle: { cx: x + ox * 12, cy: y + oy * 12, r: 4 },
        lines: [line(23, -8, 23, 8)]
      };
    }
    const apexX = x + ox * 15;
    const apexY = y + oy * 15;
    return {
      lines: [
        [apexX, apexY, x + ox * 2 - px * 8, y + oy * 2 - py * 8],
        [apexX, apexY, x + ox * 2, y + oy * 2],
        [apexX, apexY, x + ox * 2 + px * 8, y + oy * 2 + py * 8]
      ]
    };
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

  <!-- ER diagram with orthogonal connector paths -->
  <div class="mt-8">
    <h3 class="mb-4 text-lg font-semibold text-[var(--text)]">{de ? 'Entitäts-Beziehungsdiagramm' : 'Entity-Relationship diagram'}</h3>
    <div class="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
      <svg viewBox="0 0 1580 980" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={de ? 'Entitäts-Beziehungsdiagramm' : 'Entity-Relationship diagram'}>
        <!-- Relationship paths -->
        {#each RELATIONS as rel (rel.from_en + '->' + rel.to_en + ':' + rel.note_en)}
          {@const last = rel.path.length - 1}
          {@const u0 = outward(rel.path[0], rel.path[1])}
          {@const u1 = outward(rel.path[last], rel.path[last - 1])}
          {@const fromMark = markGeometry(rel.path[0][0], rel.path[0][1], u0[0], u0[1], rel.fromMark)}
          {@const toMark = markGeometry(rel.path[last][0], rel.path[last][1], u1[0], u1[1], rel.toMark)}
          <polyline
            points={rel.path.map(p => `${p[0]},${p[1]}`).join(' ')}
            fill="none" stroke="#58a6ff" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"
          />
          {#each fromMark.lines as l}
            <line x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke="#58a6ff" stroke-width="1.6" stroke-linecap="round" />
          {/each}
          {#if fromMark.circle}
            <circle cx={fromMark.circle.cx} cy={fromMark.circle.cy} r={fromMark.circle.r} fill="none" stroke="#58a6ff" stroke-width="1.6" />
          {/if}
          {#each toMark.lines as l}
            <line x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke="#58a6ff" stroke-width="1.6" stroke-linecap="round" />
          {/each}
          {#if toMark.circle}
            <circle cx={toMark.circle.cx} cy={toMark.circle.cy} r={toMark.circle.r} fill="none" stroke="#58a6ff" stroke-width="1.6" />
          {/if}
          <text x={rel.fromLabel.x} y={rel.fromLabel.y} font-size="11" fill="#58a6ff" font-weight="bold" text-anchor={rel.fromLabel.anchor}>{rel.from_card}</text>
          <text x={rel.toLabel.x} y={rel.toLabel.y} font-size="11" fill="#58a6ff" font-weight="bold" text-anchor={rel.toLabel.anchor}>{rel.to_card}</text>
          {#if rel.lineLabel}
            <text x={rel.lineLabel.x} y={rel.lineLabel.y} font-size="10" fill="#8b949e" font-style="italic" text-anchor={rel.lineLabel.anchor}>{de ? rel.lineLabel.de : rel.lineLabel.en}</text>
          {/if}
        {/each}

        <!-- Entity boxes -->
        {#each ENTITIES as entity (entity.name_en)}
          {@const pos = ER_POSITIONS[entity.name_en]}
          {#if pos}
            <g>
              <rect
                x={pos.x - 75} y={pos.y - 26}
                width="150" height="52"
                rx="6" ry="6"
                fill="var(--card, #161b22)" stroke={entity.accent} stroke-width="2"
              />
              <text
                x={pos.x} y={pos.y + 4}
                font-size="11.5" fill="var(--text, #e6edf3)" font-weight="bold"
                text-anchor="middle"
              >{de ? entity.name_de : entity.name_en}</text>
            </g>
          {/if}
        {/each}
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
          {#each RELATIONS as rel (rel.from_en + '->' + rel.to_en + ':' + rel.note_en)}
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
