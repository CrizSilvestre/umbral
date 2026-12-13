"use strict";
/* =====================================================================================
   ESCULTOR (v6): pixel art 2.5D esculpido.
   Cada sprite se modela con volúmenes (elipsoides, cápsulas, tornos, telas, cajas y huecos)
   sobre un búfer de profundidad con normales. Después se ilumina (luz principal, contraluz frío,
   oclusión ambiental y sombras propias proyectadas), se cuantiza a rampas de 8 tonos con tramado
   ordenado y se contornea (contorno selectivo + líneas internas donde salta la profundidad).
   Es la idea de «modelo 3D → pixel art» de juegos como Dead Cells, pero hecho a mano en código.
   Guarda también normales y material por píxel para la luz dinámica del escenario (luz6.js).
   ===================================================================================== */
const TAU=Math.PI*2;
const hex2rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const rgb2hex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
/* OKLab para interpolar rampas sin que los medios tonos se ensucien */
const _lin=c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4};
const _del=c=>255*(c<=.0031308?12.92*c:1.055*Math.max(0,c)**(1/2.4)-.055);
function aOk([r,g,b]){r=_lin(r);g=_lin(g);b=_lin(b);const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]}
function deOk([L,a,b]){const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[_del(4.0767416621*l-3.3077115913*m+.2309699292*s),_del(-1.2684380046*l+2.6097574011*m-.3413193965*s),_del(-.0041960863*l-.7034186147*m+1.707614701*s)]}
/* rampa de N tonos interpolada en OKLab entre anclas (de la sombra a la luz) */
function rampa(anclas,N=8){const A=anclas.map(h=>aOk(hex2rgb(h)));const out=[];
 for(let i=0;i<N;i++){const t=i/(N-1)*(A.length-1),k=Math.min(A.length-2,Math.floor(t)),f=t-k;out.push(deOk(A[k].map((v,j)=>v+(A[k+1][j]-v)*f)).map(Math.round))}return out}
/* tiñe una rampa hacia un color de luz (más en los tonos altos): para la luz dinámica */
function tenir(R,col,fuerza){const C=aOk(col);return R.map((c,i)=>{const o=aOk(c),w=fuerza*(.25+.75*i/(R.length-1));return deOk([o[0]+(C[0]-o[0])*w*.25,o[1]+(C[1]-o[1])*w,o[2]+(C[2]-o[2])*w]).map(Math.round)})}

/* ---------------- materiales ----------------
   d: tramado (0 limpio … 1 mucho) · r: rugosidad (ruido en normales) · s: brillo especular
   e: emisivo (no recibe sombra) · sss: la sombra se tiñe (cera, carne) · amb: luz ambiente propia */
