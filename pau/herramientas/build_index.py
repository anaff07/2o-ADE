"""Genera pau/data/examenes.js a partir de sel.json. Uso: build_index.py sel.json out.js"""
import json, re, sys, collections

d = json.load(open(sys.argv[1]))

def variant(name):
    n = name.lower()
    if 'solap' in n:
        return 'solapamiento'
    if re.search(r'_2\b|_2 |reserva', n):
        return 'reserva'
    return 'principal'

def conv_label(o):
    c = o['conv']
    if c == 'extraordinaria-DANA':
        return 'extra-dana'
    return 'ord' if c == 'ordinaria' else 'ext'

groups = collections.defaultdict(dict)
extras = collections.defaultdict(list)
for o in d:
    url = o['url'].split('?')[0]
    if o['tipo'] in ('examen', 'criterios'):
        k = (o['subj'], o['year'], conv_label(o), variant(o['name']))
        g = groups[k]
        # si hay dos (castellano/valenciano duplicados), guardamos lista
        g.setdefault(o['tipo'], []).append(url)
    else:
        extras[o['subj']].append({'tipo': o['tipo'], 'year': o['year'], 'name': o['name'].replace('.pdf', ''), 'url': url, 'file': o['file']})

out = collections.defaultdict(list)
for (s, y, c, v), g in sorted(groups.items(), key=lambda kv: (kv[0][0], -kv[0][1], kv[0][2], kv[0][3])):
    out[s].append({'y': y, 'c': c, 'v': v, 'ex': g.get('examen', []), 'cr': g.get('criterios', [])})
for s in extras:
    extras[s].sort(key=lambda e: (e['tipo'] != 'modelo', -(e['year'] or 0)))
    for e in extras[s]:
        e.pop('file')

js = 'window.PAU_EXAMENES = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n'
js += 'window.PAU_DOCS = ' + json.dumps(extras, ensure_ascii=False, indent=0) + ';\n'
open(sys.argv[2], 'w').write(js)
for s, v in out.items():
    print(s, len(v), 'convocatorias/variantes;', sum(1 for x in v if x['cr']), 'con criterios;', len(extras[s]), 'docs')
