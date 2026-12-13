"use strict";
/* ============ motor de pixel art: formas con sombreado + contorno ============ */
/* rampas de 4 tonos con desplazamiento de tono (sombras frías, luces cálidas), tomadas de la paleta
   Resurrect 64 de Kerrie Lake (lospec.com/palette-list/resurrect-64) más algún negro extra para el horror */
const RAMP={
 void:['#0e0a12','#1a1220','#2e222f','#3e3546'],
 cloak:['#1a1220','#2e222f','#3e3546','#625565'],
 umbra:['#1c1533','#323353','#484a77','#a884f3'],
 glowV:['#6b3e75','#905ea9','#a884f3','#eaaded'],
 steel:['#484a77','#7f708a','#9babb2','#e8f4ee'],
 skin:['#694f62','#966c6c','#ab947a','#fdcbb0'],
 ash:['#1a1220','#2e222f','#3e3546','#625565'],
 blood:['#45293f','#6e2727','#b33831','#ea4f36'],
 ember:['#6e2727','#b33831','#fb6b1d','#f9c22b'],
 flesh:['#45293f','#7a3045','#cf657f','#fca790'],
 iris:['#0b5e65','#0b8a8f','#0eaf9b','#8ff8e2'],
 iron:['#1c1a2a','#323353','#484a77','#9babb2'],
 bronze:['#45293f','#9e4539','#cd683d','#fbb954'],
 verd:['#165a4c','#239063','#1ebc73','#91db69'],
 drown:['#1f2a2a','#374e4a','#547e64','#92a984'],
 weed:['#16241c','#165a4c','#239063','#91db69'],
 salt:['#625565','#9babb2','#c7dcd0','#ffffff'],
 smoke:['#1a1220','#2e222f','#3e3546','#7f708a'],
 web:['#2e222f','#45293f','#6b3e75','#a24b6f'],
 gold:['#7a3045','#cd683d','#f9c22b','#fbff86'],
 fur:['#323353','#484a77','#7f708a','#c7dcd0'],
 lantern:['#9e4539','#f79617','#f9c22b','#fbff86'],
 crow:['#100c16','#1a1220','#2e222f','#625565'],
 ochre:['#4c3e24','#9e4539','#cd683d','#e6904e'],
 teal:['#0b5e65','#0b8a8f','#0eaf9b','#8ff8e2']
};
const OUT='#06050b';
/* contorno selectivo: el borde toma el tono más oscuro de la rampa vecina, oscurecido, en vez de negro puro */
const SELOUT={};
function selout(r){if(SELOUT[r])return SELOUT[r];const h=RAMP[r][0],n=parseInt(h.slice(1),16),o=[16,8,0].map(k=>Math.round(((n>>k)&255)*.42+6*.58));return SELOUT[r]='#'+o.map(v=>v.toString(16).padStart(2,'0')).join('')}
function lienzo(W,H,remap){
 const buf=new Array(W*H).fill(null);
 const set=(x,y,r,l)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H)return;buf[y*W+x]=r?{r:(remap&&remap[r])||r,l}:null};
 const lvl=(nx,ny)=>{const s=-(nx*.55+ny*.85);return s>.6?3:s>-.05?2:s>-.62?1:0};
 const g={W,H,buf,
  e(cx,cy,rx,ry,r){for(let y=Math.floor(cy-ry-1);y<=Math.ceil(cy+ry+1);y++)for(let x=Math.floor(cx-rx-1);x<=Math.ceil(cx+rx+1);x++){const nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry;if(nx*nx+ny*ny<=1)set(x,y,r,lvl(nx,ny))}},
  ex(cx,cy,rx,ry){for(let y=Math.floor(cy-ry-1);y<=Math.ceil(cy+ry+1);y++)for(let x=Math.floor(cx-rx-1);x<=Math.ceil(cx+rx+1);x++){const nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry;if(nx*nx+ny*ny<=1)set(x,y,null)}},
  r(x,y,w,h,r){for(let j=0;j<h;j++)for(let i=0;i<w;i++){const nx=w>1?i/(w-1)*2-1:0,ny=h>1?j/(h-1)*2-1:0;set(x+i,y+j,r,lvl(nx*.8,ny*.8))}},
  poly(pts,r){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[a,b]of pts){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
   for(let y=Math.floor(y0);y<=Math.ceil(y1);y++)for(let x=Math.floor(x0);x<=Math.ceil(x1);x++){const px=x+.5,py=y+.5;let ins=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))ins=!ins}
    if(ins){const nx=x1>x0?(px-x0)/(x1-x0)*2-1:0,ny=y1>y0?(py-y0)/(y1-y0)*2-1:0;set(x,y,r,lvl(nx*.85,ny*.85))}}},
  p(x,y,r,l=2){set(x,y,r,l)},
  l(x0,y0,x1,y1,r,l=2){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){set(x0,y0,r,l);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}
 };
 return g;
}
function hornear(W,H,frames,fn,remap,contorno=true){
 const c=document.createElement('canvas');c.width=W*frames;c.height=H;const x=c.getContext('2d');
 for(let f=0;f<frames;f++){
  const g=lienzo(W,H,remap);fn(g,f);const b=g.buf;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const v=b[j*W+i];
   if(v){x.fillStyle=RAMP[v.r][v.l];x.fillRect(f*W+i,j,1,1)}
   else if(contorno){const n=(i>0&&b[j*W+i-1])||(i<W-1&&b[j*W+i+1])||(j>0&&b[(j-1)*W+i])||(j<H-1&&b[(j+1)*W+i]);if(n){x.fillStyle=selout(n.r);x.fillRect(f*W+i,j,1,1)}}}
 }
 return c;
}

