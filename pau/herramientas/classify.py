"""Clasifica el inventario por asignatura, año, convocatoria y tipo. Uso: classify.py inv.json out.json"""
import json, re, sys, unicodedata

def norm(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[_\-]+', ' ', s)

SUBJ = {
    'mat': [r'\bmate(_?2)?\b', r'\bmat\b', r'matematicas ii\b', r'^matematicas\b(?!.*(aplicad|ccss|sociales))', r'\bmatematiques\b(?!.*(aplicad|social))', r'acta matematicas(?!.*(aplic|social|ccss))', r'\bmatematicas\b(?!.*(aplic|social|ccss|cs\b))'],
    'fis': [r'\bfisi\b', r'\bfis\b', r'\bfisica\b'],
    'dib': [r'\bdite\b', r'\bdte\b', r'dibujo tecnico', r'dibuix tecnic'],
    'cast': [r'\bcast\b', r'\bcas\b', r'castellan'],
    'ing': [r'\bingl\b', r'\bing\b', r'ingles', r'angles', r'\benglish\b'],
    'hfil': [r'\bhfil\b', r'\bhfi\b', r'historia de la filosof', r'historia filosof', r'historia de la filosof', r'hist.*filosof', r'^filosofia'],
    'hesp': [r'\bhesp\b', r'\bhes\b', r'historia de espana', r'historia espana', r'historia d.espanya', r'^historia\b(?!.*(arte|art|filosof|musica|mon|mundo))'],
}
EXCL = re.compile(r'macs|\bmcs\b|aplicad|sociales|\bmoca\b|\bhart\b|\bhar\b|arte|\bhmus\b|musica|dibujo artistic|\bdart\b|\bdtap\b|geol|\bgel\b')

def subject(n):
    if EXCL.search(n):
        return None
    for k, pats in SUBJ.items():
        if any(re.search(p, n) for p in pats):
            return k
    return None

out = []
for x in json.load(open(sys.argv[1])):
    n = norm(x['name'])
    p = norm(' / '.join(x['path']))
    s = subject(n)
    if not s:
        continue
    leaf = norm(x['path'][-1]) if x['path'] else ''
    if 'acta' in n or 'materias curso' in leaf or 'actas' in leaf:
        tipo = 'acta'
    elif 'modelo' in n:
        tipo = 'modelo'
    elif re.search(r'criteri|solucion|correcc', n) or 'criterios' in leaf:
        tipo = 'criterios'
    else:
        tipo = 'examen'
    m = re.search(r'(20\d\d)', leaf) or re.search(r'(20\d\d)', n)
    year = int(m.group(1)) if m else None
    m2 = re.search(r'\b(2[0-6]|1\d)\b', n) if not m else None
    if year is None and m2:
        year = 2000 + int(m2.group(1))
    if re.search(r'extraordinaria|julio|juliol|septiembre|setembre|\bjul', leaf + ' ' + n):
        conv = 'extraordinaria'
    else:
        conv = 'ordinaria'
    if 'dana' in n or 'dana' in leaf:
        conv = 'extraordinaria-DANA'
    if tipo == 'acta':
        m = re.search(r'curso (20\d\d)', leaf) or re.search(r'(20\d\d)', n)
        year = int(m.group(1)) if m else year
    if tipo == 'modelo':
        year = 2026 if '2026' in n else (2025 if '2025' in n else year)
    out.append(dict(x, subj=s, tipo=tipo, year=year, conv=conv))

json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
import collections
c = collections.Counter((o['subj'], o['tipo']) for o in out)
for k, v in sorted(c.items()):
    print(k, v)
print(len(out))
