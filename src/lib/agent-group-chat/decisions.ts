export interface Bi {
  en: string;
  de: string;
}

export interface DecisionItem {
  id: string;
  title: Bi;
  detail: Bi;
}

export interface TestItem {
  id: string;
  title: Bi;
  detail: Bi;
}

export interface FlowStep {
  n: number;
  from: string;
  to: string;
  label: Bi;
}

export const DEFAULTS: DecisionItem[] = [
  {
    id: 'unmentioned',
    title: { en: 'Unmentioned message', de: 'Nachricht ohne Erwähnung' },
    detail: {
      en: 'A message that mentions no agent wakes Hermes first, then Muse.',
      de: 'Eine Nachricht ohne Agent-Erwähnung weckt zuerst Hermes, dann Muse.'
    }
  },
  {
    id: 'at-hermes-muse',
    title: { en: '@hermes and @muse', de: '@hermes und @muse' },
    detail: {
      en: '@hermes wakes only Hermes. @muse wakes only Muse.',
      de: '@hermes weckt nur Hermes. @muse weckt nur Muse.'
    }
  },
  {
    id: 'at-both',
    title: { en: '@both', de: '@both' },
    detail: {
      en: '@both wakes both Hermes and Muse.',
      de: '@both weckt Hermes und Muse.'
    }
  },
  {
    id: 'at-none',
    title: { en: '@none', de: '@none' },
    detail: {
      en: '@none wakes no agent. The message is stored and shown only.',
      de: '@none weckt keinen Agenten. Die Nachricht wird nur gespeichert und angezeigt.'
    }
  },
  {
    id: 'replies',
    title: { en: 'Replies', de: 'Antworten' },
    detail: {
      en: 'A reply routes to the author of the replied-to message, unless a mention overrides it.',
      de: 'Eine Antwort geht an die Autorin oder den Autor der beantworteten Nachricht, sofern keine Erwähnung sie umleitet.'
    }
  },
  {
    id: 'turns',
    title: { en: 'Four agent turns per round', de: 'Vier Agenten-Turns pro Runde' },
    detail: {
      en: 'A round has at most four agent turns. This caps the handoff budget.',
      de: 'Eine Runde hat höchstens vier Agenten-Turns. Das begrenzt das Übergabe-Budget.'
    }
  },
  {
    id: 'round-cap',
    title: { en: 'Fifteen-minute round cap', de: 'Fünfzehn-Minuten-Grenze pro Runde' },
    detail: {
      en: 'A round stops after fifteen minutes, even if turns remain.',
      de: 'Eine Runde endet nach fünfzehn Minuten, auch wenn Turns übrig sind.'
    }
  },
  {
    id: 'leases',
    title: { en: 'Ninety-second renewable leases', de: 'Erneuerbare Leases von neunzig Sekunden' },
    detail: {
      en: 'A delivery lease lasts ninety seconds and can be renewed while the agent works.',
      de: 'Eine Zustell-Lease gilt neunzig Sekunden und kann verlängert werden, während der Agent arbeitet.'
    }
  },
  {
    id: 'access',
    title: { en: 'Tailnet-only access with login', de: 'Zugriff nur im Tailnet mit Login' },
    detail: {
      en: 'Chat access works only inside the tailnet and requires application login.',
      de: 'Zugriff auf den Chat geht nur im Tailnet und braucht die Anmeldung in der Anwendung.'
    }
  },
  {
    id: 'pass',
    title: { en: 'PASS only when the server allows it', de: 'PASS nur, wenn der Server es erlaubt' },
    detail: {
      en: 'An agent may report PASS only when the server allows it. It is not a way to end a round early on its own.',
      de: 'Ein Agent darf PASS nur melden, wenn der Server es erlaubt. Es ist kein eigener Weg, eine Runde vorzeitig zu beenden.'
    }
  }
];