const MAT6={};const MATL=[null];
function mat6(k,anclas,o={}){MAT6[k]=Object.assign({k,id:MATL.length,R:rampa(anclas),d:.32,r:0,s:0,e:0,amb:0},o);MATL.push(MAT6[k]);return MAT6[k]}
/* sombras: negros violáceos; luces: hueso cálido. Paleta propia «Umbral» (tonos elegidos a mano). */
mat6('negro',['#07060b','#110e17','#1d1826','#2c2536','#3f3649']);
mat6('tela',['#09080d','#16121c','#262030','#3b3346','#5a5068','#857a92'],{d:.22});
mat6('telaR',['#0d0608','#2a0d12','#521820','#83242a','#b8423a','#e06a4e'],{d:.22});         // terciopelo rojo
mat6('telaA',['#06080f','#111a2b','#1d3048','#2f4d6b','#4f7896','#8fb2c4'],{d:.22});         // paño azul marino
mat6('telaV',['#0a0614','#1b1034','#33205e','#53368e','#8164c4','#c2a8f2'],{d:.22});         // violeta umbrío
mat6('lino',['#2a2420','#4e443b','#7a6d5d','#a89a82','#d5c9ae','#f4ecd6'],{d:.3});           // sudario, vendas
mat6('hueso',['#1a1513','#3b322b','#6b5c4c','#a39079','#d8c8a8','#fbf4de'],{d:.28,s:.15});
mat6('cera',['#2b1d14','#5e3f26','#9b6d43','#d1a46a','#f2d59a','#fff6d6'],{d:.2,s:.35,sss:.35});
mat6('carne',['#1a0a0e','#40161c','#73302f','#a85a4c','#d68e74','#f5c2a2'],{d:.25,s:.2,sss:.3});
mat6('palida',['#16101a','#3a2b36','#6a5359','#9d8580','#cbb8a8','#efe4d4'],{d:.25,s:.12,sss:.2}); // piel de difunto
mat6('ahogada',['#071413','#15302c','#2b5048','#4f7b68','#86a98c','#c6dcbf'],{d:.3,s:.3,r:.25,sss:.2});
mat6('sangre',['#120306','#3a070d','#6c0f17','#a01d22','#d4392f','#ff6a4d'],{d:.15,s:.5});
mat6('oro',['#1c1206','#4a300c','#86581a','#c18b2c','#ecc45a','#fff3b0'],{d:.18,s:.85});
mat6('bronce',['#0d1d1b','#1d3e38','#346a5b','#57997c','#8fc5a0','#d6f0d0'],{d:.3,s:.45,r:.3}); // bronce con verdín
mat6('hierro',['#0b0a0e','#1c1b24','#33323f','#545566','#83889a','#c3c9d6'],{d:.25,s:.7,r:.15});
mat6('oxido',['#140c0b','#33201b','#5c3527','#8c5435','#bd7d48','#e3ad73'],{d:.4,r:.5,s:.1});
mat6('madera',['#0f0a08','#26190f','#43301d','#66492b','#8f6a40','#b9925f'],{d:.25,r:.35});
mat6('piedra',['#0c0b10','#1b1a22','#2e2c37','#46434f','#65616c','#8f8a92'],{d:.45,r:.55});
mat6('sal',['#2b3236','#55656a','#86979a','#b5c4c3','#dfe8e4','#ffffff'],{d:.3,r:.35,s:.3});
mat6('mar',['#03090d','#0a1d26','#123544','#20535f','#3f7d82','#8ac3bd'],{d:.35,s:.6});
mat6('alga',['#06100b','#10251a','#1d4128','#2f6236','#4e8a43','#8bb85f'],{d:.3,r:.25});
mat6('ceniza',['#0d0b0d','#1f1b1e','#36302f','#544b46','#7d716a','#ada196'],{d:.4,r:.4});
mat6('humo',['#08070d','#13111c','#22202f','#363449','#55536b','#86849c'],{d:.5});
mat6('ocre',['#1b0e07','#4b2410','#83401a','#bc6a27','#e59b42','#ffd27c'],{d:.25});
mat6('polilla',['#120d0c','#2f2421','#56433a','#816a58','#ad977e','#ddcdb2'],{d:.35,r:.2});
mat6('pluma',['#060509','#100d14','#1c1823','#2d2836','#45404f','#6d6878'],{d:.3,r:.15});
mat6('pelo',['#0a0708','#1b1214','#2e1f1f','#47302b','#694838','#94684d'],{d:.25,r:.2});
mat6('peloN',['#04040a','#0b0c17','#141729','#20263f','#323d61','#56679a'],{d:.2,s:.35});
mat6('peloR',['#0c0405','#2a0b08','#4f170d','#7d2a12','#b4481a','#e5772b'],{d:.2,s:.3});
mat6('peloV',['#030a08','#0a1a16','#122d26','#1d453a','#2f6655','#4f9077'],{d:.2,s:.3});
mat6('cuero',['#060406','#130d0d','#241815','#38261d','#523726','#744f35'],{d:.2,s:.4});
mat6('sudadera',['#040307','#0a0910','#13111a','#1e1b28','#2e2a3b','#454057'],{d:.18});
mat6('gris',['#0e0d12','#1e1c25','#33303c','#4f4b58','#736e7c','#9d97a5'],{d:.2});
mat6('vaquero',['#05060b','#0c1020','#151d33','#20304d','#2f466a','#466389'],{d:.25,r:.15});
mat6('sombraviva',['#020105','#07040f','#0d081c','#160d2c','#22143f','#341e5a'],{d:.3,ce:[150,96,255]});
mat6('peloB',['#1d1a1f','#3d3a42','#615e68','#8b8892','#b9b6bd','#e6e4e8'],{d:.25,r:.2});   // canas
mat6('umbra',['#05040c','#0f0b22','#1d1645','#2f2471','#4d3aa6','#8a74e6'],{d:.35});         // sombra viva
mat6('vidrio',['#0a0d1c','#1b2350','#2e3f86','#5470b8','#93b0e0','#e8f2ff'],{d:.15,s:.9});
mat6('farol',['#3a1606','#8a3a0a','#d06a12','#f3a42a','#ffd665','#fffbe0'],{e:1});           // luz de farol (emisiva)
mat6('fuego',['#40070a','#8e1a0c','#d9420f','#fb8a1e','#ffd04a','#fffbd2'],{e:1});
mat6('espectro',['#0b1c26','#174a5c','#2b8a96','#56c4c0','#a6eedc','#f2fff8'],{e:1});        // fuego fatuo
mat6('violeta',['#1a0b33','#3b1a73','#6d3ac0','#a170f0','#d4b2ff','#fbf0ff'],{e:1});
mat6('lagrima',['#0b2433','#1d4f6b','#3f86a3','#7cc0d4','#bfe8ef','#ffffff'],{e:1});
mat6('blanco',['#8a8a96','#b3b3bd','#d4d4dc','#ececf2','#fbfbff','#ffffff'],{e:1});
mat6('papel',['#3b3226','#6b5b45','#9c8667','#c9b590','#e8dabb','#fbf5e4'],{d:.3});
mat6('rosa',['#1f0d16','#4a1d33','#7a3456','#ad5a7f','#d98fae','#fbcadb'],{d:.25});
mat6('verde',['#07120c','#123020','#1f5235','#33774b','#5aa667','#9fd690'],{d:.25});
mat6('lana',['#2a0f0f','#5a1d1d','#8c2f2a','#b9483a','#dd7356','#f6a985'],{d:.35,r:.4});

