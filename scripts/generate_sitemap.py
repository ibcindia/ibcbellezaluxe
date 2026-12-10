#!/usr/bin/env python3
"""Generate the public sitemap from published article records and public HTML pages."""
import json
import os
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from urllib.parse import quote, unquote

BASE = "https://www.ibcbellezaluxe.in"
ROOT = os.getcwd()
SITEMAP = os.path.join(ROOT, "sitemap.xml")
ARTICLES_JSON = os.path.join(ROOT, "content", "articles.json")
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
ET.register_namespace("", NS)

# These are admin or parameter-driven templates, not standalone indexable pages.
EXCLUDED_ROOT_PAGES = {
    "admin.html", "admin-models.html", "admin-contestant-gallery.html", "404.html",
    "article.html", "contestant.html", "jury.html", "model-profile.html", "index.html",
}
CATEGORY_SLUGS = {"beauty", "fashion", "health"}

def url_path(url):
    path = url.split("://", 1)[-1].split("/", 1)
    return "/" + path[1] if len(path) == 2 else "/"

def local_file_for_url(url):
    path = unquote(url_path(url)).lstrip("/")
    if not path:
        path = "index.html"
    candidate = os.path.join(ROOT, path)
    if os.path.isdir(candidate):
        candidate = os.path.join(candidate, "index.html")
    return candidate

def published_article_urls():
    with open(ARTICLES_JSON, encoding="utf-8") as f:
        records = json.load(f)
    urls = set()
    for item in records:
        if not isinstance(item, dict):
            continue
        if item.get("type") != "post" or item.get("status") != "published":
            continue
        slug = item.get("slug")
        if not isinstance(slug, str) or not slug.strip() or "/" in slug or "\\" in slug:
            continue
        page = os.path.join(ROOT, "articles", slug, "index.html")
        if os.path.isfile(page):
            urls.add(f"{BASE}/articles/{quote(slug, safe='-._~')}/")
    return urls

def public_root_page_urls():
    urls = set()
    for name in os.listdir(ROOT):
        if not name.lower().endswith(".html") or name in EXCLUDED_ROOT_PAGES:
            continue
        if os.path.isfile(os.path.join(ROOT, name)):
            urls.add(f"{BASE}/{quote(name, safe='-._~')}")
    return urls

def read_existing_entries():
    if not os.path.isfile(SITEMAP):
        return {}
    tree = ET.parse(SITEMAP)
    root = tree.getroot()
    entries = {}
    for node in root.findall(f"{{{NS}}}url"):
        loc = node.find(f"{{{NS}}}loc")
        if loc is None or not loc.text:
            continue
        entries[loc.text.strip()] = {
            child.tag.split("}")[-1]: child.text
            for child in list(node)
            if child.tag.split("}")[-1] != "loc"
        }
    return entries

def main():
    existing = read_existing_entries()
    valid = set()
    valid.add(f"{BASE}/")
    valid.update(public_root_page_urls())
    valid.update(published_article_urls())
    for category in CATEGORY_SLUGS:
        category_url = f"{BASE}/articles/{category}/"
        if os.path.isfile(os.path.join(ROOT, "articles", category, "index.html")):
            valid.add(category_url)

    # Preserve metadata for existing URLs, but drop deleted, unpublished, or excluded URLs.
    entries = {url: meta for url, meta in existing.items() if url in valid}
    today = datetime.now(timezone.utc).date().isoformat()
    for url in valid:
        if url not in entries:
            if "/articles/" in url and url.rstrip("/").split("/")[-1] not in CATEGORY_SLUGS:
                entries[url] = {"lastmod": today, "changefreq": "monthly", "priority": "0.8"}
            elif url == f"{BASE}/":
                entries[url] = {"changefreq": "daily", "priority": "1.0"}
            else:
                entries[url] = {"lastmod": today, "changefreq": "weekly", "priority": "0.7"}

    sitemap = ET.Element(f"{{{NS}}}urlset")
    for url in sorted(entries):
        node = ET.SubElement(sitemap, f"{{{NS}}}url")
        ET.SubElement(node, f"{{{NS}}}loc").text = url
        for key in ("lastmod", "changefreq", "priority"):
            value = entries[url].get(key)
            if value:
                ET.SubElement(node, f"{{{NS}}}{key}").text = value

    ET.indent(sitemap, space="  ")
    ET.ElementTree(sitemap).write(SITEMAP, encoding="utf-8", xml_declaration=True)
    print(f"Generated sitemap.xml with {len(entries)} URLs")

if __name__ == "__main__":
    main()
