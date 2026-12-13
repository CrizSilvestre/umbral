"""Archive images: fuentes/arc/<id>.jpeg -> img/arc/<id>.png
No keying: the whole picture is kept (stained glass on black, crayon drawing on paper).
It is brought down to a small pixel size and a limited palette so it matches the game's pixel art.
Usage: python3 tools/archivo.py [id ...]"""
import sys,os,glob
from PIL import Image
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ANCHO=176
def procesar(src,dst,ancho=ANCHO,colores=40):
    im=Image.open(src).convert('RGB')
    h=round(im.height*ancho/im.width)
    pe=im.resize((ancho,h),Image.BOX)
    q=pe.quantize(colors=colores,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB')
    q.save(dst,optimize=True)
    return q.size
if __name__=='__main__':
    ids=sys.argv[1:] or [os.path.splitext(os.path.basename(f))[0] for f in glob.glob(os.path.join(RAIZ,'fuentes/arc/*.jpeg'))]
    for i in ids:
        print(i,procesar(os.path.join(RAIZ,'fuentes/arc',i+'.jpeg'),os.path.join(RAIZ,'img/arc',i+'.png')))
