"""Verify the production build against the original SEO briefs. Python 3.9+, no dependencies."""

from collections import defaultdict
from csv import reader
from html.parser import HTMLParser
from io import StringIO
from json import loads
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
PLAN = ROOT / "docs" / "seo" / "2026-12"
BUILD = ROOT / ".next" / "server" / "app"
ORIGIN = "https://notbyte.com"
ERRORS = []


def check(ok, *message):
    if not ok:
        ERRORS.append(" ".join(map(str, message)))


def normalized(text):
    return " ".join(text.split()).casefold()


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.in_main = False
        self.meta = {}
        self.languages = {}
        self.links = []
        self.destinations = []
        self.ids = set()
        self.headings = defaultdict(list)
        self.schemas = []
        self.active = []
        self.feed((BUILD / (path.lstrip("/") + ".html")).read_text("utf8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if "id" in attr:
            self.ids.add(attr["id"])
        if tag == "main":
            self.in_main = True
        if tag == "html":
            self.meta["lang"] = attr.get("lang")
        if tag == "a" and "href" in attr:
            self.destinations.append(attr["href"])
        if tag == "meta":
            self.meta[attr.get("name") or attr.get("property")] = attr.get("content")
        if tag == "link":
            if attr.get("rel") == "canonical":
                self.meta["canonical"] = attr["href"]
            if "hreflang" in attr:
                self.languages[attr["hreflang"]] = attr["href"]
            if attr.get("type") == "text/markdown":
                self.meta["markdown"] = attr["href"]
        if (tag == "title" and not self.in_main or
                tag == "script" and attr.get("type") == "application/ld+json" or
                self.in_main and tag in ("h1", "h2", "h3", "a", "button")):
            self.active.append((tag, attr.get("href", ""), []))

    def handle_data(self, data):
        for _, _, fragments in self.active:
            fragments.append(data)

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False
        if self.active and self.active[-1][0] == tag:
            _, href, fragments = self.active.pop()
            text = "".join(fragments)
            if tag == "script":
                self.schemas.append(loads(text))
            elif tag == "title":
                self.meta.setdefault("title", text)
            elif tag in ("a", "button"):
                self.links.append((href, normalized(text)))
            else:
                self.headings[tag].append(normalized(text))


def verify_pages():
    xml = ET.parse(BUILD / "sitemap.xml.body")
    urls = [elem.text for elem in xml.findall(".//{*}loc")]
    pages = {urlsplit(url).path: Page(urlsplit(url).path) for url in urls}
    check(len(pages) == len(urls) == 87, "Duplicate or missing sitemap entries")
    for locale in ("pl", "en", "de"):
        check(f"/{locale}/labs" in pages, "Missing notByte Labs", locale)
    index = (BUILD / "llms.txt.body").read_text("utf8")
    for key in ("title", "description", "og:image"):
        check(len({page.meta.get(key) for page in pages.values()}) == len(pages), "Duplicate", key)
    for path, page in pages.items():
        url = ORIGIN + path
        meta = page.meta
        lang = path.split("/")[1]
        check(meta.get("canonical") == url and url in urls, path, "canonical")
        check(meta.get("lang") == lang, path, "lang")
        check(len(page.headings["h1"]) == 1, path, "H1")
        for href in page.destinations:
            target = urlsplit(href)
            if target.netloc or target.scheme:
                continue
            destination = target.path or path
            if destination == "/sitemap.xml":
                check((BUILD / "sitemap.xml.body").is_file(), path, "sitemap")
            elif "." in destination:
                check((ROOT / "public" / destination.lstrip("/")).is_file(), path, "download", href)
            else:
                check(destination in pages, path, "broken link", href)
                if target.fragment and destination in pages:
                    check(target.fragment in pages[destination].ids, path, "missing anchor", href)
        check(all("lorem ipsum" not in label for label in page.headings["h3"]), path, "project placeholder")
        check("noindex" not in meta.get("robots", "").lower(), path, "noindex")
        check(meta.get("og:url") == url and meta.get("og:image") == meta.get("twitter:image"), path, "OG")
        check(meta.get("description") and meta.get("og:description") == meta.get("description"), path, "description")
        check(meta.get("title") and meta.get("og:title") == meta.get("title"), path, "title")
        check(page.languages.get(lang) == url and "x-default" in page.languages, path, "hreflang")
        for sibling in page.languages.values():
            other = pages.get(urlsplit(sibling).path)
            check(other and other.languages == page.languages, path, "language mismatch", sibling)
        graph = [node for schema in page.schemas for node in schema.get("@graph", [])]
        website = next((node for node in graph if node["@type"] in ("WebPage", "CollectionPage")), {})
        check(website.get("url") == url and website.get("image") == meta.get("og:image"), path, "JSON-LD")
        entity = website.get("mainEntity", {})
        calculator = entity.get("hasPart", {}) if entity.get("@type") == "Article" else entity
        if calculator.get("@type") == "WebApplication":
            target = urlsplit(calculator["url"])
            check(target.path == path and target.fragment in page.ids, path, "calculator anchor")
        is_guide = path.startswith(("/pl/poradniki/", "/en/guides/", "/de/ratgeber/"))
        if is_guide:
            article = entity
            check(article.get("@type") == "Article" and article.get("dateModified") and
                  article.get("dateModified") == meta.get("article:modified_time"), path, "article revision")
        if path.count("/") > 1:
            check(website.get("breadcrumb", {}).get("itemListElement", [{}])[-1].get("item") == url, path, "breadcrumb")
        md = "/markdown" + path + ".md"
        check(meta.get("markdown") == ORIGIN + md and ORIGIN + md in index, path, "Markdown link")
        content = (BUILD / (md[1:] + ".body")).read_text("utf8")
        headers = loads((BUILD / (md[1:] + ".meta")).read_text("utf8"))["headers"]
        check(content.startswith("# ") and url in content and "undefined" not in content, path, "Markdown")
        if is_guide:
            citations = article.get("citation", [])
            check(citations and all(source in page.destinations and source in content for source in citations),
                  path, "missing article evidence in HTML or Markdown")
        check(headers.get("link") == f'<{url}>; rel="canonical"' and headers.get("x-robots-tag") == "noindex", path, "Markdown headers")
        if "/projects/" not in path:
            png = (BUILD / ("og" + path + ".png.body")).read_bytes()
            check(meta.get("og:image") == ORIGIN + "/og" + path + ".png" and
                  png[:8] == b"\x89PNG\r\n\x1a\n" and png[16:24] == b"\x00\x00\x04\xb0\x00\x00\x02v", path, "OG 1200x630")
    return pages


def verify_briefs(pages):
    with ZipFile(PLAN / "notByte-Dane.zip") as archive:
        def rows(name):
            raw = archive.read("plan/" + name + ".csv").decode("utf-8-sig").replace("\r\r\n", "\n")
            return [row for row in reader(StringIO(raw), delimiter=";") if row][1:]

        briefs = rows("05-briefy-pl") + rows("06-briefy-en")
        links = rows("07-linki")
        for lang in ("PL", "EN"):
            name = f"Z-041-{lang}.pdf"
            folder = "P08-PL" if lang == "PL" else "E08-EN"
            check((ROOT / "public" / name).read_bytes() == archive.read(f"przyklad/{folder}/{name}"), name)
    check(len(briefs) == 34 and len(links) == 117, "Unexpected plan size")
    for brief in briefs:
        code = brief[0]
        path = urlsplit(brief[4]).path
        page = pages[path]
        check(page.meta.get("canonical") == brief[4], code, "canonical URL")
        for field, column in (("title", 5), ("description", 7)):
            check(normalized(page.meta[field]) == normalized(brief[column]), code, field)
        check(page.headings["h1"] == [normalized(brief[9])], code, "H1")
        for pair in brief[10:13]:
            for heading in pair.splitlines():
                check(normalized(heading[2:]) in page.headings[heading[:2].lower()], code, heading)
        target = brief[16] if brief[16].startswith("/") else "?showDialog=y"
        check((target, normalized(brief[15])) in page.links, code, "CTA", target)
        if "#" in target:
            destination, fragment = target.split("#")
            check(fragment in pages[destination].ids, code, "missing", target)
    for _, source, target, _, path, label, href, *_ in links:
        check(href in pages and any(urlsplit(url).path == href and normalized(label) == text
                                    for url, text in pages[path].links), source, target, label, href)


if __name__ == "__main__":
    if not (BUILD / "sitemap.xml.body").exists():
        raise SystemExit("First run npm run build.")
    verify_briefs(verify_pages())
    check((ROOT / "public/notByte-ROI.xlsx").read_bytes() == (PLAN / "notByte-ROI.xlsx").read_bytes(), "ROI workbook")
    if ERRORS:
        raise SystemExit("\n".join(ERRORS))
    print("OK | 87 HTML + Markdown | 34 PL/EN briefs and CTAs | 117 contextual links | XLSX + PDFs")
