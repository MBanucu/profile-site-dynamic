# Migration roadmap — old static site to dynamic SvelteKit

One feature at a time; each step is built on the phone, visually reviewed in
English and German, and only then is the next step started. The live static
site stays untouched until cutover.

## Navigation architecture

Primary navigation (sticky header, pill links, active state, mobile menu):
Home `/`, Work `/work`, Projects `/projects`, Education `/education`,
Timeline `/timeline`, How this site works `/how-it-works`, Contact `/contact`.

Project environments (herdr, Freebuff, herdr-rtui) nest under Projects as
`/projects/herdr`, `/projects/freebuff`, `/projects/herdr-rtui` instead of
competing with the primary navigation. Detail pages become real routes
(`/work/<slug>`, `/projects/<slug>`, `/education/<slug>`) replacing
`detail.html?type=…&i=…`. Legal pages live in the footer: `/imprint`,
`/privacy`. Language stays `?lang=de` during migration; path prefixes
(`/de/…`) are decided before cutover. Old `.html` URLs get redirects at
cutover so existing links keep working.

## Steps

1. Navigation architecture and modern app shell (header, mobile menu,
   active states, footer, placeholder routes). ← current
2. Home: hero, typing terminal line, animated counters, skill chips.
3. Work list and detail routes with document PDFs (PDFs stay out of git).
4. Projects list with search and category filters, detail routes, then the
   herdr / Freebuff / herdr-rtui environments nested underneath.
5. Education list, detail routes, documents.
6. Timeline (interactive Gantt with filters).
7. How this site works: architecture diagrams and stack section.
8. Contact page: form (already working), email copy button with toast.
9. Imprint and privacy pages.
10. Theme toggle, traffic-counter footer, favicon, SEO/meta, sitemap,
    old-URL redirects, backups and watchdog, then cutover decision.
