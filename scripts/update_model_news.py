import json, os, re, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

PATH = "content/models.json"
with open(PATH, encoding="utf-8") as f:
    models = json.load(f)

def clean(s):
    return re.sub(r"\\s+", " ", re.sub(r"<[^>]+>", " ", s or "")).strip()

updated = 0
for model in models:
    # Auto-refresh editorial headlines only; never overwrite profiles, galleries or IBC ranks.
    query = '"' + model["name"] + '" (model OR runway OR fashion OR campaign)'
    url = "https://news.google.com/rss/search?q=" + urllib.parse.quote(query) + "&hl=en-IN&gl=IN&ceid=IN:en"
    req = urllib.request.Request(url, headers={"User-Agent": "IBC-Belleza-Luxe-NewsBot/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=25) as response:
            root = ET.fromstring(response.read())
        existing = {n.get("url") for n in model.get("news", []) if n.get("url")}
        fresh = []
        for item in root.findall("./channel/item"):
            title = clean(item.findtext("title"))
            link = (item.findtext("link") or "").strip()
            desc = clean(item.findtext("description"))
            pub = item.findtext("pubDate") or ""
            source_el = item.find("source")
            source = clean(source_el.text if source_el is not None else "Google News")
            if not title or not link or link in existing:
                continue
            try:
                dt = parsedate_to_datetime(pub).astimezone(timezone.utc)
                date = dt.strftime("%Y-%m-%d")
                if (datetime.now(timezone.utc) - dt).days > 45:
                    continue
            except Exception:
                date = datetime.now(timezone.utc).strftime("%Y-%m-%d")
            fresh.append({"date": date, "title": title, "text": desc[:420], "url": link, "source": source, "auto": True})
            existing.add(link)
            if len(fresh) >= 5:
                break
        if fresh:
            manual = [n for n in model.get("news", []) if not n.get("auto")]
            auto = [n for n in model.get("news", []) if n.get("auto")]
            model["news"] = (fresh + auto + manual)[:12]
            model["newsUpdatedAt"] = datetime.now(timezone.utc).isoformat()
            updated += len(fresh)
    except Exception as exc:
        print("News update skipped for", model["name"], ":", str(exc))

with open(PATH, "w", encoding="utf-8") as f:
    json.dump(models, f, ensure_ascii=False, indent=2)
    f.write(chr(10))
print("Model profiles:", len(models), "| New news items:", updated)
