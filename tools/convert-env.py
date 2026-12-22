#!/usr/bin/env python3
"""Convert the old static environment pages (herdr / Freebuff / herdr-rtui)
into JSON the dynamic site renders: main content per language, page styles,
and inline scripts. Run from the prototype root after editing old pages."""
import html as htmlmod
import json
import pathlib
import re

OLD = pathlib.Path.home() / "workspace/profile-site/site"
OUT = pathlib.Path(__file__).resolve().parent.parent / "src/lib/env-data.json"

ENVS = {
    "site": OLD,
    "herdr": OLD / "herdr",
    "freebuff": OLD / "projects/freebuff",
    "herdr-rtui": OLD / "projects/herdr-rtui",
}
SKIP = {("herdr", "accessible-terminal.html"), ("freebuff", "herdr-cheat-sheet.html")}

LINK_MAP = [
    (r'href="(?:\.\./)*index\.html"', 'href="/"'),
    (r'href="(?:\.\./)*projects\.html"', 'href="/projects"'),
    (r'href="(?:\.\./)*diagrams\.html[^"]*"', 'href="/how-it-works"'),
    (r'href="(?:\.\./)*contact\.html"', 'href="/contact"'),
    (r'href="(?:\.\./)*work\.html"', 'href="/work"'),
    (r'href="(?:\.\./)*education\.html"', 'href="/education"'),
    (r'href="(?:\.\./)*timeline\.html"', 'href="/timeline"'),
]

def localize(main: str, lang: str) -> str:
    # <tag ... data-en="..." data-de="...">old text</tag> -> chosen text
    pattern = re.compile(
        r'(<(\w+)[^>]*?)\sdata-en="([^"]*)"\sdata-de="([^"]*)"([^>]*>)(.*?)(</\2>)',
        re.S)
    def repl(m):
        text = m.group(3) if lang == "en" else m.group(4)
        return f"{m.group(1)}{m.group(5)}{htmlmod.escape(htmlmod.unescape(text))}{m.group(7)}"
    prev = None
    while prev != main:
        prev = main
        main = pattern.sub(repl, main)
    # reversed attribute order
    pattern2 = re.compile(
        r'(<(\w+)[^>]*?)\sdata-de="([^"]*)"\sdata-en="([^"]*)"([^>]*>)(.*?)(</\2>)',
        re.S)
    def repl2(m):
        text = m.group(4) if lang == "en" else m.group(3)
        return f"{m.group(1)}{m.group(5)}{htmlmod.escape(htmlmod.unescape(text))}{m.group(7)}"
    prev = None
    while prev != main:
        prev = main
        main = pattern2.sub(repl2, main)
    return main

def rewrite_links(main: str, env: str) -> str:
    for pat, rep in LINK_MAP:
        main = re.sub(pat, rep, main)
    # sibling environment pages: foo.html -> /projects/<env>/foo ; index.html handled above
    main = re.sub(r'href="([a-z0-9-]+)\.html(#[^"]*)?"',
                  lambda m: f'href="/projects/{env}/{m.group(1)}{m.group(2) or ""}"', main)
    main = re.sub(r'href="\.\./freebuff/([a-z0-9-]+)\.html"',
                  r'href="/projects/freebuff/\1"', main)
    main = re.sub(r'href="\.\./herdr-rtui/([a-z0-9-]+)\.html"',
                  r'href="/projects/herdr-rtui/\1"', main)
    main = re.sub(r'href="\.\./\.\./herdr/([a-z0-9-]+)\.html"',
                  r'href="/projects/herdr/\1"', main)
    # assets
    main = re.sub(r'src="images/', f'src="/env/{env}/images/', main)
    main = re.sub(r'src="([a-z0-9-]+\.gif)"', rf'src="/env/{env}/\1"', main)
    main = re.sub(r'href="([a-z0-9-]+\.gif)"', rf'href="/env/{env}/\1"', main)
    return main

result = {}
for env, folder in ENVS.items():
    result[env] = {}
    pages = [folder / "diagrams.html"] if env == "site" else sorted(folder.glob("*.html"))
    for page in pages:
        if (env, page.name) in SKIP:
            continue
        slug = page.stem
        raw = page.read_text()
        title = re.search(r"<title>([^<]*)</title>", raw)
        styles = "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", raw, re.S))
        main_m = re.search(r"<main[^>]*>(.*?)(?:</main>|<footer)", raw, re.S)
        main = main_m.group(1) if main_m else ""
        scripts = [s for s in re.findall(r"<script>(.*?)</script>", raw, re.S) if s.strip() not in ("applyLang()", "applyLang();")]
        if env == "site":
            # Cutover copy: the dynamic stack is the public truth now.
            for old, new in [
                ("into a small Python web server", "into a SvelteKit application"),
                ("in einen kleinen Python-Webserver", "in eine SvelteKit-Anwendung"),
                ("python http.server", "SvelteKit (Node)"),
                ("127.0.0.1:18080", "127.0.0.1:18082"),
                ("the small Python web server on 127.0.0.1:18082, which serves this page",
                 "the SvelteKit application on 127.0.0.1:18082, which renders this page from its SQLite database"),
                ("den kleinen Python-Webserver auf 127.0.0.1:18082 weiter, der diese Seite ausliefert",
                 "die SvelteKit-Anwendung auf 127.0.0.1:18082 weiter, die diese Seite aus ihrer SQLite-Datenbank rendert"),
            ]:
                main = main.replace(old, new)
                scripts = [sc.replace(old, new) for sc in scripts]
        entry = {
            "title": title.group(1) if title else slug,
            "styles": styles,
            "scripts": scripts,
            "html_en": rewrite_links(localize(main, "en"), env),
            "html_de": rewrite_links(localize(main, "de"), env),
        }
        result[env][slug] = entry
        print(env, slug, len(entry["html_en"]), "scripts", len(scripts))

OUT.write_text(json.dumps(result))
print("wrote", OUT, OUT.stat().st_size)