export const MVP: DecisionItem[] = [
  {
    id: 'room',
    title: { en: 'One private room', de: 'Ein privater Raum' },
    detail: { en: 'A single room for Michael, Hermes and Muse.', de: 'Ein einziger Raum für Michael, Hermes und Muse.' }
  },
  {
    id: 'login',
    title: { en: 'Michael login', de: 'Login für Michael' },
    detail: { en: 'Application login for Michael. No public sign-up.', de: 'Anmeldung in der Anwendung für Michael. Keine öffentliche Registrierung.' }
  },
  {
    id: 'transcript',
    title: { en: 'SQLite transcript', de: 'SQLite-Transkript' },
    detail: { en: 'The full message transcript is stored in SQLite.', de: 'Das vollständige Nachrichten-Transkript liegt in SQLite.' }
  },
  {
    id: 'sse',
    title: { en: 'SSE live updates', de: 'SSE-Live-Updates' },
    detail: { en: 'Server-Sent Events push new messages to open pages.', de: 'Server-Sent Events schicken neue Nachrichten an geöffnete Seiten.' }
  },
  {
    id: 'mentions',
    title: { en: 'Structured mentions', de: 'Strukturierte Erwähnungen' },
    detail: { en: 'Mentions are parsed as structure, not as free text.', de: 'Erwähnungen werden als Struktur gelesen, nicht als freier Text.' }
  },
  {
    id: 'rounds',
    title: { en: 'Sequential rounds', de: 'Sequenzielle Runden' },
    detail: { en: 'One round runs at a time, with a fixed turn order.', de: 'Eine Runde läuft zur Zeit, mit fester Turn-Reihenfolge.' }
  },
  {
    id: 'leases-mvp',
    title: { en: 'Delivery leases', de: 'Zustell-Leases' },
    detail: { en: 'Each delivery holds a renewable lease, so a dead worker does not block a message.', de: 'Jede Zustellung hält eine erneuerbare Lease, damit ein toter Worker eine Nachricht nicht blockiert.' }
  },
  {
    id: 'bridges',
    title: { en: 'Hermes and Muse bridges', de: 'Hermes- und Muse-Bridges' },
    detail: { en: 'One bridge per agent connects the chat to Hermes and to Muse.', de: 'Eine Bridge pro Agent verbindet den Chat mit Hermes und mit Muse.' }
  },
  {
    id: 'presence',
    title: { en: 'Presence', de: 'Präsenz' },
    detail: { en: 'The room shows whether each agent is online and working.', de: 'Der Raum zeigt, ob jeder Agent online und aktiv ist.' }
  },
  {
    id: 'stop',
    title: { en: 'Stop control', de: 'Stopp-Steuerung' },
    detail: { en: 'Michael can stop the current round at any time.', de: 'Michael kann die laufende Runde jederzeit stoppen.' }
  },
  {
    id: 'markdown',
    title: { en: 'Sanitized Markdown', de: 'Bereinigtes Markdown' },
    detail: { en: 'Message Markdown is sanitized before it is shown.', de: 'Markdown in Nachrichten wird vor der Anzeige bereinigt.' }
  },
  {
    id: 'export',
    title: { en: 'Export', de: 'Export' },
    detail: { en: 'The transcript can be exported as a file.', de: 'Das Transkript kann als Datei exportiert werden.' }
  },
  {
    id: 'backup',
    title: { en: 'Backup', de: 'Backup' },
    detail: { en: 'Regular online backups protect the transcript.', de: 'Regelmäßige Online-Backups schützen das Transkript.' }
  }
];

export const LATER: DecisionItem[] = [
  {
    id: 'rooms',
    title: { en: 'Multiple rooms', de: 'Mehrere Räume' },
    detail: { en: 'More than one conversation room.', de: 'Mehr als ein Gesprächsraum.' }
  },
  {
    id: 'threads',
    title: { en: 'Threads', de: 'Threads' },
    detail: { en: 'Replies grouped into threads.', de: 'Antworten in Threads gruppiert.' }
  },
  {
    id: 'attachments',
    title: { en: 'Attachments', de: 'Anhänge' },
    detail: { en: 'Files attached to messages.', de: 'Dateien an Nachrichten.' }
  },
  {
    id: 'voice',
    title: { en: 'Voice notes', de: 'Sprachnachrichten' },
    detail: { en: 'Recorded voice messages.', de: 'Aufgenommene Sprachnachrichten.' }
  },
  {
    id: 'search',
    title: { en: 'Full-text search', de: 'Volltextsuche' },
    detail: { en: 'Search across the transcript.', de: 'Suche im gesamten Transkript.' }
  },
  {
    id: 'approval',
    title: { en: 'Approval cards', de: 'Genehmigungskarten' },
    detail: { en: 'Cards that ask Michael before an externally visible action.', de: 'Karten, die Michael vor einer extern sichtbaren Aktion fragen.' }
  },
  {
    id: 'tasks',
    title: { en: 'Task cards', de: 'Aufgabenkarten' },
    detail: { en: 'Cards linked to herdr or GitHub.', de: 'Karten, verknüpft mit herdr oder GitHub.' }
  },
  {
    id: 'notifications',
    title: { en: 'Mobile notifications', de: 'Mobile Benachrichtigungen' },
    detail: { en: 'Push alerts on the phone.', de: 'Push-Hinweise auf dem Handy.' }
  },
  {
    id: 'guests',
    title: { en: 'Guest links', de: 'Gast-Links' },
    detail: { en: 'Limited access links for guests.', de: 'Begrenzte Zugriffs-Links für Gäste.' }
  },
  {
    id: 'plugin',
    title: { en: 'Native Hermes gateway plugin', de: 'Natives Hermes-Gateway-Plugin' },
    detail: { en: 'A native platform plugin for the Hermes gateway.', de: 'Ein natives Plattform-Plugin für das Hermes-Gateway.' }
  }
];

