export interface Project {
  slug: string;
  name_en: string;
  name_de: string;
  summary_en: string;
  summary_de: string;
  detail_en: string;
  detail_de: string;
  category: 'AI agents' | 'Android' | 'Simulation';
  url: string;
}

export const CATEGORIES = ['All', 'AI agents', 'Android', 'Simulation'] as const;
export const CATEGORY_DE: Record<string, string> = {
  All: 'Alle', 'AI agents': 'KI-Agenten', Android: 'Android', Simulation: 'Simulation'
};

export const PROJECTS: Project[] = [
  {
    slug: 'phone-router', name_en: 'phone-router', name_de: 'phone-router',
    summary_en: 'Android routing directory: a stable name resolves to rotating ephemeral tunnel endpoints for SSH, HTTP and agent terminals — control plane only, data bypasses the tunnel quota. Java 17, Go gadget agent, NixOS resolver.',
    summary_de: 'Android-Routing-Verzeichnis: Ein stabiler Name löst zu rotierenden Tunnel-Endpunkten für SSH, HTTP und Agenten-Terminals auf. Java 17, Go-Gadget-Agent, NixOS-Resolver.',
    detail_en: 'Stable ngrok name, rotating Pinggy/Cloudflare leases, ACK-gated handover, topology-aware local shortcuts, NixOS split-DNS resolver, SSH and HTTP services. This profile site is published through it.',
    detail_de: 'Stabiler ngrok-Name, rotierende Pinggy/Cloudflare-Leases, ACK-gesteuerte Übergabe, topologiebewusste lokale Abkürzungen, NixOS-Split-DNS-Resolver, SSH- und HTTP-Dienste. Diese Profilseite wird darüber veröffentlicht.',
    category: 'Android', url: 'https://github.com/MBanucu/phone-router'
  },
  {
    slug: 'freebuff', name_en: 'freebuff (fork)', name_de: 'freebuff (Fork)',
    summary_en: 'Fork of the Freebuff AI coding agent: reports agent state/session/turn events to the herdr terminal runtime and runs natively on Termux/Android. Published on npm.',
    summary_de: 'Fork des Freebuff-KI-Coding-Agenten: meldet Agentenstatus und Turn-Ereignisse an die herdr-Laufzeit und läuft nativ auf Termux/Android. Auf npm veröffentlicht.',
    detail_en: 'Reports idle/working/blocked state, session and exact turn events to herdr; OSC 7501; musl bundle for Termux/Android; 13+ releases on npm as @mbanucu/freebuff.',
    detail_de: 'Meldet Idle/Working/Blocked-Status, Sitzung und exakte Turn-Ereignisse an herdr; OSC 7501; musl-Bundle für Termux/Android; über 13 Releases auf npm als @mbanucu/freebuff.',
    category: 'AI agents', url: 'https://github.com/MBanucu/freebuff'
  },
  {
    slug: 'herdr', name_en: 'herdr (fork)', name_de: 'herdr (Fork)',
    summary_en: 'Fork of the herdr agent terminal runtime: Freebuff agent identity, Termux/Android platform layer, exact turn events. Rust.',
    summary_de: 'Fork der herdr-Agenten-Terminal-Laufzeit: Freebuff-Identität, Termux/Android-Schicht, exakte Turn-Ereignisse. Rust.',
    detail_en: 'Minimal Freebuff agent identity, Termux/Android platform layer, turn events with exact prompt --wait, notification dedupe, session_ready. Protocol 23 build runs on my phone.',
    detail_de: 'Minimale Freebuff-Agentenidentität, Termux/Android-Plattformschicht, Turn-Ereignisse mit exaktem prompt --wait, Benachrichtigungs-Dedupe, session_ready. Protokoll-23-Build läuft auf meinem Handy.',
    category: 'AI agents', url: 'https://github.com/MBanucu/herdr'
  },
  {
    slug: 'agentphone', name_en: 'agentphone', name_de: 'agentphone',
    summary_en: 'Android app that gives an AI agent hands on a phone: visible cursor, taps, typing, swipes and device setup over adb.',
    summary_de: 'Android-App, die einem KI-Agenten Hände auf einem Handy gibt: sichtbarer Cursor, Tippen, Schreiben, Wischen und Einrichtung über adb.',
    detail_en: 'Visible cursor, taps, typing, swipes, keys and device setup over its own adb connection, so an AI agent can operate the phone like a person.',
    detail_de: 'Sichtbarer Cursor, Tippen, Schreiben, Wischen, Tasten und Geräteeinrichtung über die eigene adb-Verbindung, damit ein KI-Agent das Handy wie ein Mensch bedienen kann.',
    category: 'Android', url: 'https://github.com/MBanucu/agentphone'
  },
  {
    slug: 'freebuff-termux-setup', name_en: 'freebuff-termux-setup', name_de: 'freebuff-termux-setup',
    summary_en: 'Run the Freebuff CLI natively in Termux without proot, with an LD_PRELOAD shim fixing the terminal-command broker.',
    summary_de: 'Die Freebuff-CLI nativ in Termux ohne proot ausführen, mit LD_PRELOAD-Shim für den Terminal-Befehls-Broker.',
    detail_en: 'glibc-runner based setup with an LD_PRELOAD shim fixing the terminal-command broker re-exec (upstream issue #1688).',
    detail_de: 'Setup auf glibc-Runner-Basis mit LD_PRELOAD-Shim, der den Re-Exec des Terminal-Befehls-Brokers repariert (Upstream-Issue #1688).',
    category: 'AI agents', url: 'https://github.com/MBanucu/freebuff-termux-setup'
  },
  {
    slug: 'chrome-cdp', name_en: 'chrome-cdp', name_de: 'chrome-cdp',
    summary_en: 'Drive Chrome on an Android device over adb and the DevTools Protocol, with no MCP server. Python.',
    summary_de: 'Chrome auf einem Android-Gerät über adb und das DevTools-Protokoll steuern, ohne MCP-Server. Python.',
    detail_en: 'Python tool driving Chrome on Android via adb port-forwarding and the DevTools Protocol, no MCP server needed.',
    detail_de: 'Python-Werkzeug, das Chrome auf Android über adb-Port-Forwarding und das DevTools-Protokoll steuert, ohne MCP-Server.',
    category: 'Android', url: 'https://github.com/MBanucu/chrome-cdp'
  },
  {
    slug: 'muse-mcp', name_en: 'muse-mcp', name_de: 'muse-mcp',
    summary_en: 'Native Android app serving Gmail filter tools over MCP through its own bundled tunnel. Java.',
    summary_de: 'Native Android-App, die Gmail-Filterwerkzeuge über MCP bereitstellt. Java.',
    detail_en: 'Java Android app exposing Gmail filter management as MCP tools, reachable through its own bundled tunnel.',
    detail_de: 'Java-Android-App, die Gmail-Filterverwaltung als MCP-Werkzeuge bereitstellt, erreichbar durch den eigenen Tunnel.',
    category: 'Android', url: 'https://github.com/MBanucu/muse-mcp'
  },
  {
    slug: 'freebuff-agent-supervisor', name_en: 'freebuff-agent-supervisor', name_de: 'freebuff-agent-supervisor',
    summary_en: 'Run parallel Freebuff agents in isolated git worktrees with tmux. Go.',
    summary_de: 'Parallele Freebuff-Agenten in isolierten Git-Worktrees mit tmux ausführen. Go.',
    detail_en: 'Go supervisor running parallel Freebuff agents, each in an isolated git worktree and tmux session.',
    detail_de: 'Go-Supervisor, der parallele Freebuff-Agenten in isolierten Git-Worktrees und tmux-Sitzungen ausführt.',
    category: 'AI agents', url: 'https://github.com/MBanucu/freebuff-agent-supervisor'
  },
  {
    slug: 'herdr-rtui', name_en: 'herdr-rtui (contribution)', name_de: 'herdr-rtui (Beitrag)',
    summary_en: 'Contribution to jshawnwang’s herdr-rtui Android app: accessible terminal panes (android-accessible-terminal 0.6.3) on an app-owned PTY, Termux dependency completely removed and verified use case by use case on my phone.',
    summary_de: 'Beitrag zu jshawnwangs herdr-rtui-Android-App: barrierefreie Terminal-Panes (android-accessible-terminal 0.6.3) an einem app-eigenen PTY, Termux-Abhängigkeit vollständig entfernt und Anwendungsfall für Anwendungsfall auf meinem Handy verifiziert.',
    detail_en: 'herdr-rtui is jshawnwang’s project and I contribute to it: I tested the v0.2.11 Android app on my phone, opened discussion issue #561, and built the accessible-terminal integration in my fork on branch test/accessible-terminal-shell. Both terminal tabs are now android-accessible-terminal 0.6.3 panes with the extra-keys grid, fed by the raw byte stream of an app-owned PTY instead of a transcript mirror, and the Termux dependency is completely removed — Gradle dependency, JitPack, imports and reflective PTY calls deleted, CI gates keep it out, and every use case from clean prompt to Ctrl+C, resize, scrollback, colors and --check was verified on the device. Honestly noted: TalkBack itself is still untested, and linking the GPL-3.0-or-later library makes the combined app GPL-covered unlike the Apache-2.0 rest.',
    detail_de: 'herdr-rtui ist jshawnwangs Projekt und ich trage dazu bei: Ich testete die v0.2.11-Android-App auf meinem Handy, öffnete das Diskussions-Issue #561 und baute die Accessible-Terminal-Integration in meinem Fork auf dem Branch test/accessible-terminal-shell. Beide Terminal-Tabs sind jetzt android-accessible-terminal-0.6.3-Panes mit Extra-Tastenraster, gespeist vom rohen Byte-Strom eines app-eigenen PTY statt einer Transkript-Spiegelung, und die Termux-Abhängigkeit ist vollständig entfernt — Gradle-Abhängigkeit, JitPack, Imports und reflektive PTY-Aufrufe gelöscht, CI-Gates halten sie draußen, und jeder Anwendungsfall vom sauberen Prompt über Ctrl+C, Resize, Scrollback und Farben bis --check wurde auf dem Gerät verifiziert. Ehrlich notiert: TalkBack selbst ist noch ungetestet, und das Linken der GPL-3.0-or-later-Library macht die kombinierte App GPL-abgedeckt, anders als der Apache-2.0-Rest.',
    category: 'Android', url: 'https://github.com/MBanucu/herdr-rtui/tree/test/accessible-terminal-shell'
  },
  {
    slug: 'schwarz-method', name_en: 'Optimized Schwarz method in magnetostatics', name_de: 'Optimierte Schwarz-Methode in der Magnetostatik',
    summary_en: 'Bachelor thesis: domain-decomposition FEM simulation with COMSOL; gradient-method coil optimisation for Gauss cannons.',
    summary_de: 'Bachelorarbeit: Gebietszerlegungs-FEM-Simulation mit COMSOL; Gradientenverfahren zur Spulenoptimierung für Gauß-Kanonen.',
    detail_en: 'Bachelor thesis at University of Stuttgart: optimized Schwarz domain decomposition in magnetostatics, FEM with COMSOL, gradient-method coil optimisation.',
    detail_de: 'Bachelorarbeit an der Universität Stuttgart: optimierte Schwarz-Gebietszerlegung in der Magnetostatik, FEM mit COMSOL, Gradientenverfahren zur Spulenoptimierung.',
    category: 'Simulation', url: 'https://github.com/MBanucu/application'
  },
  {
    slug: 'agent-group-chat', name_en: 'Agent group chat', name_de: 'Gruppenchat mit Agenten',
    summary_en: 'A private three-way chat design for Michael, Hermes, and Muse, with server-side routing, delivery leases, and loop prevention. Design specification; chat not live yet.',
    summary_de: 'Design für einen privaten Dreier-Chat für Michael, Hermes und Muse, mit serverseitigem Routing, Zustellungs-Leases und Schleifenschutz. Design-Spezifikation; Chat noch nicht live.',
    detail_en: 'Public design specification for a private chat room hosted on Michael\'s phone for Michael, Hermes, and Muse, with server-side routing, delivery leases, and loop prevention. Defaults await confirmation; chat not live yet.',
    detail_de: 'Öffentliche Design-Spezifikation für einen privaten Chatraum auf Michaels Telefon für Michael, Hermes und Muse, mit serverseitigem Routing, Zustellungs-Leases und Schleifenschutz. Vorgaben warten auf Bestätigung; Chat noch nicht live.',
    category: 'AI agents', url: ''
  },
  {
    slug: 'hermes-assistant', name_en: 'Hermes as personal assistant', name_de: 'Hermes als persönlicher Assistent',
    summary_en: 'Plan for turning a Hermes Agent trial on my phone into my real personal assistant, with Muse as independent reviewer. Semantically zoomable architecture diagram and phased roadmap.',
    summary_de: 'Plan, einen Hermes-Agent-Trial auf meinem Telefon in meinen echten persönlichen Assistenten zu verwandeln, mit Muse als unabhängigem Prüfer. Semantisch zoombares Architekturdiagramm und Phasen-Fahrplan.',
    detail_en: 'Zoomable architecture diagram and roadmap for Hermes as personal assistant: config hygiene first, memory rebuild, policy file and kill switch, one tailnet channel with quiet watches, shadow-mode mail drafting with structural read/send separation, cost model, and vault last. Promotion is phased and reversible, with Muse keeping independent review and fallback.',
    detail_de: 'Zoombares Architekturdiagramm und Fahrplan für Hermes als persönlichen Assistenten: Konfig-Hygiene zuerst, Gedächtnis-Neubau, Regeldatei und Notausschalter, ein Tailnet-Kanal mit stillen Wachen, Mail-Entwürfe im Schattenbetrieb mit struktureller Lese-/Sende-Trennung, Kostenmodell und Tresor zuletzt. Die Beförderung läuft in Phasen und bleibt umkehrbar, Muse behält unabhängige Prüfung und Rückfallebene.',
    category: 'AI agents', url: ''
  }
];
