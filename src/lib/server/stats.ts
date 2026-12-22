import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { db } from './db';

// Port of the old static site's self-hosted traffic counter: aggregate-only,
// no stored IP addresses, daily-rotating salt for unique-visitor hashes.
const DATA_DIR = dirname(process.env.DATABASE_PATH ?? 'data/prototype.db');
mkdirSync(DATA_DIR, { recursive: true });
const SALT_PATH = join(DATA_DIR, 'daily-salt');
const TOKEN_PATH = join(DATA_DIR, 'stats-token');

db.exec(`
  CREATE TABLE IF NOT EXISTS daily(
    day TEXT PRIMARY KEY, pageviews INTEGER NOT NULL DEFAULT 0,
    visits INTEGER NOT NULL DEFAULT 0, uniques INTEGER NOT NULL DEFAULT 0);
  CREATE TABLE IF NOT EXISTS daily_page(
    day TEXT NOT NULL, path TEXT NOT NULL, pageviews INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY(day, path));
  CREATE TABLE IF NOT EXISTS daily_source(
    day TEXT NOT NULL, source TEXT NOT NULL, visits INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY(day, source));
  CREATE TABLE IF NOT EXISTS daily_lang(
    day TEXT NOT NULL, lang TEXT NOT NULL, pageviews INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY(day, lang));
  CREATE TABLE IF NOT EXISTS daily_pdf(
    day TEXT NOT NULL, file TEXT NOT NULL, downloads INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY(day, file));
  CREATE TABLE IF NOT EXISTS seen_hash(
    day TEXT NOT NULL, hash TEXT NOT NULL, PRIMARY KEY(day, hash));
`);

const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|pingdom|uptime|monitor|curl|wget|python-requests|python-urllib|go-http-client|okhttp|facebookexternalhit|preview|scrapy|httpclient/i;
const SOURCE_HOSTS: [string, string][] = [
  ['linkedin.com', 'linkedin'], ['github.com', 'github'], ['google.', 'google'],
  ['stepstone.de', 'stepstone'], ['instaffo.com', 'instaffo'], ['xing.com', 'xing'],
  ['duckduckgo.com', 'duckduckgo'], ['bing.com', 'bing']
];
const rate = new Map<string, [number, number]>();
const pdfSeen = new Set<string>();

function today(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Berlin' });
}

function dailySalt(day: string): string {
  try {
    const [savedDay, salt] = readFileSync(SALT_PATH, 'utf8').trim().split(' ');
    if (savedDay === day && salt) return salt;
  } catch { /* create below */ }
  const salt = randomBytes(32).toString('hex');
  writeFileSync(SALT_PATH, `${day} ${salt}\n`, { mode: 0o600 });
  return salt;
}

function coarseUa(ua: string): string {
  const browser = ua.includes('Firefox') ? 'Firefox'
    : ua.includes('Edg/') ? 'Edge'
    : ua.includes('Chrome') ? 'Chrome'
    : ua.includes('Safari') ? 'Safari' : 'other';
  const os = ua.includes('Android') ? 'Android'
    : ua.includes('iPhone') || ua.includes('iPad') ? 'iOS'
    : ua.includes('Windows') ? 'Windows'
    : ua.includes('Mac') ? 'macOS'
    : ua.includes('Linux') ? 'Linux' : 'other';
  return `${browser}/${os}`;
}

export function visitorHash(request: Request, day: string): string {
  const forwarded = request.headers.get('x-forwarded-for') ?? '';
  const ip = forwarded.split(',')[0].trim() || '127.0.0.1';
  const material = `${ip}|${coarseUa(request.headers.get('user-agent') ?? '')}`;
  return createHmac('sha256', dailySalt(day)).update(material).digest('hex').slice(0, 32);
}

export function isBot(request: Request): boolean {
  return BOT_RE.test(request.headers.get('user-agent') ?? '');
}

function rateOk(visitor: string): boolean {
  const now = Date.now() / 1000;
  let [windowStart, hits] = rate.get(visitor) ?? [now, 0];
  if (now - windowStart > 3600) { windowStart = now; hits = 0; }
  hits += 1;
  rate.set(visitor, [windowStart, hits]);
  if (rate.size > 10000) {
    for (const [k, v] of rate) if (now - v[0] > 3600) rate.delete(k);
  }
  return hits <= 120;
}

function sourceOf(payload: Record<string, unknown>, host: string): string {
  const ref = payload.ref;
  if (typeof ref === 'string' && /^[a-z0-9_-]{1,32}$/.test(ref)) return `ref:${ref}`;
  const referrer = payload.referrer_host;
  if (typeof referrer !== 'string' || !referrer) return 'direct';
  const h = referrer.toLowerCase();
  if (!/^[a-z0-9.-]{1,80}$/.test(h)) return 'other';
  if (h === host.split(':')[0].toLowerCase()) return 'direct';
  for (const [needle, name] of SOURCE_HOSTS) if (h.includes(needle)) return name;
  return h;
}

