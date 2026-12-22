import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const dbPath = process.env.DATABASE_PATH ?? 'data/prototype.db';
mkdirSync(dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec(`
  CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY,
    kind TEXT NOT NULL,
    sort INTEGER NOT NULL,
    title_en TEXT NOT NULL,
    title_de TEXT NOT NULL,
    body_en TEXT NOT NULL,
    body_de TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    body TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS counter (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    views INTEGER NOT NULL DEFAULT 0
  );
  INSERT OR IGNORE INTO counter (id, views) VALUES (1, 0);
`);

const count = db.prepare('SELECT COUNT(*) AS n FROM entries').get() as { n: number };
if (count.n === 0) {
  const insert = db.prepare(
    'INSERT INTO entries (kind, sort, title_en, title_de, body_en, body_de) VALUES (?, ?, ?, ?, ?, ?)'
  );
  insert.run('project', 1, 'herdr (fork)', 'herdr (Fork)',
    'Fork of the herdr agent terminal runtime: Freebuff agent identity, Termux/Android platform layer, exact turn events. Rust.',
    'Fork der herdr-Agenten-Terminal-Laufzeit: Freebuff-Identität, Termux/Android-Plattformschicht, exakte Turn-Ereignisse. Rust.');
  insert.run('project', 2, 'phone-router', 'phone-router',
    'Android routing directory: a stable name resolves to rotating ephemeral tunnel endpoints for SSH, HTTP and agent terminals.',
    'Android-Routing-Verzeichnis: Ein stabiler Name löst zu rotierenden Tunnel-Endpunkten für SSH, HTTP und Agenten-Terminals auf.');
  insert.run('job', 1, 'Specialist E/E Architecture — BMW AG, Munich (via MEGIST)',
    'Spezialist E/E Architektur — BMW AG, München (über MEGIST)',
    'Python/Bash scripting, Unreal Engine 5 simulation environment, CAN-bus recording hardware.',
    'Python-/Bash-Skripte, Unreal-Engine-5-Simulationsumgebung, CAN-Bus-Aufzeichnungshardware.');
}

export type Entry = {
  id: number; kind: string; sort: number;
  title_en: string; title_de: string; body_en: string; body_de: string;
};

export function listEntries(): Entry[] {
  return db.prepare('SELECT * FROM entries ORDER BY kind, sort').all() as Entry[];
}

export function bumpCounter(): number {
  db.prepare('UPDATE counter SET views = views + 1 WHERE id = 1').run();
  const row = db.prepare('SELECT views FROM counter WHERE id = 1').get() as { views: number };
  return row.views;
}

export function addMessage(name: string, email: string, body: string): void {
  db.prepare('INSERT INTO messages (name, email, body) VALUES (?, ?, ?)').run(name, email, body);
}

export function messageCount(): number {
  const row = db.prepare('SELECT COUNT(*) AS n FROM messages').get() as { n: number };
  return row.n;
}

export function counterValue(): number {
  const row = db.prepare('SELECT views FROM counter WHERE id = 1').get() as { views: number };
  return row.views;
}