/* gemelos brillantes: cada material tiene una pareja rara para las variantes ✧ */
const BRILLO6={tela:'telaV',telaR:'telaA',telaA:'telaR',telaV:'oro',lino:'sal',hueso:'oro',cera:'espectro',carne:'rosa',palida:'sal',ahogada:'violeta',sangre:'lagrima',oro:'vidrio',bronce:'oro',hierro:'oro',oxido:'bronce',madera:'peloB',piedra:'vidrio',sal:'oro',mar:'rosa',alga:'telaV',ceniza:'sal',humo:'telaV',ocre:'espectro',polilla:'telaA',pluma:'umbra',pelo:'peloB',peloB:'oro',umbra:'oro',vidrio:'oro',farol:'espectro',fuego:'violeta',espectro:'fuego',violeta:'farol',lagrima:'fuego',papel:'oro',rosa:'verde',verde:'rosa',lana:'telaA',negro:'umbra'};

/* ---------------- ruido (valor 2D, estable por sprite) ---------------- */
function hash2(x,y,s){let h=(x*374761393+y*668265263+s*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function ruido2(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
 const a=hash2(xi,yi,s),b=hash2(xi+1,yi,s),c=hash2(xi,yi+1,s),d=hash2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,s){return ruido2(x,y,s)*.55+ruido2(x*2.1,y*2.1,s+7)*.3+ruido2(x*4.3,y*4.3,s+13)*.15}
const BAYER4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];

/* ---------------- el lienzo esculpible ---------------- */
const NEG=-1e9;
function lienzo6(W,H){
 const N=W*H,S={W,H,Z:new Float32Array(N).fill(NEG),NX:new Float32Array(N),NY:new Float32Array(N),NZ:new Float32Array(N),M:new Uint8Array(N),F:new Uint8Array(N),LV:new Int8Array(N).fill(-1),EC:new Int32Array(N).fill(-1),m:1,k:0,fl:0,sem:7};
 /* escribe una muestra de superficie con unión suave (k = radio de mezcla) */
 const put=(i,z,nx,ny,nz,m,k,fl)=>{const zo=S.Z[i];
  if(zo===NEG||z>zo+k){S.Z[i]=z;S.NX[i]=nx;S.NY[i]=ny;S.NZ[i]=nz;S.M[i]=m;S.F[i]=fl;S.LV[i]=-1;S.EC[i]=-1;return}
  if(k>0&&z>zo-k){const h=.5+.5*(z-zo)/k,ax=S.NX[i]*(1-h)+nx*h,ay=S.NY[i]*(1-h)+ny*h,az=S.NZ[i]*(1-h)+nz*h,l=Math.hypot(ax,ay,az)||1;
   S.NX[i]=ax/l;S.NY[i]=ay/l;S.NZ[i]=az/l;S.Z[i]=Math.max(z,zo)+k*h*(1-h)*.6;if(h>.5){S.M[i]=m;S.F[i]=fl;S.LV[i]=-1;S.EC[i]=-1}}};
 const opt=o=>{const m=o&&o.m!=null?(typeof o.m==='string'?MAT6[o.m].id:o.m):S.m;return[m,o&&o.k!=null?o.k:S.k,o&&o.fl!=null?o.fl:S.fl]};
 /* facetas: cuantiza la normal en n caras (cristales, gemas, piedra tallada) */
 const fac=(o,nx,ny,nz)=>{if(!o||!o.facetas)return[nx,ny,nz];const n=o.facetas,a=Math.atan2(ny,nx),q=Math.round(a/(TAU/n))*(TAU/n)+(o.giroF||0),r=Math.hypot(nx,ny),rz=nz>.92?1:nz;const R2=Math.min(1,r>0.05?Math.max(r,.55):r);const zz=rz===1?1:Math.sqrt(Math.max(0,1-R2*R2));return rz===1?[0,0,1]:[Math.cos(q)*R2,Math.sin(q)*R2,zz]};
 const caja2=(x0,y0,x1,y1)=>[Math.max(0,Math.floor(x0)),Math.max(0,Math.floor(y0)),Math.min(W-1,Math.ceil(x1)),Math.min(H-1,Math.ceil(y1))];
 const s={W,H,S,
  m(k){S.m=MAT6[k].id;return s},k(v){S.k=v;return s},fl(v){S.fl=v;return s},sem(v){S.sem=v;return s},
  /* elipsoide (rot = giro en el plano, en radianes) */
  elip(cx,cy,cz,rx,ry,rz,o){const[m,k,fl]=opt(o),rot=o&&o.rot||0,c=Math.cos(rot),sn=Math.sin(rot),R=Math.max(rx,ry);
   const[a,b,e,f]=caja2(cx-R-1,cy-R-1,cx+R+1,cy+R+1);
   for(let y=b;y<=f;y++)for(let x=a;x<=e;x++){const dx=x+.5-cx,dy=y+.5-cy,u=(dx*c+dy*sn)/rx,v=(-dx*sn+dy*c)/ry,d=u*u+v*v;if(d>1)continue;
    const w=Math.sqrt(1-d),lx=u/rx,ly=v/ry,lz=w/rz,nx=lx*c-ly*sn,ny=lx*sn+ly*c,l=Math.hypot(nx,ny,lz);const[fx,fy,fz]=fac(o,nx/l,ny/l,lz/l);put(y*W+x,cz+w*rz,fx,fy,fz,m,k,fl)}return s},
  esf(cx,cy,cz,r,o){return s.elip(cx,cy,cz,r,r,r,o)},
  /* cápsula cónica entre dos puntos 3D (miembros, cuernos, tentáculos) */
  cap(x0,y0,z0,x1,y1,z1,r0,r1,o){const[m,k,fl]=opt(o),R=Math.max(r0,r1);const[a,b,e,f]=caja2(Math.min(x0,x1)-R-1,Math.min(y0,y1)-R-1,Math.max(x0,x1)+R+1,Math.max(y0,y1)+R+1);
   const vx=x1-x0,vy=y1-y0,L2=vx*vx+vy*vy||1e-6;
   for(let y=b;y<=f;y++)for(let x=a;x<=e;x++){const px=x+.5,py=y+.5;let t=((px-x0)*vx+(py-y0)*vy)/L2;t=t<0?0:t>1?1:t;
    const cx=x0+vx*t,cy=y0+vy*t,cz=z0+(z1-z0)*t,r=r0+(r1-r0)*t,dx=px-cx,dy=py-cy,d2=dx*dx+dy*dy;if(d2>r*r||r<=0)continue;
    const w=Math.sqrt(r*r-d2);const[fx,fy,fz]=fac(o,dx/r,dy/r,w/r);put(y*W+x,cz+w,fx,fy,fz,m,k,fl)}return s},
  /* cadena de cápsulas: [[x,y,z,r],...] */
  tubo(P,o){for(let i=0;i<P.length-1;i++){const[a,b,c,r0]=P[i],[d,e,f,r1]=P[i+1];s.cap(a,b,c,d,e,f,r0,r1,o)}return s},
  /* torno: superficie de revolución alrededor de un eje vertical (campanas, velas, cuerpos, cascos) */
  torno(cx,cz,perfil,o){const[m,k,fl]=opt(o),dz=o&&o.dz||1,y0=perfil[0][0],y1=perfil[perfil.length-1][0];
   const Rr=y=>{if(y<=y0)return perfil[0][1];if(y>=y1)return perfil[perfil.length-1][1];for(let i=0;i<perfil.length-1;i++){const[a,ra]=perfil[i],[b,rb]=perfil[i+1];if(y>=a&&y<=b){const t=(y-a)/(b-a||1),q=t*t*(3-2*t);return ra+(rb-ra)*(o&&o.lineal?t:q)}}return 0};
   const Rmax=Math.max(...perfil.map(p=>p[1]));const[a,b,e,f]=caja2(cx-Rmax-1,y0,cx+Rmax+1,y1);
   for(let y=b;y<=f;y++){const py=y+.5;if(py<y0||py>y1)continue;const r=Rr(py);if(r<=0)continue;const dr=(Rr(py+.5)-Rr(py-.5));
    for(let x=a;x<=e;x++){const dx=x+.5-cx;if(Math.abs(dx)>r)continue;const sn=dx/r,w=Math.sqrt(1-sn*sn),nx=sn,ny=-dr,nz=w/dz,l=Math.hypot(nx,ny,nz);put(y*W+x,cz+w*r*dz,nx/l,ny/l,nz/l,m,k,fl)}}return s},
  /* tela: polígono «acolchado» (más alto lejos del borde) con pliegues sinusoidales */
  tela(pts,z0,alto,o){const[m,k,fl]=opt(o),pl=o&&o.pl,borde=o&&o.borde||3,domo=o&&o.domo!=null?o.domo:.7;
   let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[a,b]of pts){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
   const[a,b,e,f]=caja2(x0,y0,x1,y1),w=e-a+1,h=f-b+1;if(w<=0||h<=0)return s;
   const D=new Float32Array(w*h);let dmax=0;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){const px=a+x+.5,py=b+y+.5;let ins=false,dm=1e9;
    for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))ins=!ins;
     const ex=xj-xi,ey=yj-yi,L=ex*ex+ey*ey||1e-6;let t=((px-xi)*ex+(py-yi)*ey)/L;t=t<0?0:t>1?1:t;const qx=xi+ex*t-px,qy=yi+ey*t-py;dm=Math.min(dm,qx*qx+qy*qy)}
    const d=ins?Math.sqrt(dm):-1;D[y*w+x]=d;if(d>dmax)dmax=d}
   const cxp=pl&&pl.cx!=null?pl.cx:(x0+x1)/2,y0p=pl&&pl.y0!=null?pl.y0:y0;
   const Hh=(x,y)=>{x=Math.max(0,Math.min(w-1,x));y=Math.max(0,Math.min(h-1,y));const d=D[y*w+x];if(d<0)return 0;const q=Math.min(1,d/borde),qd=Math.min(1,d/(dmax||1));
    let v=alto*((1-domo)*Math.sqrt(q*(2-q))+domo*Math.sqrt(qd*(2-qd)));
    if(pl){const px=a+x,py=b+y;let u;if(pl.abre){u=(px-cxp)/(1+(py-y0p)*pl.abre)}else u=px*Math.cos(pl.ang||0)+py*Math.sin(pl.ang||0);
     const ph=u*(pl.f||.6)*.5+(pl.fase||0);v+=(pl.a||1.5)*(Math.abs(Math.sin(ph))*2-1)*Math.min(1,q*1.5)}return v};
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(D[y*w+x]<0)continue;const hz=Hh(x,y),gx=(Hh(x+1,y)-Hh(x-1,y))*.5,gy=(Hh(x,y+1)-Hh(x,y-1))*.5,l=Math.hypot(gx,gy,1);put((b+y)*W+a+x,z0+hz,-gx/l,-gy/l,1/l,m,k,fl)}return s},
  /* caja redondeada con bisel (placas, escudos, tablas, libros) */
  caja(x,y,z,w,h,d,o){const r=o&&o.r!=null?o.r:2;return s.tela([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],z,d,Object.assign({},o,{borde:r}))},
  /* hueco: cuenca cóncava (ojos, bocas, agujeros) que empuja la superficie hacia dentro */
  hueco(cx,cy,cz,rx,ry,rz,o){const neg=o&&o.m!=null?MAT6[o.m].id:0;const[a,b,e,f]=caja2(cx-rx-1,cy-ry-1,cx+rx+1,cy+ry+1);
   for(let y=b;y<=f;y++)for(let x=a;x<=e;x++){const i=y*W+x;if(S.Z[i]===NEG)continue;const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry,d=u*u+v*v;if(d>1)continue;const w=Math.sqrt(1-d),zb=cz-w*rz;
    if(S.Z[i]>zb){if(o&&o.vacio&&d<o.vacio){S.Z[i]=NEG;S.M[i]=0;continue}const nx=-u/rx,ny=-v/ry,nz=w/rz+.6,l=Math.hypot(nx,ny,nz);S.Z[i]=zb;S.NX[i]=nx/l;S.NY[i]=ny/l;S.NZ[i]=nz/l;if(neg)S.M[i]=neg;S.LV[i]=-1;S.EC[i]=-1}}return s},
  /* borra (agujeros que dejan ver el fondo) */
  borrar(cx,cy,rx,ry){const[a,b,e,f]=caja2(cx-rx,cy-ry,cx+rx,cy+ry);for(let y=b;y<=f;y++)for(let x=a;x<=e;x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry;if(u*u+v*v<=1){const i=y*W+x;S.Z[i]=NEG;S.M[i]=0}}return s},
  /* detalles de píxel: tono fijo (no se ilumina) o emisivo con color propio */
  pix(x,y,mk,lv,z){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=W||y>=H)return s;const i=y*W+x;if(S.Z[i]===NEG){S.Z[i]=z!=null?z:20;S.NX[i]=0;S.NY[i]=0;S.NZ[i]=1}S.M[i]=MAT6[mk].id;S.LV[i]=lv;S.EC[i]=-1;if(z!=null)S.Z[i]=Math.max(S.Z[i],z);return s},
  lin(x0,y0,x1,y1,mk,lv,z){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){s.pix(x0,y0,mk,lv,z);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}return s},
  emis(x,y,col,z){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=W||y>=H)return s;const i=y*W+x;const c=hex2rgb(col);S.EC[i]=(c[0]<<16)|(c[1]<<8)|c[2];if(S.Z[i]===NEG){S.Z[i]=z!=null?z:30;S.NX[i]=0;S.NY[i]=0;S.NZ[i]=1;S.M[i]=MAT6.blanco.id}S.F[i]|=1;return s},
  /* ojo que brilla: núcleo + halo de 1 px (el halo hace de «bloom» pixelado) */
  ojo(x,y,col,{r=1,halo=true,z=40}={}){const c=hex2rgb(col),h=rgb2hex(c.map(v=>v*.55+20)),blanco=rgb2hex(c.map(v=>v+(255-v)*.7));
   if(halo)for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])s.emis(x+a,y+b,h,z);s.emis(x,y,blanco,z);if(r>1){s.emis(x+1,y,col,z);s.emis(x,y+1,col,z);s.emis(x+1,y+1,h,z)}return s},
  /* lengua de fuego emisiva (cols: de fuera a dentro); t anima el temblor */
  llama(cx,cy,alto,ancho,t,cols,z=30,sem2=1){const[a,b,e,f]=caja2(cx-ancho*1.6,cy-alto-1,cx+ancho*1.6,cy+1);
   for(let y=b;y<=f;y++)for(let x=a;x<=e;x++){const v=(cy-(y+.5))/alto;if(v<0||v>1)continue;const off=Math.sin(v*3.2+t*TAU+sem2)*.35*v+Math.sin(v*7+t*TAU*2+sem2*2)*.12*v;
    const wv=Math.pow(1-v,.55)*Math.pow(Math.sin(Math.min(1,v*1.8+.15)*Math.PI*.5),.6),u=((x+.5)-cx)/ancho-off;const nz=ruido2(x*.7,y*.7-t*6,sem2+3)*.35;
    const d=Math.abs(u)/(wv*(.8+nz)+1e-6);if(d>1)continue;const k=d>.72?0:d>.45?1:d>.22?2:3;const c=cols[Math.min(cols.length-1,k)];s.emis(x,y,c,z)}return s},
  /* gotas que cuelgan (cera, sangre, agua salada) */
  gota(x,y,largo,mk,z){for(let j=0;j<largo;j++)s.pix(x,y+j,mk,j===largo-1?4:3,z);s.pix(x,y+largo,mk,5,z);return s},
  /* grieta o costura: línea de tono bajo sobre lo que haya */
  grieta(pts,lv=0){for(let i=0;i<pts.length-1;i++){let[x0,y0]=pts[i],[x1,y1]=pts[i+1];x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;
   for(;;){const j=y0*W+x0;if(x0>=0&&y0>=0&&x0<W&&y0<H&&S.Z[j]!==NEG)S.LV[j]=lv;if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}return s}
 };
 return s;
}

