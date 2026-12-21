"""Regenera en index.html las etiquetas <script> de data/temas/*.js (entre los marcadores TEMAS)."""
import glob, os, re
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
tags = '\n'.join(f'<script src="{f}"></script>' for f in sorted(glob.glob('data/temas/*.js')))
s = open('index.html').read()
if '<!-- TEMAS -->' not in s:
    s = re.sub(r'(<script src="data/temas/[^"]+"></script>\n?)+', '<!-- TEMAS -->\n<!-- /TEMAS -->\n', s, count=1)
s = re.sub(r'<!-- TEMAS -->.*?<!-- /TEMAS -->', f'<!-- TEMAS -->\n{tags}\n<!-- /TEMAS -->', s, flags=re.S)
open('index.html', 'w').write(s)
print(tags.count('<script'), 'temas')
