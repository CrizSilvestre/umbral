"""Card illustrations: fuentes/cartas/<motif>.jpeg (monochrome art on black) -> img/cartas/<motif>.png
Fits the subject into the card's art window (59x28, shown at x2 like the frame), with a few grey levels
and ordered dithering so it reads as pixel art. The game tints it with the card colour.
Usage: python3 tools/cartas.py [motif ...]"""
import sys,os,glob
from PIL import Image,ImageOps,ImageFilter
import numpy as np
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W,H=59,28
BAYER=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.5
def procesar(src,dst,niveles=6):
    im=Image.open(src).convert('L')
    a=np.asarray(im).astype(float)
    m=a>40
    ys,xs=np.where(m)
    if len(xs):
        x0,x1=np.percentile(xs,[1,99]);y0,y1=np.percentile(ys,[1,99])
        pad=0.04*max(x1-x0,y1-y0)
        im=im.crop((int(max(0,x0-pad)),int(max(0,y0-pad)),int(min(im.width,x1+pad)),int(min(im.height,y1+pad))))
    # fit into the window (contain), centred, over black
    k=min(W*4/im.width,H*4/im.height)
    big=im.resize((max(1,int(im.width*k)),max(1,int(im.height*k))),Image.LANCZOS)
    lienzo=Image.new('L',(W*4,H*4),0);lienzo.paste(big,((W*4-big.width)//2,(H*4-big.height)//2))
    pe=lienzo.resize((W,H),Image.BOX)
    pe=ImageOps.autocontrast(pe,cutoff=1)
    v=np.asarray(pe).astype(float)/255
    v=np.clip(v**0.9,0,1)
    t=np.tile(BAYER,(H//4+1,W//4+1))[:H,:W]
    q=np.floor(v*(niveles-1)+.5+t*.9)/(niveles-1)
    q=np.clip(q,0,1)
    out=Image.fromarray((q*255).astype(np.uint8),'L').convert('RGBA')
    out.save(dst)
    return out.size
if __name__=='__main__':
    nombres=sys.argv[1:] or [os.path.splitext(os.path.basename(f))[0] for f in glob.glob(os.path.join(RAIZ,'fuentes/cartas/*.jpeg'))]
    for n in nombres:
        print(n,procesar(os.path.join(RAIZ,'fuentes/cartas',n+'.jpeg'),os.path.join(RAIZ,'img/cartas',n+'.png')))
