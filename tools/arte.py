#!/usr/bin/env python3
"""arte.py: builds img/spr/*.png from fuentes/ following tools/arte.json.
Usage: python3 tools/arte.py [name ...]   (no names = all)
Also writes docs/capturas/arte-hoja.png with everything side by side (×2)."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pixelar import pixelar
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
man = json.load(open(os.path.join(R, 'tools', 'arte.json')))
quien = sys.argv[1:] or list(man)
for k in quien:
    o = man[k]
    src = os.path.join(R, 'fuentes', o['src'])
    img, info = pixelar(src, o.get('alto', 96), o.get('colores', 28), o.get('espejo', False), o.get('rejilla', 'auto'),
                        not o.get('sin_contorno', False), tuple(o['recorte']) if o.get('recorte') else None,
                        o.get('tol', 0.16), o.get('ancho_max'), o.get('conserva_verde', False), o.get('margen', 0.25))
    img.save(os.path.join(R, 'img', 'spr', k + '.png'), optimize=True)
    print(k, json.dumps(info))
# contact sheet
ims = [(k, Image.open(os.path.join(R, 'img', 'spr', k + '.png'))) for k in man if os.path.exists(os.path.join(R, 'img', 'spr', k + '.png'))]
if ims:
    esc = 2; pad = 6; W = 1600; x = y = 0; fila = 0; pos = []
    for k, im in ims:
        w, h = im.width * esc, im.height * esc
        if x + w > W: x = 0; y += fila + pad; fila = 0
        pos.append((im, x, y)); x += w + pad; fila = max(fila, h)
    hoja = Image.new('RGBA', (W, y + fila), (18, 16, 24, 255))
    for im, x, y in pos:
        hoja.alpha_composite(im.resize((im.width * esc, im.height * esc), Image.NEAREST), (x, y))
    os.makedirs(os.path.join(R, 'docs', 'capturas'), exist_ok=True)
    hoja.convert('RGB').save(os.path.join(R, 'docs', 'capturas', 'arte-hoja.png'))
