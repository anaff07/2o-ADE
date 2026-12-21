#!/usr/bin/env python3
"""Descarga imágenes de Wikimedia Commons con licencia libre para la app.

Uso: python3 imgs.py lista.txt ../img ../data/imagenes.js
Cada línea de lista.txt:  clave | cat:Nombre de categoría   (usa la imagen principal de la ficha)
                          clave | file:Nombre_de_archivo.jpg
Opcional, tras otra barra, el ancho (500 por defecto, 960 para portadas).
Solo acepta dominio público, CC0, CC BY y CC BY-SA. Guarda autor y licencia para los créditos.
"""
import signal, urllib.error, hashlib, json, os, re, subprocess, sys, time, urllib.parse, urllib.request, html

UA = 'StudyNotesImageFetcher/1.0 (low-volume educational use)'
OK = re.compile(r'^(public domain|pd|cc0|cc[- ]by(-sa)?( \d\.\d)?( [a-z-]+)?)$', re.I)


def get(url, tries=4):
    for i in range(tries):
        try:
            time.sleep(3)  # ritmo bajo: Wikimedia limita a los clientes automáticos
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=40) as r:
                return r.read()
        except urllib.error.HTTPError as e:  # 404: no existe, no reintentar
            if e.code == 404:
                raise
            time.sleep(60 * (i + 1) if e.code == 429 else 3 * (i + 1)); err = e
        except Exception as e:  # red: espera y reintenta
            time.sleep(3 * (i + 1))
            err = e
    raise err


def page(title):
    return get('https://commons.wikimedia.org/wiki/' + urllib.parse.quote(title.replace(' ', '_'))).decode('utf8', 'ignore')


def txt(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def from_cat(cat, persona=False):
    s = page('Category:' + cat)
    i = s.find('wdinfobox')
    if i < 0:
        return None
    caja = s[i:i + 9000]
    if persona and not re.search(r'[Bb]irth|[Nn]acimiento', s[i:i + 30000]):
        return None  # la categoría encontrada no es de una persona (p. ej., un lago con su nombre)
    m = re.search(r'href="/wiki/(File:[^"]+)"', caja)
    return urllib.parse.unquote(m.group(1))[5:] if m else None


def buscar_cat(q):
    """Si la categoría no existe con ese nombre, usa el buscador de Commons (solo categorías) y prueba la primera."""
    s = get('https://commons.wikimedia.org/w/index.php?title=Special:Search&ns14=1&fulltext=1&search=' + urllib.parse.quote(q)).decode('utf8', 'ignore')
    persona = all(w[:1].isupper() for w in q.split())  # «Manuel Godoy» sí; «The Second of May 1808» no
    for m in re.findall(r'mw-search-result-heading"><a href="/wiki/Category:([^"]+)"', s)[:2]:
        try:
            n = from_cat(urllib.parse.unquote(m), persona)
            if n:
                return n
        except urllib.error.HTTPError:
            pass
    return None


def info(name):
    s = page('File:' + name)
    lic = [txt(x) for x in re.findall(r'class="licensetpl&#95;short"[^>]*>(.*?)</span>', s)]
    aut = ''
    i = s.find('id="fileinfotpl&#95;aut"')
    if i >= 0:
        seg = re.sub(r'<style.*?</style>', '', s[i:i + 20000], flags=re.S)
        seg = seg[seg.find('</td>') + 5:]
        f = re.search(r'class="fn"[^>]*>(.*?)</(span|div|a)>', seg, re.S) or re.search(r'id="creator"[^>]*>(.*?)</(span|div)>', seg, re.S)
        aut = txt(f.group(1)) if f else txt(seg[:seg.find('</td>')])
    aut = 'Autor desconocido' if re.search(r'unknown|desconocid|anonym', aut, re.I) else aut[:90] or 'Wikimedia Commons'
    m = re.search(r'class="fullImageLink"[^>]*><a href="([^"?]+)', s)
    src = m.group(1) if m else None
    w = re.search(r'class="fileInfo">([\d.,]+) × ([\d.,]+)', s)
    width = int(re.sub(r'[.,]', '', w.group(1))) if w else 9999
    return lic, aut, src, width


def thumb(src, width, want):
    if width <= want:
        return src
    p = src.split('/wikipedia/commons/')[1]
    name = p.split('/')[-1]
    ext = '.jpg' if name.lower().endswith(('.tif', '.tiff')) else ''
    if name.lower().endswith('.svg'):
        ext = '.png'
    return f'https://upload.wikimedia.org/wikipedia/commons/thumb/{p}/{want}px-{name}{ext}'


def save(data, outjs):
    with open(outjs, 'w') as f:
        f.write('/* Créditos de las imágenes (Wikimedia Commons, licencias libres). Generado por herramientas/imgs.py */\nwindow.PAU_IMG = ' + json.dumps(data, ensure_ascii=False, indent=0) + ';\n')


def main(lista, outdir, outjs):
    os.makedirs(outdir, exist_ok=True)
    data = {}
    if os.path.exists(outjs):
        m = re.search(r'=\s*(\{.*\});?\s*$', open(outjs).read(), re.S)
        if m:
            data = json.loads(m.group(1))
    for line in open(lista):
        line = line.split('#')[0].strip()
        if not line:
            continue
        parts = [x.strip() for x in line.split('|')]
        key, srcspec = parts[0], parts[1]
        want = int(parts[2]) if len(parts) > 2 else 500
        if key in data and os.path.exists(f'{outdir}/{key}.jpg'):
            continue
        def _limite(*_):
            raise TimeoutError('más de 240 s')
        signal.signal(signal.SIGALRM, _limite)
        signal.alarm(240)  # nunca quedarse colgado en una imagen
        try:
            if srcspec.startswith('cat:'):
                try:
                    name = from_cat(srcspec[4:])
                except urllib.error.HTTPError:
                    name = None
                name = name or buscar_cat(srcspec[4:])
            else:
                name = srcspec[5:]
            if not name:
                print('SIN IMAGEN', key, srcspec); continue
            lic, aut, src, width = info(name)
            if not lic or not any(OK.match(l) for l in lic):
                print('LICENCIA NO VÁLIDA', key, name, lic); continue
            raw = get(thumb(src, width, want))
            tmp = f'{outdir}/.{key}.tmp'
            open(tmp, 'wb').write(raw)
            subprocess.run(['python3', '-c', f'''
from PIL import Image
im=Image.open({tmp!r});im=im.convert("RGB")
if im.width>{want}: im=im.resize(({want},round(im.height*{want}/im.width)))
im.save({f"{outdir}/{key}.jpg"!r},quality=80,optimize=True,progressive=True)'''], check=True)
            os.remove(tmp)
            lic1 = next(l for l in lic if OK.match(l))
            data[key] = {'f': name, 'aut': aut, 'lic': lic1,
                         'url': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(name.replace(' ', '_'))}
            print('OK', key, '←', name, '·', lic1)
            save(data, outjs)
            time.sleep(1)
        except Exception as e:
            print('ERROR', key, srcspec, e)
        finally:
            signal.alarm(0)
    save(data, outjs)


if __name__ == '__main__':
    main(*sys.argv[1:4])