/* ---------------- iluminación y cuantización ---------------- */
const LUZ6={L:[-.66,-.58,.48],amb:.06,rim:[.8,-.45],rimF:.85,ao:.8,sombra:.8,envolver:.05,gam:1.2,rimC:[120,140,255],rimT:.55};
(()=>{const[a,b,c]=LUZ6.L,l=Math.hypot(a,b,c);LUZ6.L=[a/l,b/l,c/l]})();
function hornear6(s,o={}){
 const S=s.S,W=S.W,H=S.H,N=W*H,{L,amb,rim,rimF}=LUZ6,remap=o.remap||null,sem=S.sem;
 const T=new Float32Array(N),RIM=new Float32Array(N);const op=i=>S.Z[i]!==NEG;
 /* rugosidad: perturba normales con ruido estable */
 for(let i=0;i<N;i++){if(!op(i))continue;const mt=MATL[S.M[i]];if(!mt||!mt.r)continue;const x=i%W,y=(i/W)|0,f=.55;
  const gx=fbm((x+1)*f,y*f,sem)-fbm((x-1)*f,y*f,sem),gy=fbm(x*f,(y+1)*f,sem)-fbm(x*f,(y-1)*f,sem);
  let nx=S.NX[i]-gx*mt.r*1.6,ny=S.NY[i]-gy*mt.r*1.6,nz=S.NZ[i];const l=Math.hypot(nx,ny,nz)||1;S.NX[i]=nx/l;S.NY[i]=ny/l;S.NZ[i]=nz/l}
 const lx2=L[0],ly2=L[1],lxy=Math.hypot(lx2,ly2),slope=L[2]/lxy,sx=lx2/lxy,sy=ly2/lxy,maxS=Math.min(28,Math.max(W,H)*.45);
 for(let i=0;i<N;i++){if(!op(i))continue;const x=i%W,y=(i/W)|0,mt=MATL[S.M[i]];
  if(mt.e||S.F[i]&1){T[i]=.82+.18*S.NZ[i];continue}
  const nx=S.NX[i],ny=S.NY[i],nz=S.NZ[i];
  let dif=(nx*L[0]+ny*L[1]+nz*L[2]+LUZ6.envolver)/(1+LUZ6.envolver);if(dif<0)dif=0;
  /* sombra propia: marcha en pantalla hacia la luz sobre el búfer de profundidad */
  let sh=0;if(dif>0&&!(o.sinSombra)){const z0=S.Z[i]+.8;for(let k=1.5;k<maxS;k+=1){const qx=Math.round(x+sx*k),qy=Math.round(y+sy*k);if(qx<0||qy<0||qx>=W||qy>=H)break;const j=qy*W+qx;if(S.Z[j]!==NEG&&S.Z[j]>z0+slope*k){sh=1;break}}}
  /* oclusión: vecinos mucho más altos oscurecen */
  let oc=0;for(const[r,p]of[[2,1],[4,.6]])for(let a=0;a<8;a++){const qx=Math.round(x+Math.cos(a*TAU/8)*r),qy=Math.round(y+Math.sin(a*TAU/8)*r);if(qx<0||qy<0||qx>=W||qy>=H)continue;const j=qy*W+qx;if(S.Z[j]===NEG)continue;const d=S.Z[j]-S.Z[i]-.6;if(d>0)oc+=Math.min(1,d/(3*r))*p}
  const ao=1-Math.min(1,oc/9)*LUZ6.ao;
  const rimv=Math.max(0,nx*rim[0]+ny*rim[1])*Math.pow(Math.max(0,1-nz),1.6)*rimF;
  let spec=0;if(mt.s){const hx=L[0],hy=L[1],hz=L[2]+1,hl=Math.hypot(hx,hy,hz),nh=Math.max(0,(nx*hx+ny*hy+nz*hz)/hl);spec=Math.pow(nh,18)*mt.s*(sh?0:1)}
  RIM[i]=rimv;let v=(amb+(mt.amb||0))*ao+dif*(1-sh*LUZ6.sombra)*(.4+.6*ao)*1.05;v=Math.pow(Math.max(0,v),LUZ6.gam)+rimv*.45+spec*.8;
  if(mt.sss&&sh)v+=mt.sss*.08;
  T[i]=v}
 /* cuantización con tramado ordenado */
 const img=new ImageData(W,H),D=img.data,LVL=new Uint8Array(N),MM=new Uint8Array(N);
 for(let i=0;i<N;i++){if(!op(i))continue;const x=i%W,y=(i/W)|0;let m=S.M[i];if(remap&&remap[m])m=remap[m];const mt=MATL[m],R=mt.R,n=R.length;
  let lv;if(S.LV[i]>=0)lv=Math.min(n-1,S.LV[i]);else{const f=T[i]*(n-1)+(BAYER4[(y&3)*4+(x&3)]/16-.5)*mt.d*1.6;lv=Math.max(0,Math.min(n-1,Math.round(f)))}
  LVL[i]=lv;MM[i]=m;let c=R[lv];if(S.EC[i]>=0&&!remap){const e=S.EC[i];c=[e>>16&255,e>>8&255,e&255]}else if(S.EC[i]>=0&&remap){const e=S.EC[i];c=[e>>16&255,e>>8&255,e&255]}
  const rr=S.EC[i]>=0||mt.e?0:RIM[i]*LUZ6.rimT;D[i*4]=c[0]+LUZ6.rimC[0]*rr;D[i*4+1]=c[1]+LUZ6.rimC[1]*rr;D[i*4+2]=c[2]+LUZ6.rimC[2]*rr;D[i*4+3]=255}
 /* líneas internas: donde un vecino está mucho más cerca, este píxel hace de contorno */
 if(!o.sinLineas)for(let i=0;i<N;i++){if(!op(i)||S.F[i]&1||S.EC[i]>=0)continue;const x=i%W,y=(i/W)|0;let salto=0;
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const qx=x+a,qy=y+b;if(qx<0||qy<0||qx>=W||qy>=H)continue;const j=qy*W+qx;if(S.Z[j]!==NEG&&S.Z[j]-S.Z[i]>(o.salto||4.5))salto=1}
  if(salto){const R=MATL[MM[i]].R,c=R[Math.max(0,Math.min(1,LVL[i]-2))];D[i*4]=c[0]*.7;D[i*4+1]=c[1]*.7;D[i*4+2]=c[2]*.75}}
 /* contorno selectivo exterior: oscuro en la sombra, tenue del lado de la luz */
 if(o.contorno!==false){const C=new Uint8ClampedArray(D);
  for(let i=0;i<N;i++){if(op(i))continue;const x=i%W,y=(i/W)|0;let best=-1,lado=0;
   for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const qx=x+a,qy=y+b;if(qx<0||qy<0||qx>=W||qy>=H)continue;const j=qy*W+qx;if(op(j)){if(best<0||S.Z[j]>S.Z[best])best=j;lado+=a*L[0]+b*L[1]}}
   if(best<0)continue;if(S.F[best]&1||S.EC[best]>=0){continue}
   const mb=MATL[MM[best]];if(mb.ce){const v=.75+.25*Math.sin((x+y)*.9);C[i*4]=mb.ce[0]*v;C[i*4+1]=mb.ce[1]*v;C[i*4+2]=mb.ce[2]*v;C[i*4+3]=255;continue}
   const R=mb.R,claro=lado<-.4&&LVL[best]>=R.length-3;const c=claro?R[2]:R[0];const k=claro?.85:.55;
   C[i*4]=c[0]*k;C[i*4+1]=c[1]*k;C[i*4+2]=c[2]*k+4;C[i*4+3]=255}
  D.set(C)}
 return{img,T,LVL,MM};
}

