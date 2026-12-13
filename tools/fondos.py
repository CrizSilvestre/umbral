"""Backgrounds: fuentes/fondo/<name>.jpeg (16:9 pixel-art picture) -> img/fondo/<name>.png
Crops a 2.4:1 band (the shape of the old code-drawn backgrounds, so the CSS keeps working),
brings it down to a pixel size and a limited palette. No keying.
Usage: python3 tools/fondos.py [name ...]   Band centre per background in BANDA (0 = top, 1 = bottom)."""
import sys,os,glob
from PIL import Image
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W,H=360,150
BANDA={'orilla':.62,'ciudad':.6,'campanario':.55,'fondo':.6,'faro':.6,'cuarto':.62,'vacio':.58,'amanecer':.55}
def procesar(nombre,colores=56):
    im=Image.open(os.path.join(RAIZ,'fuentes/fondo',nombre+'.jpeg')).convert('RGB')
    alto=round(im.width*H/W)
    c=BANDA.get(nombre,.6);y0=round(c*im.height-alto/2);y0=max(0,min(im.height-alto,y0))
    im=im.crop((0,y0,im.width,y0+alto)).resize((W,H),Image.BOX)
    q=im.quantize(colors=colores,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB')
    q.save(os.path.join(RAIZ,'img/fondo',nombre+'.png'),optimize=True)
    return q.size
if __name__=='__main__':
    os.makedirs(os.path.join(RAIZ,'img/fondo'),exist_ok=True)
    ns=sys.argv[1:] or [os.path.splitext(os.path.basename(f))[0] for f in glob.glob(os.path.join(RAIZ,'fuentes/fondo/*.jpeg'))]
    for n in ns:print(n,procesar(n))
