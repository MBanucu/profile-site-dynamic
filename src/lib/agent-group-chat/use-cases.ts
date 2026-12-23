export interface UseCase {
  n: number;
  title_en: string;
  title_de: string;
  trigger_en: string;
  trigger_de: string;
  routing_en: string;
  routing_de: string;
  outcome_en: string;
  outcome_de: string;
  invariant_en: string;
  invariant_de: string;
}

export const USE_CASES: UseCase[] = [
  {
    n: 1,
    title_en: 'Unmentioned message: Hermes first, Muse second',
    title_de: 'Unmarkierte Nachricht: zuerst Hermes, dann Muse',
    trigger_en: 'Michael posts a message with no @mention and not as a reply.',
    trigger_de: 'Michael sendet eine Nachricht ohne @-Erwähnung und nicht als Antwort.',
    routing_en:
      'The server stores the message and creates two deliveries in order: first Hermes, then Muse. Muse\u2019s delivery includes Hermes\u2019 reply once it exists.',
    routing_de:
      'Der Server speichert die Nachricht und legt zwei Zustellungen in dieser Reihenfolge an: zuerst Hermes, dann Muse. Muses Zustellung enthält Hermes\u2019 Antwort, sobald sie vorliegt.',
    outcome_en:
      'Hermes answers first. Muse then either adds a useful follow-up or posts PASS, which leaves no visible message. At most two agent messages appear, and they never overlap.',
    outcome_de:
      'Hermes antwortet zuerst. Muse ergänzt danach entweder eine nützliche Folgenachricht oder sendet PASS, was keine sichtbare Nachricht hinterlässt. Es erscheinen höchstens zwei Agentennachrichten, und sie überlappen nie.',
    invariant_en:
      'Both agents can contribute, but never in parallel and never twice: one leased delivery at a time (one active lease per delivery), because an unmentioned message creates two deliveries, and Muse never duplicates Hermes.',
    invariant_de:
      'Beide Agenten können beitragen, aber nie parallel und nie doppelt: eine geleastete Zustellung zur gleichen Zeit (eine aktive Lease pro Zustellung), weil eine unmarkierte Nachricht zwei Zustellungen erzeugt, und Muse dupliziert Hermes nie.'
  },
  {
    n: 2,
    title_en: 'Explicit mention: only the named agent wakes',
    title_de: 'Explizite Erwähnung: nur der genannte Agent wird geweckt',
    trigger_en: 'Michael posts \u201c@hermes \u2026\u201d or \u201c@muse \u2026\u201d.',
    trigger_de: 'Michael sendet \u201e@hermes \u2026\u201c oder \u201e@muse \u2026\u201c.',
    routing_en:
      'The server reads the mention and creates a delivery for that agent only; the other agent gets none.',
    routing_de:
      'Der Server liest die Erwähnung und legt eine Zustellung nur für diesen Agenten an; der andere Agent erhält keine.',
    outcome_en: 'Only the named agent answers. It does not pass: PASS is allowed only when the server marks pass_allowed=true (normally the second agent in a both-agents round, or when the question has already been answered); an explicitly mentioned single agent answers unless it is only a note or the request is impossible and needs a short explanation. No second agent message appears.',
    outcome_de: 'Nur der genannte Agent antwortet. Er passt nicht: PASS ist nur erlaubt, wenn der Server pass_allowed=true setzt (normalerweise der zweite Agent in einer Runde mit beiden Agenten oder wenn die Frage bereits beantwortet ist); ein explizit erwähnter einzelner Agent antwortet, es sei denn, es handelt sich nur um eine Notiz oder die Anfrage ist unmöglich und braucht eine kurze Erklärung. Es erscheint keine zweite Agentennachricht.',
    invariant_en:
      'An explicit mention beats the both-agents default; an unmentioned agent is never woken by that message.',
    invariant_de:
      'Eine explizite Erwähnung schlägt die Voreinstellung \u201ebeide Agenten\u201c; ein nicht erwähnter Agent wird durch diese Nachricht nie geweckt.'
  },
  {
    n: 3,
    title_en: 'Reply routing follows the replied-to author',
    title_de: 'Antwort-Routing folgt dem Autor der beantworteten Nachricht',
    trigger_en: 'Michael replies to an agent\u2019s message, with or without a mention.',
    trigger_de: 'Michael antwortet auf eine Nachricht eines Agenten, mit oder ohne Erwähnung.',
    routing_en:
      'By default the server routes the reply to the author of the replied-to message. An explicit @mention overrides that target.',
    routing_de:
      'Standardmäßig leitet der Server die Antwort an den Autor der beantworteten Nachricht. Eine explizite @-Erwähnung überschreibt dieses Ziel.',
    outcome_en: 'Without a mention, the replied-to agent answers. With a mention, the named agent answers instead.',
    outcome_de: 'Ohne Erwähnung antwortet der beantwortete Agent. Mit Erwähnung antwortet stattdessen der genannte Agent.',
    invariant_en:
      'Reply target is server-side state from reply_to; mentions override it; agents never choose their own routing.',
    invariant_de:
      'Das Antwortziel ist serverseitiger Zustand aus reply_to; Erwähnungen überschreiben es; Agenten wählen nie selbst ihr Routing.'
  },
  {
    n: 4,
    title_en: '@none note stored, no agent woken',
    title_de: '@none-Notiz gespeichert, kein Agent geweckt',
    trigger_en: 'Michael posts \u201c@none \u2026\u201d as a note or log entry.',
    trigger_de: 'Michael sendet \u201e@none \u2026\u201c als Notiz oder Protokolleintrag.',
    routing_en: 'The server stores the message and creates no deliveries for Hermes or Muse.',
    routing_de: 'Der Server speichert die Nachricht und legt keine Zustellungen für Hermes oder Muse an.',
    outcome_en: 'The note appears in the transcript. Neither agent replies.',
    outcome_de: 'Die Notiz erscheint im Verlauf. Keiner der Agenten antwortet.',
    invariant_en: '@none creates zero agent deliveries; no agent is woken by it.',
    invariant_de: '@none erzeugt null Agenten-Zustellungen; kein Agent wird dadurch geweckt.'
  },
  {
    n: 5,
    title_en: 'Handoff inside one round, capped at four turns',
    title_de: 'Handoff innerhalb einer Runde, begrenzt auf vier Züge',
    trigger_en: 'Hermes\u2019 reply contains \u201c@muse\u201d during an ongoing round.',
    trigger_de: 'Hermes\u2019 Antwort enthält \u201e@muse\u201c während einer laufenden Runde.',
    routing_en:
      'The server adds Muse as a pending delivery in the same round only when turns_used plus already queued turns is below the budget. The turn is consumed when the delivery completes or passes. Repeated mentions stop at the four-turn budget: when the budget is full the mention is stored but no delivery is created, and the round closes as budget_exhausted after the current work finishes.',
    routing_de:
      'Der Server fügt Muse nur dann als ausstehende Zustellung in derselben Runde hinzu, wenn turns_used plus bereits eingeplante Zustellungen unter dem Budget liegen. Der Zug wird verbraucht, wenn die Zustellung abgeschlossen wird oder PASS gesendet wird. Wiederholte Erwähnungen stoppen beim Vier-Züge-Budget: ist das Budget voll, wird die Erwähnung gespeichert, aber keine Zustellung angelegt, und die Runde schließt nach Abschluss der laufenden Arbeit als budget_exhausted.',
    outcome_en:
      'Muse replies after Hermes, showing the handoff as sequential messages. Further mentions after the fourth turn do not create new deliveries.',
    outcome_de:
      'Muse antwortet nach Hermes, der Handoff zeigt sich als aufeinanderfolgende Nachrichten. Weitere Erwähnungen nach dem vierten Zug erzeugen keine neuen Zustellungen.',
    invariant_en:
      'Handoffs happen only inside the same round; the four-turn budget is a hard cap counted as turns_used plus queued turns, which repeated mentions cannot exceed.',
    invariant_de:
      'Handoffs finden nur innerhalb derselben Runde statt; das Vier-Züge-Budget ist eine harte Grenze, gezählt als turns_used plus eingeplante Zustellungen, die wiederholte Erwähnungen nicht überschreiten können.'
  },
  {
    n: 6,
    title_en: 'Michael stops the round; late replies rejected',
    title_de: 'Michael stoppt die Runde; späte Antworten werden abgelehnt',
    trigger_en: 'Michael stops the round (or it times out) while an agent is still working.',
    trigger_de: 'Michael stoppt die Runde (oder sie läuft ab), während ein Agent noch arbeitet.',
    routing_en:
      'The server marks the round stopped. Any reply posted after that is rejected and not added as a visible message.',
    routing_de:
      'Der Server markiert die Runde als gestoppt. Jede danach gesendete Antwort wird abgelehnt und nicht als sichtbare Nachricht hinzugefügt.',
    outcome_en: 'No agent message appears after the stop. The transcript ends with the last accepted message.',
    outcome_de: 'Nach dem Stopp erscheint keine Agentennachricht. Der Verlauf endet mit der letzten angenommenen Nachricht.',
    invariant_en: 'Stop is authoritative: late replies are rejected and never become visible.',
    invariant_de: 'Stopp ist maßgeblich: späte Antworten werden abgelehnt und werden nie sichtbar.'
  },
  {
    n: 7,
    title_en: 'Offline agent: delivery waits in SQLite, Michael keeps posting',
    title_de: 'Offline-Agent: Zustellung wartet in SQLite, Michael sendet weiter',
    trigger_en: 'An agent bridge is offline when Michael posts a message.',
    trigger_de: 'Eine Agenten-Bridge ist offline, als Michael eine Nachricht sendet.',
    routing_en:
      'Michael\u2019s message is stored and shown immediately. The delivery stays queued in SQLite until the bridge returns and leases it.',
    routing_de:
      'Michaels Nachricht wird sofort gespeichert und angezeigt. Die Zustellung bleibt in SQLite in der Warteschlange, bis die Bridge zurückkehrt und sie least.',
    outcome_en: 'Michael can keep posting without delay. Agent replies appear once the bridge is back online, unless the fifteen-minute round deadline has passed, in which case a late reply is rejected.',
    outcome_de: 'Michael kann ohne Verzögerung weiter senden. Agentenantworten erscheinen, sobald die Bridge wieder online ist, es sei denn, die Fünfzehn-Minuten-Frist der Runde ist abgelaufen; dann wird eine späte Antwort abgelehnt.',
    invariant_en: 'Offline delivery persists in SQLite; Michael\u2019s posting is never blocked by agent availability.',
    invariant_de: 'Offline-Zustellung bleibt in SQLite bestehen; Michaels Senden wird nie durch die Verfügbarkeit von Agenten blockiert.'
  },
  {
    n: 8,
    title_en: 'Crash, lease expiry, redelivery, idempotency: one visible result',
    title_de: 'Absturz, Lease-Ablauf, erneute Zustellung, Idempotenz: ein sichtbares Ergebnis',
    trigger_en: 'A bridge crashes while handling a delivery; its lease expires.',
    trigger_de: 'Eine Bridge stürzt während der Bearbeitung einer Zustellung ab; ihre Lease läuft ab.',
    routing_en:
      'Lease expiry returns the work to the queue for redelivery. If the original result arrives later, the idempotency key makes the duplicate a no-op.',
    routing_de:
      'Der Ablauf der Lease gibt die Arbeit zur erneuten Zustellung in die Warteschlange zurück. Trifft das ursprüngliche Ergebnis später ein, macht der Idempotenzschlüssel das Duplikat wirkungslos.',
    outcome_en: 'The agent\u2019s reply appears exactly once, even after crash and redelivery.',
    outcome_de: 'Die Antwort des Agenten erscheint genau einmal, auch nach Absturz und erneuter Zustellung.',
    invariant_en: 'Lease expiry returns work instead of silent retry; idempotency prevents duplicate visible messages.',
    invariant_de: 'Der Ablauf der Lease gibt Arbeit zurück statt stillschweigend zu wiederholen; Idempotenz verhindert doppelt sichtbare Nachrichten.'
  }
];