/* ---------------- definiciones y horneado bajo demanda ---------------- */
/* SPR6[k]={w,h,n(fotogramas),dur(s),fn(s,t,f,pose),flip?} · t va de 0 a 1 a lo largo del ciclo */
const SPR6={};const HECHO6={};const REMAP6={};
function remapDe(tabla){if(!tabla)return null;const r=new Uint8Array(MATL.length);let alguno=false;for(const[a,b]of Object.entries(tabla)){if(MAT6[a]&&MAT6[b]){r[MAT6[a].id]=MAT6[b].id;alguno=true}}return alguno?r:null}
const REMAP_BR=remapDe(BRILLO6);
function tira6(k,o={}){
 const d=SPR6[k];if(!d)return null;const n=o.n||d.n||8,W=d.w,H=d.h;
 const c=document.createElement('canvas');c.width=W*n;c.height=H;const x=c.getContext('2d');
 for(let f=0;f<n;f++){const s=lienzo6(W,H);s.sem(d.sem||k.length*31+7);d.fn(s,f/n,f,o.pose||'idle');const r=hornear6(s,{remap:o.remap,salto:d.salto,sinSombra:d.sinSombra});x.putImageData(r.img,f*W,0)}
 return c;
}
/* inyecta la regla CSS .s-k con la tira horneada; variantes: _b (brillante), _e (evolución), _be */
let HOJA6=null;
function regla6(sel,url,n,dur){if(!HOJA6){const st=document.createElement('style');st.id='hoja6';document.head.appendChild(st);HOJA6=st.sheet}
 try{HOJA6.insertRule(`${sel}{background-image:url(${url});background-size:${n*100}% 100%;--n:${n};--dur:${dur}s;animation-name:idle6;animation-timing-function:steps(${n})}`,HOJA6.cssRules.length)}catch(e){}}
function preparar6(clase){
 if(HECHO6[clase])return true;
 const base=clase.replace(/_(b|e|be)$/,''),suf=clase.slice(base.length);
 let k=base,remap=null;
 if(suf==='_e'||suf==='_be'){if(SPR6[base+'_evo'])k=base+'_evo'}
 if(suf==='_b'||suf==='_be')remap=REMAP_BR;
 const d=SPR6[k];if(!d)return false;
 if(d.remap)remap=remapDe(d.remap);
 const c=tira6(k,{remap});HECHO6[clase]={c,n:d.n||8,w:d.w,h:d.h};
 regla6(`.spr.s-${clase}`,c.toDataURL(),d.n||8,d.dur||1);
 return true;
}
/* recorre el DOM y hornea lo que falte (llamado tras cada render) */
function asegurar6(raiz){(raiz||document).querySelectorAll('.spr').forEach(el=>{for(const c of el.classList)if(c.startsWith('s-')){const k=c.slice(2);if(!HECHO6[k]&&(SPR6[k]||SPR6[k.replace(/_(b|e|be)$/,'')]))preparar6(k)}})}
