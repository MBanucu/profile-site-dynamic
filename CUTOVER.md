# Cutover plan — dynamic site replaces the static site

Prepared 2026-12-22 for Michael's decision. Nothing here is executed yet.

## Current state (checked 2026-12-22 ~20:44 CET)
- Public Funnel 443 → phone 127.0.0.1:18080 (static Python site).
- Tailnet-only Serve 8444 → phone 127.0.0.1:18082 (dynamic SvelteKit site).
- Funnel 8443 → 18081 (Proton Mail MCP) — untouched by cutover.
- Dynamic counter: 15 page views / 6 visits since 2026-12-22 (mostly our reviews).
- Static counter: 10 page views / 2 visits since 2026-12-22.
- Dynamic site: boot start installed (Termux:Boot), daily verified backup off
  the phone, 30-minute health check with one restart attempt.

## Decisions for Michael
1. **Counter history**: merge the static totals into the dynamic counter at
   cutover (footer would read 25 page views / 8 visits since 2026-12-22), or
   start fresh from the dynamic counter's own numbers. Recommendation: merge —
   both counters started the same day, so the merged number is simply true.
2. **Language URLs**: keep `?lang=de` + cookie (works today, all links carry
   it), or move to `/de/...` path prefixes (cleaner URLs, better SEO, more
   routing work and redirect surface). Recommendation: keep `?lang=de` for
   cutover; revisit only if search visibility matters.
3. **Source repository**: publish the dynamic source as a new public repo
   (e.g. MBanucu/profile-site-dynamic) without PDFs/secrets/backups, replace
   MBanucu/profile-site contents, or keep it unpublished for now.
   Recommendation: new repo, old repo archived with a pointer — the old stack
   section and diagrams link it as the historical source.
4. **Contact-form spam**: honeypot + validation only today. Add a per-IP rate
   limit before cutover (small, recommended), or accept and monitor.
5. **Diagrams copy**: update the migrated diagrams page body from the old
   vanilla/Python description to the new SvelteKit/SQLite stack before it
   becomes public truth (recommended), keeping the old stack as history.

## Cutover steps (about 15 minutes, reversible)
1. Final backup of dynamic DB; note both counters.
2. If merging: add static totals into dynamic `daily` row for 2026-12-22.
3. Update diagrams copy + stack section wording (if approved), rebuild on
   phone, restart dynamic site, verify on 8444.
4. Point Funnel 443 at the dynamic app:
   `tailscale funnel --https=443 http://127.0.0.1:18082`
   (exact syntax verified against the phone's tailscale version first).
5. Verify publicly: home EN/DE, work PDF, projects/herdr, contact form test,
   footer counter, /sitemap.xml, old URL redirect (/work.html → /work).
6. Keep static server running on 18080 for rollback; keep 8444 tailnet route
   or remove it (Michael's choice).
7. Update GitHub profile Website slot if desired; update stack section links.

## Rollback
Point Funnel 443 back to 127.0.0.1:18080. The static site never stops, so
rollback is one command and takes seconds. Counter/messages written to the
dynamic DB during the trial remain in its backups.

## Risks
- Node app dies → health check restarts once and reports; static site had no
  such failure mode. Mitigated by boot start + watchdog, not eliminated.
- Contact form becomes public → spam possible; honeypot + rate limit.
- Phone reboot: boot start unproven by an actual restart (needs Michael's
  approval to test). Funnel/Serve config persists in tailscaled state.
- Dependency updates: SvelteKit/Vite majors move fast; pin versions, update
  deliberately, rebuild on phone each time (~7 s build, proven).
