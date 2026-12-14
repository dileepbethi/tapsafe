import json, re, html, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta

IST = timezone(timedelta(hours=5, minutes=30))
FEEDS = [
    ("Google News India", "https://news.google.com/rss/search?q=(cyber+fraud+OR+digital+arrest+OR+UPI+scam+OR+CERT-In+OR+I4C+1930)+India&hl=en-IN&gl=IN&ceid=IN:en"),
    ("RBI Press", "https://rbi.org.in/pressreleases_rss.xml"),
]
KEYWORDS = ("scam", "fraud", "cyber", "upi", "digital arrest", "cert-in", "phishing", "malware", "apk", "otp", "1930", "i4c")

def clean(txt):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", txt or ""))).strip()

items, seen = [], set()
for src_name, url in FEEDS:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "TapSafe-FeedBot/1.0"})
        with urllib.request.urlopen(req, timeout=15) as r:
            root = ET.fromstring(r.read())
        for it in root.findall(".//item")[:20]:
            title = clean(it.findtext("title"))
            link = clean(it.findtext("link"))
            pub = clean(it.findtext("pubDate"))
            src = clean(it.findtext("source")) or src_name
            if not title or not link:
                continue
            if src_name == "RBI Press" and not any(k in title.lower() for k in KEYWORDS):
                continue
            key = title.lower()[:60]
            if key in seen:
                continue
            seen.add(key)
            date_short = pub[:16] if pub else datetime.now(IST).strftime("%d %b %Y")
            items.append({"title": title, "link": link, "source": src, "date": date_short})
            if len(items) >= 6:
                break
    except Exception as e:
        print(f"Skip {src_name}: {e}")
    if len(items) >= 6:
        break

out = {
    "updated_at": datetime.now(IST).strftime("%d %b %Y, %I:%M %p IST"),
    "items": items
}
with open("data/feed.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} alerts.")
