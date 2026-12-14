"""Builds the standalone concept pages. Run: python build.py"""
import pathlib
s = pathlib.Path(__file__).parent
r = lambda n: (s / n).read_text(encoding="utf8").strip()
LANDURL = r("landurl.txt") if (s / "landurl.txt").exists() else "landing-3-looks.html"
PAGES = {"a.html": "a-pick-your-path.html", "b.html": "b-try-it-first.html", "c.html": "c-hold-the-string.html",
         "land.html": "landing-3-looks.html", "brand.html": "brand-guidelines.html", "sky.html": "sky-landing.html"}
PARTS = {"{{BASE}}": "base.css", "{{BOOKCSS}}": "book.css", "{{BOOKJS}}": "book.js", "{{BOOK}}": "book.html",
         "{{LOGO}}": "logo.html", "{{BRANDS}}": "brands.js"}
for src, out in PAGES.items():
    t = r(src)
    for k, f in PARTS.items():
        t = t.replace(k, r(f))
    if src == "sky.html":
        # Sky plays its animations even with OS reduced motion on (the hero demo has a Pause button).
        t = "\n".join(l for l in t.split("\n") if not l.startswith("@media(prefers-reduced-motion:reduce)"))
        t = t.replace("{{LOGOSRC}}", "data:image/webp;base64," + __import__("base64").b64encode((s / "img" / "bigai-logo.webp").read_bytes()).decode())
    (s.parent / out).write_text(t.replace("{{LANDURL}}", LANDURL), encoding="utf8")

# Live site: Vercel's Root Directory is "previews", so the Sky page is also published as previews/index.html
# with real website tags (title, description, link previews, favicon) in place of the concept-page head.
import re
live = (s.parent / "sky-landing.html").read_text(encoding="utf8")
live = re.sub(r"<title>.*?</title>\s*<meta name=\"claude:search\"[^>]*>", lambda m: r("site-head.html"), live, count=1, flags=re.S)
assert "og:image" in live, "site head was not inserted"
(s.parent.parent / "previews" / "index.html").write_text(live, encoding="utf8")
