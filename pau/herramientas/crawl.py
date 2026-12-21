"""Inventario de PDFs en las carpetas de documentos de universitats.gva.es (sin descargar PDFs)."""
import json, re, sys, time, html, urllib.request, urllib.parse

ROOTS = sys.argv[2:]
OUT = sys.argv[1]
seen = set()
items = []

def get(url):
    for i in range(3):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                return r.read().decode('utf-8', 'replace')
        except Exception as e:
            time.sleep(2 * (i + 1))
    print('FAIL', url, file=sys.stderr)
    return ''

def crawl(url, path):
    if url in seen:
        return
    seen.add(url)
    s = get(url)
    time.sleep(0.3)
    for m in re.finditer(r'<a href="([^"]*/folder/\d+)"[^>]*>.*?<span class="folder-name">(.*?)</span>', s, re.S):
        crawl(html.unescape(m.group(1)), path + [html.unescape(m.group(2)).strip()])
    for m in re.finditer(r'href="([^"]*/documents/[^"]+)"', s):
        u = html.unescape(m.group(1))
        if u.startswith('/'):
            u = 'https://universitats.gva.es' + u
        name = urllib.parse.unquote_plus(u.split('?')[0].split('/')[-2] if re.search(r'/[0-9a-f-]{36}$', u.split('?')[0]) else u.split('?')[0].split('/')[-1])
        items.append({'path': path, 'name': name, 'url': u})
    print(len(seen), '/'.join(path), file=sys.stderr)

for r in ROOTS:
    crawl(r, [])
# dedupe
d = {}
for it in items:
    d.setdefault(it['url'], it)
json.dump(list(d.values()), open(OUT, 'w'), ensure_ascii=False, indent=1)
print('PDFs:', len(d))