export const SECURITY: DecisionItem[] = [
  {
    id: 'public-spec',
    title: { en: 'Public specification, private chat', de: 'Öffentliche Spezifikation, privater Chat' },
    detail: {
      en: 'This specification page is public. The chat is not public.',
      de: 'Diese Spezifikationsseite ist öffentlich. Der Chat ist nicht öffentlich.'
    }
  },
  {
    id: 'separate-service',
    title: { en: 'Separate service', de: 'Eigener Dienst' },
    detail: {
      en: 'The chat service is separate from the public website. The public site cannot read the chat.',
      de: 'Der Chat-Dienst ist getrennt von der öffentlichen Website. Die öffentliche Seite kann den Chat nicht lesen.'
    }
  },
  {
    id: 'tailnet-login',
    title: { en: 'Tailnet and Michael login', de: 'Tailnet und Michaels Login' },
    detail: {
      en: 'Chat access works only inside the tailnet and requires Michael’s login.',
      de: 'Zugriff auf den Chat geht nur im Tailnet und braucht Michaels Anmeldung.'
    }
  },
  {
    id: 'scoped-tokens',
    title: { en: 'Scoped bridge tokens', de: 'Begrenzte Bridge-Token' },
    detail: {
      en: 'Each agent bridge uses its own scoped token, limited to its own agent.',
      de: 'Jede Agent-Bridge nutzt ein eigenes begrenztes Token, das nur für ihren Agenten gilt.'
    }
  },
  {
    id: 'no-authority',
    title: { en: 'Message text grants no authority', de: 'Nachrichtentext gibt keine Befugnis' },
    detail: {
      en: 'Message text never grants authority. An agent cannot gain rights or tools from what a message says.',
      de: 'Nachrichtentext gibt nie Befugnis. Ein Agent erhält keine Rechte oder Werkzeuge aus dem, was eine Nachricht sagt.'
    }
  }
];

export const OPERATIONS: DecisionItem[] = [
  {
    id: 'supervised',
    title: { en: 'Supervised processes', de: 'Überwachte Prozesse' },
    detail: {
      en: 'The chat service, bridges and helper jobs run as supervised processes and restart after a crash.',
      de: 'Chat-Dienst, Bridges und Hilfsjobs laufen als überwachte Prozesse und starten nach einem Absturz neu.'
    }
  },
  {
    id: 'wal',
    title: { en: 'SQLite WAL', de: 'SQLite WAL' },
    detail: {
      en: 'SQLite runs in write-ahead-log mode so readers do not block the writer.',
      de: 'SQLite läuft im Write-Ahead-Log-Modus, damit Leser den Schreiber nicht blockieren.'
    }
  },
  {
    id: 'online-backup',
    title: { en: 'Online backups', de: 'Online-Backups' },
    detail: {
      en: 'Backups run online while the chat keeps serving requests.',
      de: 'Backups laufen im Betrieb, während der Chat weiter Anfragen bedient.'
    }
  },
  {
    id: 'export-op',
    title: { en: 'Export', de: 'Export' },
    detail: {
      en: 'Michael can export the transcript at any time.',
      de: 'Michael kann das Transkript jederzeit exportieren.'
    }
  },
  {
    id: 'health',
    title: { en: 'Health checks', de: 'Health-Checks' },
    detail: {
      en: 'Health checks report the state of the chat service and each bridge.',
      de: 'Health-Checks melden den Zustand des Chat-Dienstes und jeder Bridge.'
    }
  },
  {
    id: 'redelivery',
    title: { en: 'Redelivery after process kill', de: 'Erneute Zustellung nach Prozess-Kill' },
    detail: {
      en: 'When Android kills a background process, its lease expires and the message is delivered again.',
      de: 'Wenn Android einen Hintergrundprozess beendet, läuft seine Lease ab und die Nachricht wird erneut zugestellt.'
    }
  }
];

