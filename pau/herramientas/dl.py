import json, sys, os, re, time, urllib.request, hashlib
from concurrent.futures import ThreadPoolExecutor
d = json.load(open(sys.argv[1])); outdir = sys.argv[2]
def fn(o):
    base = re.sub(r'[^A-Za-z0-9._-]+', '_', o['name'])
    h = hashlib.md5(o['url'].encode()).hexdigest()[:6]
    return f"{o['subj']}/{o['tipo']}/{o['year']}_{o['conv']}_{h}_{base}"
def go(o):
    f = os.path.join(outdir, fn(o)); o['file'] = fn(o)
    if os.path.exists(f) and os.path.getsize(f) > 0: return
    os.makedirs(os.path.dirname(f), exist_ok=True)
    for i in range(4):
        try:
            with urllib.request.urlopen(o['url'], timeout=120) as r: data = r.read()
            open(f, 'wb').write(data); return
        except Exception as e: time.sleep(3*(i+1))
    print('FAIL', o['url'])
with ThreadPoolExecutor(4) as ex: list(ex.map(go, d))
json.dump(d, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
