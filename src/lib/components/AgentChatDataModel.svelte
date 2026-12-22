<script lang="ts">
  let { lang = 'en' }: { lang?: string } = $props();
  const de = $derived(lang === 'de');

  interface Entity {
    name_en: string;
    name_de: string;
    fields: { name: string; note_en?: string; note_de?: string }[];
    accent: string;
  }

  const ENTITIES: Entity[] = [
    {
      name_en: 'Room', name_de: 'Raum',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'name', note_en: 'room name', note_de: 'Raumname' },
        { name: 'created_at', note_en: 'creation time', note_de: 'Erstellungszeit' }
      ],
      accent: '#58a6ff'
    },
    {
      name_en: 'Participant', name_de: 'Teilnehmer',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'name', note_en: 'display name', note_de: 'Anzeigename' },
        { name: 'role', note_en: 'human or agent', note_de: 'Mensch oder Agent' },
        { name: 'kind', note_en: 'agent type', note_de: 'Agententyp' }
      ],
      accent: '#3fb950'
    },
    {
      name_en: 'Message', name_de: 'Nachricht',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'participant_id', note_en: 'author', note_de: 'Autor' },
        { name: 'content', note_en: 'message body', note_de: 'Nachrichtentext' },
        { name: 'created_at', note_en: 'append time', note_de: 'Anhängezeit' },
        { name: 'revision_of', note_en: 'prior message id', note_de: 'Vorherige Nachrichten-ID' }
      ],
      accent: '#f0883e'
    },
    {
      name_en: 'Mention', name_de: 'Erwähnung',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'message_id', note_en: 'foreign key to Message', note_de: 'Fremdschlüssel zu Nachricht' },
        { name: 'participant_id', note_en: 'mentioned participant', note_de: 'Erwähnter Teilnehmer' },
        { name: 'kind', note_en: 'direct or all', note_de: 'Direkt oder alle' }
      ],
      accent: '#bc8cff'
    },
    {
      name_en: 'Round', name_de: 'Runde',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'started_at', note_en: 'start time', note_de: 'Startzeit' },
        { name: 'status', note_en: 'open or closed', note_de: 'Offen oder geschlossen' }
      ],
      accent: '#58a6ff'
    },
    {
      name_en: 'Delivery', name_de: 'Zustellung',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'round_id', note_en: 'foreign key to Round', note_de: 'Fremdschlüssel zu Runde' },
        { name: 'message_id', note_en: 'triggering message', note_de: 'Auslösende Nachricht' },
        { name: 'recipient_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'status', note_en: 'pending, leased, done', note_de: 'Ausstehend, verliehen, erledigt' },
        { name: 'lease_expires_at', note_en: 'lease deadline', note_de: 'Lease-Frist' },
        { name: 'idempotency_key', note_en: 'deduplication key', note_de: 'Entduplizierungsschlüssel' }
      ],
      accent: '#f0883e'
    },
    {
      name_en: 'Event', name_de: 'Ereignis',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'type', note_en: 'event type', note_de: 'Ereignistyp' },
        { name: 'payload', note_en: 'event data', note_de: 'Ereignisdaten' },
        { name: 'created_at', note_en: 'event time', note_de: 'Ereigniszeit' }
      ],
      accent: '#bc8cff'
    },
    {
      name_en: 'Session', name_de: 'Sitzung',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'participant_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'token_id', note_en: 'foreign key to API token', note_de: 'Fremdschlüssel zu API-Token' },
        { name: 'created_at', note_en: 'session start', note_de: 'Sitzungsbeginn' }
      ],
      accent: '#3fb950'
    },
    {
      name_en: 'API token', name_de: 'API-Token',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'participant_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'created_at', note_en: 'issue time', note_de: 'Ausstellungszeit' },
        { name: 'expires_at', note_en: 'expiry time', note_de: 'Ablaufzeit' }
      ],
      accent: '#3fb950'
    },
    {
      name_en: 'Presence', name_de: 'Präsenz',
      fields: [
        { name: 'participant_id', note_en: 'foreign key to Participant', note_de: 'Fremdschlüssel zu Teilnehmer' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'status', note_en: 'online or offline', note_de: 'Online oder offline' },
        { name: 'updated_at', note_en: 'last update', note_de: 'Letzte Aktualisierung' }
      ],
      accent: '#bc8cff'
    },
    {
      name_en: 'Summary', name_de: 'Zusammenfassung',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'content', note_en: 'summary text', note_de: 'Zusammenfassungstext' },
        { name: 'created_at', note_en: 'creation time', note_de: 'Erstellungszeit' }
      ],
      accent: '#58a6ff'
    },
    {
      name_en: 'Pinned item', name_de: 'Angeheftetes Element',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'room_id', note_en: 'foreign key to Room', note_de: 'Fremdschlüssel zu Raum' },
        { name: 'message_id', note_en: 'foreign key to Message', note_de: 'Fremdschlüssel zu Nachricht' },
        { name: 'pinned_by', note_en: 'participant who pinned', note_de: 'Teilnehmer, der angeheftet hat' },
        { name: 'pinned_at', note_en: 'pin time', note_de: 'Anheftungszeit' }
      ],
      accent: '#f0883e'
    },
    {
      name_en: 'Audit log', name_de: 'Audit-Protokoll',
      fields: [
        { name: 'id', note_en: 'primary key', note_de: 'Primärschlüssel' },
        { name: 'actor_id', note_en: 'acting participant', note_de: 'Handelnder Teilnehmer' },
        { name: 'action', note_en: 'action taken', note_de: 'Durchgeführte Aktion' },
        { name: 'target', note_en: 'affected entity', note_de: 'Betroffenes Element' },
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
    { from_en: 'Participant', from_de: 'Teilnehmer', to_en: 'Presence', to_de: 'Präsenz', label_en: '1 : 1', label_de: '1 : 1', note_en: 'one participant has one presence per room', note_de: 'ein Teilnehmer hat eine Präsenz pro Raum' },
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