export function recordHit(request: Request, payload: Record<string, unknown>): boolean {
  const rawPath = payload.path;
  if (typeof rawPath !== 'string' || rawPath.length > 200) return false;
  const path = rawPath.split('?')[0];
  if (!/^\/[A-Za-z0-9/._-]*$/.test(path) || path.includes('..')) return false;
  if (isBot(request)) return true;
  const lang = payload.lang === 'de' ? 'de' : 'en';
  const newVisit = payload.new_visit === true;
  const day = today();
  const visitor = visitorHash(request, day);
  if (!rateOk(visitor)) return true;
  const source = sourceOf(payload, request.headers.get('host') ?? '');
  db.prepare('DELETE FROM seen_hash WHERE day < ?').run(day);
  const fresh = Number(
    db.prepare('INSERT OR IGNORE INTO seen_hash(day, hash) VALUES (?, ?)').run(day, visitor).changes
  );
  db.prepare(`INSERT INTO daily(day, pageviews, visits, uniques) VALUES (?, 1, ?, ?)
    ON CONFLICT(day) DO UPDATE SET pageviews = pageviews + 1,
      visits = visits + excluded.visits, uniques = uniques + excluded.uniques`)
    .run(day, newVisit ? 1 : 0, fresh);
  db.prepare(`INSERT INTO daily_page(day, path, pageviews) VALUES (?, ?, 1)
    ON CONFLICT(day, path) DO UPDATE SET pageviews = pageviews + 1`).run(day, path);
  db.prepare(`INSERT INTO daily_lang(day, lang, pageviews) VALUES (?, ?, 1)
    ON CONFLICT(day, lang) DO UPDATE SET pageviews = pageviews + 1`).run(day, lang);
  if (newVisit) {
    db.prepare(`INSERT INTO daily_source(day, source, visits) VALUES (?, ?, 1)
      ON CONFLICT(day, source) DO UPDATE SET visits = visits + 1`).run(day, source);
  }
  return true;
}

export function countPdf(request: Request, file: string): void {
  try {
    if (isBot(request)) return;
    const range = request.headers.get('range') ?? '';
    if (range && !range.startsWith('bytes=0-')) return;
    const day = today();
    const hour = new Date().toISOString().slice(0, 13);
    const key = `${visitorHash(request, day)}|${file}|${hour}`;
    if (pdfSeen.has(key)) return;
    if (pdfSeen.size > 10000) pdfSeen.clear();
    pdfSeen.add(key);
    db.prepare(`INSERT INTO daily_pdf(day, file, downloads) VALUES (?, ?, 1)
      ON CONFLICT(day, file) DO UPDATE SET downloads = downloads + 1`).run(day, file);
  } catch { /* counting must never break document delivery */ }
}

export function publicStats() {
  const day = today();
  const total = db.prepare(
    'SELECT COALESCE(SUM(pageviews),0) AS pv, COALESCE(SUM(visits),0) AS v, MIN(day) AS since FROM daily'
  ).get() as { pv: number; v: number; since: string | null };
  const row = db.prepare('SELECT pageviews, visits FROM daily WHERE day = ?').get(day) as
    { pageviews: number; visits: number } | undefined;
  return {
    pageviews: total.pv, visits: total.v, since: total.since ?? day,
    today_pageviews: row?.pageviews ?? 0, today_visits: row?.visits ?? 0
  };
}

function statsToken(): string {
  if (existsSync(TOKEN_PATH)) {
    const token = readFileSync(TOKEN_PATH, 'utf8').trim();
    if (token) return token;
  }
  const token = randomBytes(32).toString('hex');
  writeFileSync(TOKEN_PATH, token + '\n', { mode: 0o600 });
  return token;
}

export function privateStats(request: Request) {
  const auth = request.headers.get('authorization') ?? '';
  const presented = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const expected = statsToken();
  const a = Buffer.from(presented), b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const since = new Date(Date.now() - 29 * 86400000).toISOString().slice(0, 10);
  return {
    public: publicStats(),
    daily: db.prepare('SELECT day, pageviews, visits, uniques FROM daily WHERE day >= ? ORDER BY day').all(since),
    top_pages: db.prepare('SELECT path, SUM(pageviews) AS pageviews FROM daily_page WHERE day >= ? GROUP BY path ORDER BY pageviews DESC LIMIT 30').all(since),
    sources: db.prepare('SELECT source, SUM(visits) AS visits FROM daily_source WHERE day >= ? GROUP BY source ORDER BY visits DESC').all(since),
    languages: db.prepare('SELECT lang, SUM(pageviews) AS pageviews FROM daily_lang WHERE day >= ? GROUP BY lang ORDER BY pageviews DESC').all(since),
    pdf_downloads: db.prepare('SELECT file, SUM(downloads) AS downloads FROM daily_pdf WHERE day >= ? GROUP BY file ORDER BY downloads DESC').all(since)
  };
}