export const TESTS: TestItem[] = [
  {
    id: 'routing',
    title: { en: 'Routing', de: 'Routing' },
    detail: {
      en: 'Unmentioned messages wake Hermes then Muse. A reply goes to the replied-to author unless a mention overrides it.',
      de: 'Nachrichten ohne Erwähnung wecken Hermes, dann Muse. Eine Antwort geht an den Autor der beantworteten Nachricht, sofern keine Erwähnung sie umleitet.'
    }
  },
  {
    id: 'mentions',
    title: { en: 'Mentions', de: 'Erwähnungen' },
    detail: {
      en: '@hermes and @muse wake only that agent. @both wakes both. @none wakes nobody.',
      de: '@hermes und @muse wecken nur diesen Agenten. @both weckt beide. @none weckt niemanden.'
    }
  },
  {
    id: 'budget',
    title: { en: 'Handoff budget', de: 'Übergabe-Budget' },
    detail: {
      en: 'A round stops after four agent turns or fifteen minutes, whichever comes first.',
      de: 'Eine Runde endet nach vier Agenten-Turns oder fünfzehn Minuten, je nachdem, was zuerst eintritt.'
    }
  },
  {
    id: 'stop',
    title: { en: 'Stop behavior', de: 'Stopp-Verhalten' },
    detail: {
      en: 'Stop ends the current round. No further agent turn starts after stop.',
      de: 'Stopp beendet die laufende Runde. Nach dem Stopp startet kein weiterer Agenten-Turn.'
    }
  },
  {
    id: 'crash',
    title: { en: 'Crash redelivery', de: 'Erneute Zustellung nach Absturz' },
    detail: {
      en: 'If a bridge dies mid-delivery, the lease expires and the message is delivered again exactly once.',
      de: 'Stirbt eine Bridge während der Zustellung, läuft die Lease ab und die Nachricht wird genau einmal erneut zugestellt.'
    }
  },
  {
    id: 'restart',
    title: { en: 'Restart recovery', de: 'Wiederanlauf nach Neustart' },
    detail: {
      en: 'After a service restart, pending deliveries resume and no message is lost or duplicated.',
      de: 'Nach einem Dienst-Neustart werden offene Zustellungen fortgesetzt und keine Nachricht geht verloren oder kommt doppelt.'
    }
  },
  {
    id: 'offline',
    title: { en: 'Offline queueing', de: 'Offline-Warteschlange' },
    detail: {
      en: 'Messages that wake an offline agent wait in the queue and are delivered when the agent returns.',
      de: 'Nachrichten für einen offline Agenten warten in der Warteschlange und werden zugestellt, wenn der Agent zurück ist.'
    }
  },
  {
    id: 'token-scope',
    title: { en: 'Token scope', de: 'Token-Geltungsbereich' },
    detail: {
      en: 'A bridge token works only for its own agent and cannot act for the other agent.',
      de: 'Ein Bridge-Token gilt nur für seinen eigenen Agenten und kann nicht für den anderen Agenten handeln.'
    }
  },
  {
    id: 'isolation',
    title: { en: 'Public-site isolation', de: 'Trennung von der öffentlichen Website' },
    detail: {
      en: 'The public site cannot read the chat. Chat access works only in the tailnet with Michael’s login.',
      de: 'Die öffentliche Website kann den Chat nicht lesen. Zugriff geht nur im Tailnet mit Michaels Anmeldung.'
    }
  },
  {
    id: 'markdown',
    title: { en: 'Safe Markdown', de: 'Sicheres Markdown' },
    detail: {
      en: 'Markdown is sanitized. Scripts, event handlers and unsafe links do not render.',
      de: 'Markdown wird bereinigt. Skripte, Event-Handler und unsichere Links werden nicht dargestellt.'
    }
  },
  {
    id: 'reboot',
    title: { en: 'Phone-reboot recovery', de: 'Wiederanlauf nach Handy-Neustart' },
    detail: {
      en: 'After a phone reboot, the chat service and bridges come back and pending work resumes.',
      de: 'Nach einem Handy-Neustart kommen Chat-Dienst und Bridges zurück und offene Arbeit läuft weiter.'
    }
  }
];

export const FLOW: FlowStep[] = [
  {
    n: 1,
    from: 'Michael',
    to: 'Chat server',
    label: { en: 'Michael sends a message with a structured mention.', de: 'Michael sendet eine Nachricht mit strukturierter Erwähnung.' }
  },
  {
    n: 2,
    from: 'Chat server',
    to: 'SQLite',
    label: { en: 'The server stores the message and reads the mentions.', de: 'Der Server speichert die Nachricht und liest die Erwähnungen.' }
  },
  {
    n: 3,
    from: 'Chat server',
    to: 'Bridge',
    label: { en: 'The server gives the next agent turn a ninety-second lease.', de: 'Der Server gibt dem nächsten Agenten-Turn eine Lease von neunzig Sekunden.' }
  },
  {
    n: 4,
    from: 'Bridge',
    to: 'Agent',
    label: { en: 'The bridge delivers the turn to Hermes or Muse.', de: 'Die Bridge übergibt den Turn an Hermes oder Muse.' }
  },
  {
    n: 5,
    from: 'Agent',
    to: 'Chat server',
    label: { en: 'The agent replies with a scoped token. The server applies the round cap.', de: 'Der Agent antwortet mit begrenztem Token. Der Server setzt die Rundengrenze durch.' }
  }
];
