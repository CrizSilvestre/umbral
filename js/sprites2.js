"use strict";
/* ============ arte v5: guardianes, criaturas del Fondo, personajes de la historia, retratos y fondos ============
   Todo se dibuja con código, píxel a píxel, con las mismas rampas (paleta Resurrect 64) que el resto del juego. */
Object.assign(RAMP,{
 piel:['#9e4539','#cd683d','#fca790','#fdcbb0'],
 piel2:['#45293f','#7a3045','#9e4539','#cd683d'],
 pielA:['#966c6c','#d8a898','#fdcbb0','#fde8dc'],
 hairK:['#0e0a12','#1a1220','#2e222f','#484a77'],
 hairB:['#2e222f','#4c3e24','#9e4539','#cd683d'],
 rosa:['#831c5d','#c32454','#f04f78','#f68181'],
 azul:['#323353','#4d65b4','#4d9be6','#8fd3ff'],
 lana:['#45293f','#753c54','#a24b6f','#ed8099']
});
/* ---- utilidades: relleno con nivel de luz elegido a mano (para caras y telas) ---- */
function elip(g,cx,cy,rx,ry,r,lv){for(let y=Math.floor(cy-ry-1);y<=Math.ceil(cy+ry+1);y++)for(let x=Math.floor(cx-rx-1);x<=Math.ceil(cx+rx+1);x++){const nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry;if(nx*nx+ny*ny<=1)g.p(x,y,r,lv(nx,ny))}}
function relleno(g,pts,r,lv){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[a,b]of pts){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
 const hx=(x1-x0)/2||1,hy=(y1-y0)/2||1;
 for(let y=Math.floor(y0);y<=Math.ceil(y1);y++)for(let x=Math.floor(x0);x<=Math.ceil(x1);x++){const px=x+.5,py=y+.5;let ins=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[xi,yi]=pts[i],[xj,yj]=pts[j];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))ins=!ins}
  if(ins)g.p(x,y,r,lv((px-(x0+x1)/2)/hx,(py-(y0+y1)/2)/hy))}}
const SUAVE=(nx,ny)=>{const s=nx*.5+ny*.7;return s>.8?1:s>.6?2:3};
const PELO=(nx,ny)=>{const s=-(nx*.35+ny*.85);return s>.5?3:s>-.2?2:s>-.75?1:0};
const ROPA=(nx,ny)=>{const s=nx*.6+ny*.35;return s>.5?1:s<-.45?3:2};
const FIJO=l=>()=>l;

/* ---- Mecha, la llamita ---- */
function fMecha(g,f){
 const s=[0,1,0,-1][f],b=[0,-1,-1,0][f];
 relleno(g,[[16+s*2,3+b],[21,11+b],[24,19+b],[23,25+b],[19,29+b],[13,29+b],[9,25+b],[8,19+b],[11,11+b]],'ember',SUAVE);
 relleno(g,[[16+s,9+b],[19,15+b],[21,21+b],[19,27+b],[13,27+b],[11,21+b],[13,15+b]],'lantern',FIJO(2));
 elip(g,16,23+b,4.2,3.6,'lantern',FIJO(3));
 for(const x of[13,17]){g.p(x,20+b,'void',0);g.p(x+1,20+b,'void',0);g.p(x,21+b,'void',0);g.p(x+1,21+b,'void',0);g.p(x,20+b,'salt',3)}
 g.p(15,24+b,'blood',1);g.p(16,24+b,'blood',1);
 if(f===1)g.p(23,7,'lantern',3);if(f===3)g.p(9,6,'lantern',3);if(f===2)g.p(20,2,'ember',3);
}
/* ---- personajes de la historia (cuerpo entero, 32×32) ---- */
function fOfelia(g,f){
 const b=f>=2?1:0,fl=[3,2,3,2][f];
 relleno(g,[[10,18+b],[22,18+b],[25,30],[7,30]],'cloak',ROPA);g.l(9,29,23,29,'cloak',3);
 relleno(g,[[11,12+b],[21,12+b],[24,21+b],[8,21+b]],'lana',ROPA);
 g.l(11,13+b,16,20+b,'lana',3);g.l(21,13+b,16,20+b,'lana',1);g.p(16,20+b,'gold',3);
 g.l(21,14+b,24,19+b,'lana',2);g.l(25,15+b,25,18+b,'iron',1);g.r(23,19+b,5,6,'iron');g.r(24,20+b,3,4,'lantern');g.p(25,21+b,'gold',fl);
 elip(g,16,8+b,4.5,5,'piel',SUAVE);
 elip(g,16,4.5+b,4.8,3,'salt',PELO);elip(g,16,1.5+b,2.6,2,'salt',PELO);
 g.p(14,8+b,'void',0);g.p(18,8+b,'void',0);g.l(13,7+b,15,7+b,'gold',2);g.l(17,7+b,19,7+b,'gold',2);g.p(16,11+b,'flesh',1);
}
function fDorian(g,f){
 const b=f>=2?1:0,sw=[0,1,1,0][f];
 g.r(12,24,3,6,'hairK');g.r(17,24,3,6,'hairK');g.r(11,29,4,1,'void');g.r(17,29,4,1,'void');
 relleno(g,[[12,13+b],[20,13+b],[23,27],[9,27]],'iron',ROPA);g.l(16,15+b,16,26,'iron',0);g.l(10,26,22,26,'iron',3);
 relleno(g,[[19,13+b],[25+sw,18+b],[23+sw,20+b],[18,15+b]],'blood',FIJO(2));g.r(12,13+b,8,2,'blood');
 g.r(8,16+b,3,5,'iron');g.p(8,21+b,'piel2',3);
 for(let i=0;i<6;i++){const x=7-Math.round(i*.8),y=22+b+i*2-(i>2?(f%2):0);g.p(x,y,'steel',i%2?1:3);g.p(x+1,y+1,'steel',2)}
 elip(g,16,9+b,4.5,5,'piel2',SUAVE);
 relleno(g,[[11,10+b],[11,4+b],[14,1+b],[19,1+b],[22,4+b],[21,8+b],[18,5+b],[14,6+b]],'hairK',PELO);
 g.p(10,3+b,'hairK',2);g.p(22,1+b,'hairK',2);g.p(13,0+b,'hairK',3);
 g.p(13,9+b,'void',0);g.p(16,9+b,'void',0);g.l(12,8+b,14,7+b,'hairK',1);g.l(15,7+b,17,8+b,'hairK',1);g.p(14,12+b,'piel2',1);
}
function fNico(g,f){
 const b=f>=2?1:0;
 g.r(13,25,2,5,'azul');g.r(17,25,2,5,'azul');g.r(12,29,3,1,'salt');g.r(17,29,3,1,'salt');
 relleno(g,[[12,16+b],[20,16+b],[21,26],[11,26]],'azul',ROPA);
 g.p(13,18+b,'salt',3);g.p(19,24,'salt',3);
 elip(g,16,21+b,5.5,3.2,'iris',SUAVE);g.p(12,20+b,'void',0);g.l(21,20+b,23,18+b,'iris',2);g.p(23,21+b,'iris',2);g.p(15,22+b,'salt',3);
 elip(g,16,11+b,5,5.5,'piel',SUAVE);
 relleno(g,[[11,11+b],[11,7+b],[14,5+b],[19,5+b],[21,8+b],[21,11+b],[18,8+b],[13,9+b]],'hairB',PELO);g.p(16,4+b,'hairB',2);g.p(17,3+b,'hairB',3);
 g.p(14,12+b,'void',0);g.p(18,12+b,'void',0);g.p(16,14+b,'flesh',1);
}
/* ---- criaturas nuevas ---- */
function fPerroC(g,f){fPerro(g,f);const s=f%2;for(let i=0;i<8;i++)g.p(5+i*2,13+((i+s)%2),'steel',i%2?1:3);g.l(19,14,22,12-s,'steel',2);g.l(22,12-s,26,3,'steel',1)}
function fNaufrago(g,f){
 const b=f>=2?1:0,r=[0,1,2,1][f];
 g.r(13,24,3,6,'drown');g.r(18,24,3,6,'drown');g.r(12,29,4,1,'void');g.r(18,29,4,1,'void');
 relleno(g,[[11,13+b],[22,13+b],[24,25],[10,25]],'weed',ROPA);g.l(11,25,12,27,'weed',1);g.l(21,25,23,27,'weed',1);g.p(16,19+b,'salt',2);
 g.l(5,6+r,25,26-r,'ochre',2);g.l(6,6+r,26,26-r,'ochre',1);relleno(g,[[23,23-r],[29,26-r],[28,30-r],[22,27-r]],'ochre',FIJO(1));
 g.p(9,10+r,'drown',3);g.p(14,15+b,'drown',3);
 elip(g,15,9+b,4.5,5,'drown',SUAVE);
 relleno(g,[[10,9+b],[11,5+b],[16,3+b],[20,5+b],[20,10+b],[18,7+b],[13,7+b]],'weed',PELO);
 g.l(11,9+b,10,15+b,'weed',1);g.l(20,9+b,21,14+b,'weed',1);
 g.p(13,10+b,'iris',3);g.p(16,10+b,'iris',3);g.r(13,12+b,3,1,'void');
 g.p(9,17+(f*3)%9,'azul',3);g.p(21,20+(f*2)%7,'azul',2);
}
function fGaviota(g,f){
 const w=[-3,0,3,0][f],y=[0,-1,0,1][f];
 for(const d of[-1,1]){g.l(16,14+y,16+d*14,9+w+y,'salt',3);for(let i=1;i<5;i++){const x=16+d*(2+i*3),yy=14+y+Math.round((w-5)*i/5);g.l(x,yy,x+d,yy+5-Math.abs(w)/3,'salt',i%2?2:1)}}
 elip(g,16,16+y,4,5,'salt',SUAVE);g.l(14,14+y,18,14+y,'void',0);g.l(14,17+y,18,17+y,'void',0);g.l(15,19+y,17,19+y,'void',0);
 elip(g,15,9+y,3.6,3,'salt',SUAVE);relleno(g,[[12,9+y],[6,11+y],[12,11+y]],'gold',FIJO(2));g.p(7,11+y,'blood',2);
 g.p(14,8+y,'void',0);g.p(14,8+y,'iris',3);
 relleno(g,[[14,21+y],[18,21+y],[19,25+y],[13,25+y]],'salt',FIJO(1));
 g.l(15,22+y,14,27+y,'gold',1);g.l(17,22+y,18,27+y,'gold',1);
}
function fMuneca(g,f){
 const b=f>=2?1:0,sw=[0,1,0,-1][f];
 g.l(13,26,12,29,'salt',2);g.l(19,26,20,29,'salt',2);g.p(12,30,'blood',2);g.p(20,30,'blood',2);
 relleno(g,[[11,16+b],[21,16+b],[24,27],[8,27]],'lana',ROPA);
 g.r(10,22,4,3,'verd');g.r(18,19+b,3,3,'azul');g.l(9,26,23,26,'salt',3);g.p(10,22,'salt',3);g.p(13,24,'salt',3);
 g.l(11,17+b,7+sw,23+b,'salt',2);g.l(21,17+b,25-sw,23+b,'salt',2);g.p(7+sw,24+b,'salt',3);g.p(25-sw,24+b,'salt',3);
 elip(g,16,10+b,6.5,6,'salt',SUAVE);
 relleno(g,[[9,10+b],[10,4+b],[16,2+b],[22,4+b],[23,10+b],[20,6+b],[12,6+b]],'blood',PELO);
 g.l(9,10+b,8,16+b,'blood',2);g.l(23,10+b,24,16+b,'blood',2);g.p(8,17+b,'blood',3);g.p(24,17+b,'blood',3);
 for(const x of[13,19]){g.p(x-1,10+b,'iron',2);g.p(x+1,10+b,'iron',2);g.p(x,9+b,'iron',3);g.p(x,11+b,'iron',1);g.p(x,10+b,'void',0)}
 g.l(13,13+b,19,13+b,'blood',1);for(let x=13;x<=19;x+=2){g.p(x,12+b,'blood',2);g.p(x,14+b,'blood',2)}
}
function fFarero(g,f){
 const b=f>=2?1:0,fl=[3,2,3,1][f];
 g.r(11,26,5,4,'iron');g.r(18,26,5,4,'iron');
 relleno(g,[[10,11+b],[23,11+b],[26,27],[7,27]],'gold',ROPA);
 g.l(16,12+b,16,26,'gold',1);g.p(15,15+b,'iron',2);g.p(15,19+b,'iron',2);g.p(15,23,'iron',2);
 g.l(10,13+b,6,19+b,'gold',2);g.l(5,17+b,5,18+b,'iron',1);g.r(3,19+b,5,7,'iron');g.r(4,20+b,3,5,'lantern');g.p(5,21+b,'gold',fl);g.p(5,22+b,'lantern',3);
 g.l(26,7+b,26,24,'iron',1);g.l(23,22,29,22,'iron',2);g.l(23,22,24,25,'iron',2);g.l(29,22,28,25,'iron',2);elip(g,26,6+b,1.6,1.6,'iron',FIJO(2));
 elip(g,16,7+b,4.5,5,'drown',SUAVE);
 relleno(g,[[11,8+b],[21,8+b],[20,13+b],[16,15+b],[12,13+b]],'salt',PELO);
 g.r(11,1+b,10,3,'iron');g.r(12,0+b,8,2,'iron');g.l(10,3+b,21,3+b,'hairK',1);g.p(16,1+b,'gold',3);
 g.p(14,6+b,'iris',3);g.p(18,6+b,'iris',3);
 g.p(8,28,'azul',f%2?3:2);g.p(24,29,'azul',(f+1)%2?3:2);
}
/* ---- guardianes (48×48) ---- */
function fReina(fase){return(g,f)=>{
 const w=[0,2,4,2][f],y=[0,-1,-1,0][f],lamp=fase>=2?'ember':'lantern';
 relleno(g,[[24,26+y],[9,33+w/2+y],[6,43+y],[17,40+y]],'ash',ROPA);relleno(g,[[24,26+y],[39,33+w/2+y],[42,43+y],[31,40+y]],'ash',ROPA);
 relleno(g,[[24,18+y],[6,3+w+y],[1,14+y],[4,27+y],[17,30+y]],'ochre',ROPA);relleno(g,[[24,18+y],[42,3+w+y],[47,14+y],[44,27+y],[31,30+y]],'ochre',ROPA);
 g.l(22,19+y,6,6+w+y,'ash',1);g.l(26,19+y,42,6+w+y,'ash',1);g.l(21,22+y,4,22+y,'ash',1);g.l(27,22+y,44,22+y,'ash',1);g.l(21,25+y,8,36+w/2+y,'ochre',1);g.l(27,25+y,40,36+w/2+y,'ochre',1);
 for(const x of[11,37]){elip(g,x,15+y+w/2,4.2,4.2,lamp,SUAVE);elip(g,x,15+y+w/2,2,2,'blood',FIJO(2));g.p(x,15+y+w/2,'void',0)}
 g.r(20,16+y,8,3,'iron');g.p(24,15+y,'iron',3);
 relleno(g,[[19,19+y],[29,19+y],[28,33+y],[20,33+y]],'iron',ROPA);
 relleno(g,[[21,20+y],[27,20+y],[26,31+y],[22,31+y]],lamp,FIJO(2));g.l(23,21+y,23,29+y,'gold',3);g.p(25,23+y,'gold',3);
 g.r(21,33+y,6,2,'iron');g.l(24,35+y,24,40+y,'iron',1);
 elip(g,24,12+y,4.2,3.6,'ash',SUAVE);g.p(22,12+y,'blood',3);g.p(26,12+y,'blood',3);
 g.l(22,9+y,16,1+y,'ochre',2);g.l(26,9+y,32,1+y,'ochre',2);for(let i=0;i<3;i++){g.p(19-i*2,5+y-i*1,'ochre',3);g.p(29+i*2,5+y-i*1,'ochre',3)}
 g.p(20,8+y,'ember',3);g.p(24,7+y,lamp,3);g.p(28,8+y,'ember',3);
 if(fase>=2){g.l(22,21+y,25,26+y,'void',0);g.l(25,26+y,23,30+y,'void',0);g.p(24,4+y,'ember',f%2?3:2);g.p(14,30+y,'ember',3);g.p(34,30+y,'ember',3);g.p(23,17+y,'lantern',3)}
 for(let i=0;i<4;i++)g.p((7+i*11+f*3)%46,(44-((f+i)*5)%12),'lantern',i%2?3:2);
}}
function fTejedoraG(fase){return(g,f)=>{
 const b=f>=2?1:0,sw=[0,1,0,-1][f],hilo=fase>=2?'blood':'salt';
 g.l(24,0,24,9+b,'salt',1);g.l(9,0,19,11+b,hilo,1);g.l(39,0,29,11+b,hilo,1);
 const legs=[[3,9],[1,23],[4,38],[13,47],[45,9],[47,23],[44,38],[35,47]];
 for(const[x,yy]of legs){const d=x<24?-1:1,mx=(24+x)/2+d*3,my=(24+yy)/2-7;g.l(24,24+b,mx,my+b,'web',2);g.l(mx,my+b,x,yy+(d<0?sw:-sw),'web',1);g.p(mx,my+b,'web',3)}
 elip(g,24,28+b,7.5,9.5,'salt',SUAVE);
 for(let i=0;i<4;i++)g.l(17,22+i*3+b,31,25+i*3+b,'blood',2);
 g.l(17,32+b,14,40,'blood',2);g.l(31,32+b,33,41,'blood',2);
 elip(g,24,15+b,5.5,6,'salt',SUAVE);
 relleno(g,[[18,14+b],[19,9+b],[24,7+b],[29,9+b],[30,14+b],[27,11+b],[21,11+b]],'ochre',PELO);
 g.l(18,13+b,15,26+b,'ochre',2);g.l(30,13+b,33,26+b,'ochre',2);g.l(17,14+b,14,22+b,'ochre',1);
 g.l(20,13+b,28,17+b,'salt',1);g.l(20,18+b,28,14+b,'salt',2);
 g.p(26,15+b,'blood',3);g.p(27,15+b,'blood',2);if(fase>=2){g.p(21,15+b,'blood',3);g.p(26,14+b,'lantern',3)}
 g.l(31,26+b,36,21+b,'salt',2);g.p(36,20+b,'piel',3);g.p(35,22+b,'blood',3);g.p(36,22+b,'blood',3);g.p(37,21+b,'blood',2);
 if(fase>=2)for(let i=0;i<3;i++)g.l(10+i*12,46,14+i*12,36+((i+f)%2)*2,'blood',2);
}}
function fAlba(fase){return(g,f)=>{
 const b=[0,-1,-1,0][f],pelo=fase===1?'azul':fase===2?'umbra':'salt',burb=fase===1?'iris':fase===2?'glowV':'salt',piel=fase===2?'glowV':'pielA',ropa=fase===2?'cloak':'salt';
 for(let a=0;a<80;a++){const t=a/80*Math.PI*2;if(fase===3&&a%11<3)continue;const R=22.5,x=24+Math.cos(t)*R,y=24+Math.sin(t)*R;g.p(x,y+b,burb,a%9===0?3:(Math.sin(t)<0?2:1))}
 for(let i=0;i<7;i++){const y0=10+i*2.2,ln=14+((i+f)%3)*2;let px=17+i,py=y0;for(let k=0;k<ln;k++){const nx=px+1,ny=py+(fase===2?.9:.55)+Math.sin((k+f*2+i)*.7)*.6;g.l(px,py+b,nx,ny+b,pelo,i%3===0?3:i%2?2:1);px=nx;py=ny}}
 relleno(g,[[14,24],[27,21],[35,29],[35,37],[24,41],[13,35]],ropa,ROPA);g.l(14,35,24,40,ropa,3);
 elip(g,33,36,3.2,2.4,piel,SUAVE);g.l(17,29,31,33,piel,2);g.l(17,30,30,34,piel,1);
 elip(g,19,16+b,7,7.5,piel,SUAVE);
 relleno(g,[[11,17+b],[12,10+b],[18,7+b],[25,9+b],[27,14+b],[23,12+b],[16,13+b]],pelo,PELO);g.l(12,16+b,10,26+b,pelo,2);g.l(13,18+b,12,28+b,pelo,1);
 if(fase===1){g.l(15,17+b,17,17+b,'hairK',1);g.l(20,17+b,22,17+b,'hairK',1);g.p(19,21+b,'flesh',1);g.p(14,19+b,'flesh',2);g.p(23,19+b,'flesh',2)}
 else if(fase===2){g.r(15,16+b,2,2,'blood');g.r(20,16+b,2,2,'blood');g.p(15,16+b,'lantern',3);g.p(20,16+b,'lantern',3);g.l(17,21+b,20,21+b,'void',0);for(let i=0;i<5;i++)g.l(8+i*8,46,10+i*8+sw(i,f),37+(i%2)*3,'umbra',1)}
 else{g.r(15,16+b,2,2,'void');g.r(20,16+b,2,2,'void');g.p(15,16+b,'salt',3);g.p(20,16+b,'salt',3);g.p(16,18+b,'azul',3);g.p(21,19+b,'azul',3);g.p(16,20+b,'azul',2);g.l(17,21+b,19,21+b,'flesh',1);for(const[x,y]of[[8,30],[38,12],[40,32],[10,10],[30,43]]){g.p(x,y+b,'salt',3);g.p(x+1,y+1+b,'salt',2);g.p(x,y+1+b,'iris',2)}}
}}
function sw(i,f){return[0,1,0,-1][(i+f)%4]}

/* ---- evoluciones: un detalle nuevo encima del sprite de siempre ---- */
const EVO_EXTRA={
 rastrero:(g,f)=>{const b=f>=2?1:0;for(let i=0;i<4;i++){g.l(12+i*5,13+b,12+i*5,9+b-(i%2),'salt',3);g.p(12+i*5,8+b-(i%2),'iris',3)}},
 larva:(g,f)=>{g.l(13,18,18,25,'lantern',3);g.l(20,20,25,26,'lantern',3);relleno(g,[[14,16],[10,9],[18,13]],'ochre',FIJO(2));relleno(g,[[18,16],[22,8],[24,15]],'ochre',FIJO(3))},
 polilla:(g,f)=>{const y=[0,-1,-1,0][f];g.p(12,3+y,'lantern',3);g.p(20,3+y,'lantern',3);g.p(11,2+y,'gold',3);g.p(21,2+y,'gold',3);g.p(16,4+y,'lantern',3)},
 ojo:(g,f)=>{const y=[0,-1,-2,-1][f];for(const[x,yy]of[[24,6],[25,19]]){elip(g,x,yy+y,2.5,2.2,'salt',SUAVE);g.p(x-1,yy+y,'iris',3);g.p(x-1,yy+1+y,'void',0)}},
 perro:(g,f)=>{const s=f%2;g.l(7,9,5,3-s,'smoke',3);g.l(11,10,12,4-s,'smoke',3);g.p(6,15,'ember',3);g.p(9,15,'ember',3)},
 devoto:(g,f)=>{const b=f>=2?1:0;g.p(13,10+b,'void',0);g.p(16,10+b,'void',0);g.p(13,12+b,'flesh',2);g.l(14,13+b,15,13+b,'flesh',1);g.p(17,12+b,'flesh',2)},
 ahogado:(g,f)=>{const b=[0,0,1,1][f];g.p(11,5+b,'flesh',3);g.p(13,4+b,'flesh',3);g.p(15,5+b,'flesh',3);g.p(12,4+b,'blood',2);g.p(14,3+b,'flesh',2)},
 cantor:(g,f)=>{g.l(13,1,19,1,'gold',3);g.p(12,2,'gold',2);g.p(20,2,'gold',2);g.p(16,0,'lantern',3)},
 hilandera:(g,f)=>{g.p(8,15,'gold',3);g.p(7,14,'gold',2);g.p(9,14,'gold',2);g.l(1,29,5,29,'salt',3)},
 centinela:(g,f)=>{const b=f>=2?1:0;g.l(13,8+b,18,8+b,'iris',3);g.l(16,0+b,19,-2+b,'blood',3);g.p(17,0,'blood',3);g.p(18,1,'blood',2)},
 relojero:(g,f)=>{const b=f>=2?1:0;g.p(16,12+b,'lantern',3);g.p(10,17+b,'gold',3);g.p(22,17+b,'gold',3);g.p(16,23+b,'gold',3)},
 naufrago:(g,f)=>{const b=f>=2?1:0;g.r(11,2+b,9,2,'iron');g.l(10,4+b,21,4+b,'hairK',1);g.p(15,2+b,'gold',3)},
 gaviota:(g,f)=>{const y=[0,-1,0,1][f];g.p(15,15+y,'iris',3);g.p(17,16+y,'iris',3);g.p(6,11+y,'lantern',3)},
 muneca:(g,f)=>{const b=f>=2?1:0;g.p(12,13+b,'blood',2);g.p(20,13+b,'blood',2);g.p(19,3+b,'lantern',3);g.p(18,2+b,'gold',3);g.p(20,2+b,'gold',3);g.p(19,1+b,'gold',3)},
 lobo:(g,f)=>{const b=f>=2?1:0;g.p(21,9+b,'lantern',3);g.p(22,9+b,'salt',3);g.p(20,10+b,'salt',2);g.p(12,17,'salt',3)},
 monje:(g,f)=>{g.l(13,3,19,3,'gold',3);g.p(12,4,'gold',2);g.p(20,4,'gold',2)},
 farol:(g,f)=>{const b=f>=2?1:0;g.p(22,18+b,'lantern',3);g.p(24,18+b,'lantern',3);g.p(23,17+b,'gold',3);g.p(14,4+b,'gold',3)},
 cuervo:(g,f)=>{const b=f%2;g.p(19,11+b,'iris',3);g.p(20,11+b,'void',0)},
 sirena:(g,f)=>{const y=[0,-1,-1,0][f];g.p(14,3+y,'lantern',3);g.p(16,2+y,'gold',3);g.p(18,3+y,'lantern',3)},
 guardian:(g,f)=>{const b=f>=2?1:0;g.l(12,1+b,18,1+b,'gold',3);g.p(15,0+b,'lantern',3);g.l(22,14+b,26,14+b,'lantern',3)}
};
/* paleta alternativa para las criaturas brillantes */
const SHINY={cloak:'umbra',umbra:'web',glowV:'gold',steel:'teal',skin:'flesh',ash:'fur',blood:'iris',ember:'glowV',flesh:'teal',iris:'ember',iron:'bronze',bronze:'iron',verd:'ember',drown:'web',weed:'umbra',salt:'gold',bone:'gold',smoke:'drown',web:'verd',gold:'iris',fur:'ochre',lantern:'teal',crow:'umbra',ochre:'teal',teal:'ochre',azul:'rosa',rosa:'azul',lana:'verd',hairK:'umbra'};

/* ---- retratos 48×48 para los diálogos ---- */
function cabeza(g,piel){elip(g,14,22,1.7,2.6,piel,FIJO(2));elip(g,34,22,1.7,2.6,piel,FIJO(1));elip(g,24,21,9.5,11,piel,SUAVE)}
function cuello(g,piel){relleno(g,[[20,29],[28,29],[28,37],[20,37]],piel,nx=>nx>.1?1:2)}
function hombros(g,ropa){relleno(g,[[4,48],[8,41],[16,36],[32,36],[40,41],[44,48]],ropa,ROPA)}
function cara(g,ex,o={}){
 const y=o.y||21,m=o.m||28,ceja=o.ceja||'hairK',ojo=o.ojo||'void',piel=o.piel||'piel';
 for(const x of[19,27]){const izq=x===19;
  if(ex==='f'){g.p(x-1,y+1,ojo,0);g.p(x,y,ojo,0);g.p(x+1,y,ojo,0);g.p(x+2,y+1,ojo,0)}
  else if(ex==='d'){g.l(x-1,y+1,x+2,y+1,ojo,0);g.p(izq?x-1:x+2,y+2,ojo,1)}
  else{g.p(x,y,ojo,0);g.p(x+1,y,ojo,0);g.p(x,y+1,ojo,0);g.p(x+1,y+1,ojo,0);if(ex==='s'){g.p(x,y+2,ojo,0);g.p(x+1,y+2,ojo,0);g.p(x,y-1,ojo,0);g.p(x+1,y-1,ojo,0)}g.p(izq?x:x+1,ex==='s'?y-1:y,'salt',3)}
  const cy=y-(ex==='s'?4:3);
  if(ex==='t'){if(izq)g.l(x-1,cy+1,x+2,cy,ceja,1);else g.l(x-1,cy,x+2,cy+1,ceja,1)}
  else if(ex==='e'){if(izq)g.l(x-1,cy,x+2,cy+2,ceja,1);else g.l(x-1,cy+2,x+2,cy,ceja,1)}
  else if(ex!=='d')g.l(x-1,cy,x+2,cy,ceja,1);
  if(ex==='t'&&o.lagrima){g.p(izq?x:x+1,y+2,'azul',3);g.p(izq?x:x+1,y+3,'azul',2)}
 }
 if(ex==='f'){g.p(22,m-1,'flesh',1);g.l(23,m,25,m,'flesh',1);g.p(26,m-1,'flesh',1);if(o.abierta){g.l(23,m+1,25,m+1,'blood',2)}}
 else if(ex==='t'){g.p(22,m+1,'flesh',1);g.l(23,m,25,m,'flesh',1);g.p(26,m+1,'flesh',1)}
 else if(ex==='s'){g.p(23,m,'void',1);g.p(24,m,'void',1);g.p(23,m+1,'void',1);g.p(24,m+1,'void',1)}
 else if(ex==='e'){g.l(22,m,26,m,'void',1);g.l(23,m+1,25,m+1,'salt',3)}
 else if(ex==='d')g.l(23,m,24,m,'flesh',1);
 else g.l(23,m,25,m,'flesh',1);
 if(ex==='f'||o.rubor){g.p(17,y+4,'flesh',2);g.p(18,y+4,'flesh',2);g.p(30,y+4,'flesh',2);g.p(31,y+4,'flesh',2)}
 g.p(24,y+4,piel,1);g.p(23,y+4,piel,2);
}
function rTu(g,ex){
 hombros(g,'cloak');relleno(g,[[14,37],[34,37],[30,43],[18,43]],'blood',ROPA);g.p(24,41,'gold',3);
 elip(g,24,22,14,15,'cloak',PELO);
 elip(g,24,24,8.5,9.5,'void',(nx,ny)=>ny<-.6?1:0);
 g.l(15,16,17,10,'cloak',3);g.l(16,26,17,33,'cloak',3);
 const gl='glowV';
 for(const x of[20,27]){
  if(ex==='f'){g.p(x-1,24,gl,3);g.p(x,23,gl,3);g.p(x+1,24,gl,3)}
  else if(ex==='s'){g.r(x-1,22,2,3,gl);g.p(x-1,22,gl,3)}
  else if(ex==='e'){if(x===20){g.p(x-1,23,gl,3);g.p(x,24,gl,3);g.p(x+1,24,gl,3)}else{g.p(x-1,24,gl,3);g.p(x,24,gl,3);g.p(x+1,23,gl,3)}}
  else if(ex==='t'){g.p(x-1,25,gl,2);g.p(x,25,gl,3);g.p(x+1,25,gl,2)}
  else{g.p(x-1,24,gl,3);g.p(x,24,gl,3);g.p(x+1,24,gl,2)}
 }
 if(ex==='f')g.l(22,29,25,29,gl,1);
}
function rMecha(g,ex){
 const t=ex==='t',e=ex==='e',tip=t?[31,12]:e?[24,1]:[24,3];
 relleno(g,[tip,[34,14],[39,26],[38,36],[32,44],[16,44],[10,36],[9,26],[14,14]],'ember',SUAVE);
 if(e){relleno(g,[[12,22],[5,11],[15,17]],'ember',FIJO(2));relleno(g,[[36,22],[43,11],[33,17]],'ember',FIJO(2))}
 relleno(g,[[t?28:24,t?17:10],[31,19],[34,29],[31,40],[17,40],[14,29],[17,19]],'lantern',FIJO(2));
 elip(g,24,32,8.5,7,'lantern',FIJO(3));
 const y=t?29:28;
 for(const x of[18,27]){
  if(ex==='f'){g.l(x,y+2,x+1,y,'void',0);g.l(x+2,y,x+3,y+2,'void',0)}
  else{const h=ex==='s'?5:4;for(let j=0;j<h;j++)for(let i=0;i<3;i++)g.p(x+i,y+j-(ex==='s'?1:0),'void',0);g.p(x,y-(ex==='s'?1:0),'salt',3);g.p(x+1,y-(ex==='s'?1:0),'salt',3);if(t){g.l(x,y,x+2,y,'ember',1)}}
  if(e){if(x===18)g.l(x-1,y-3,x+3,y-1,'blood',1);else g.l(x,y-1,x+4,y-3,'blood',1)}
 }
 if(ex==='f'){relleno(g,[[21,35],[27,35],[26,38],[22,38]],'blood',FIJO(1));g.l(23,37,25,37,'flesh',2)}
 else if(ex==='s'){elip(g,24,36,1.6,2,'blood',FIJO(0))}
 else if(ex==='t'){g.p(22,37,'blood',1);g.l(23,36,25,36,'blood',1);g.p(26,37,'blood',1);g.p(19,34,'azul',3);g.p(19,35,'azul',2)}
 else if(ex==='e'){g.l(21,36,27,36,'blood',0);g.l(22,37,26,37,'salt',3)}
 else{g.p(22,35,'blood',1);g.l(23,36,25,36,'blood',1);g.p(26,35,'blood',1)}
 g.p(20,34,'ember',2);g.p(30,34,'ember',2);
 if(!t){g.p(40,8,'lantern',3);g.p(7,14,'ember',3)}
}
function rOfelia(g,ex){
 hombros(g,'lana');g.l(15,37,24,46,'lana',3);g.l(33,37,24,46,'lana',1);g.p(24,46,'gold',3);
 cuello(g,'piel');
 elip(g,24,6,5.5,4.5,'salt',PELO);elip(g,24,16,11.5,9,'salt',PELO);
 cabeza(g,'piel');
 relleno(g,[[13,19],[14,12],[19,9],[29,9],[34,12],[35,19],[31,14],[24,13],[17,14]],'salt',PELO);
 cara(g,ex,{ceja:'salt'});
 g.p(18,25,'piel',1);g.p(30,25,'piel',1);g.p(21,27,'piel',1);g.p(27,27,'piel',1);
 for(const x of[17,25]){g.l(x,19,x+5,19,'gold',2);g.l(x,24,x+5,24,'gold',1);g.l(x,19,x,24,'gold',2);g.l(x+5,19,x+5,24,'gold',1)}g.l(23,21,24,21,'gold',2);
 g.p(14,25,'gold',3);
}
function rDorian(g,ex){
 hombros(g,'iron');relleno(g,[[14,36],[34,36],[33,40],[15,40]],'iron',FIJO(3));g.l(17,38,31,38,'blood',3);g.l(16,39,32,39,'blood',1);
 for(let i=0;i<6;i++){g.p(36-i*2,43-i,'steel',i%2?1:3);g.p(37-i*2,43-i,'steel',2)}
 cuello(g,'piel2');
 elip(g,24,15,12,9,'hairK',PELO);
 cabeza(g,'piel2');
 relleno(g,[[12,20],[12,11],[16,6],[24,4],[32,6],[36,11],[35,19],[31,13],[27,15],[22,13],[17,15]],'hairK',PELO);
 relleno(g,[[25,13],[31,13],[30,22],[27,19]],'hairK',PELO);g.p(13,8,'hairK',3);g.p(35,8,'hairK',2);g.p(20,3,'hairK',3);g.p(29,3,'hairK',2);
 cara(g,ex,{ceja:'hairK',piel:'piel2'});
 if(ex==='f'){g.p(26,27,'flesh',1)}
}
function rNico(g,ex){
 hombros(g,'azul');g.p(14,42,'salt',3);g.p(33,45,'salt',3);g.p(26,40,'salt',2);
 elip(g,24,45,10,5,'iris',SUAVE);g.p(18,44,'void',0);g.p(17,43,'salt',3);g.l(33,43,37,40,'iris',2);
 cuello(g,'piel');elip(g,24,15,11,8,'hairB',PELO);cabeza(g,'piel');
 relleno(g,[[13,19],[13,12],[18,8],[30,8],[35,13],[35,18],[30,13],[25,15],[19,13]],'hairB',PELO);
 g.l(24,8,27,3,'hairB',2);g.p(28,3,'hairB',3);
 cara(g,ex,{ceja:'hairB',lagrima:1,abierta:1,rubor:1});
}
function rLia(g,ex){
 hombros(g,'web');g.l(16,38,32,38,'salt',3);
 cuello(g,'piel2');elip(g,24,15,11.5,9,'ochre',PELO);
 relleno(g,[[13,22],[11,38],[15,40],[16,24]],'ochre',PELO);relleno(g,[[35,22],[37,38],[33,40],[32,24]],'ochre',PELO);
 g.p(12,32,'blood',3);g.p(13,33,'blood',3);g.p(36,32,'blood',3);g.p(35,33,'blood',3);
 cabeza(g,'piel2');
 relleno(g,[[13,19],[14,11],[20,8],[28,8],[34,11],[35,19],[32,14],[24,12],[16,14]],'ochre',PELO);
 g.l(14,13,34,13,'blood',2);g.p(34,12,'blood',3);
 cara(g,ex,{ceja:'ochre',piel:'piel2',lagrima:1});
}
function rAlba(g,ex){
 hombros(g,'salt');for(let x=10;x<38;x+=3)g.p(x,40,'iris',2);
 cuello(g,'pielA');elip(g,24,17,12.5,11,'azul',PELO);
 relleno(g,[[12,20],[9,44],[16,46],[16,24]],'azul',PELO);relleno(g,[[36,20],[39,44],[32,46],[32,24]],'azul',PELO);
 cabeza(g,'pielA');
 relleno(g,[[13,20],[14,11],[20,8],[28,8],[34,11],[35,20],[31,14],[24,12],[17,14]],'azul',PELO);
 cara(g,ex,{ceja:'azul',piel:'pielA',lagrima:1});
 g.p(16,10,'salt',3);g.p(17,9,'salt',2);
}
function rFarero(g,ex){
 hombros(g,'gold');g.l(24,37,24,47,'gold',1);g.p(23,41,'iron',2);g.p(23,45,'iron',2);
 cuello(g,'drown');cabeza(g,'drown');
 relleno(g,[[14,25],[19,27],[29,27],[34,25],[33,33],[28,38],[20,38],[15,33]],'salt',PELO);
 relleno(g,[[12,15],[36,15],[35,9],[30,6],[18,6],[13,9]],'iron',ROPA);g.l(12,15,36,15,'hairK',1);g.p(24,9,'gold',3);g.p(23,10,'gold',2);
 cara(g,ex,{ceja:'salt',piel:'drown',y:19,m:29});
 g.l(21,27,27,27,'salt',3);g.p(20,28,'salt',2);g.p(28,28,'salt',2);
}
const RETRATOS={tu:[rTu,'nfset'],mecha:[rMecha,'nfset'],ofelia:[rOfelia,'nfset'],dorian:[rDorian,'nfset'],nico:[rNico,'nfts'],lia:[rLia,'nfts'],alba:[rAlba,'dtfs'],farero:[rFarero,'ntf']};
const REMAP_TU={penumbra:null,brasa:{blood:'ember',glowV:'ember'},bastion:{cloak:'iron',blood:'bronze',glowV:'iris'},lazo:{blood:'rosa',glowV:'rosa'}};
for(const[k,[fn,exs]]of Object.entries(RETRATOS)){
 for(const ex of exs){
  if(k==='tu'){for(const[d,rm]of Object.entries(REMAP_TU))IMGCSS.push(`.ret-tu-${d}-${ex}{background-image:url(${hornear(48,48,1,g=>fn(g,ex),rm||undefined).toDataURL()})}`)}
  else IMGCSS.push(`.ret-${k}-${ex}{background-image:url(${hornear(48,48,1,g=>fn(g,ex)).toDataURL()})}`);
 }
}

/* ---- iconos nuevos (16×16) ---- */
Object.assign(ICONOS,{
 historia:g=>{g.r(6,1,4,9,'lantern');g.r(6,12,4,3,'lantern');g.p(7,2,'gold',3)},
 guardian:g=>{g.poly([[2,12],[3,4],[6,8],[8,2],[10,8],[13,4],[14,12]],'gold');g.r(2,12,13,2,'gold');g.p(8,9,'blood',3)},
 alba:g=>{g.e(8,8,5.5,5.5,'azul');g.ex(10,6,4,4);g.p(12,3,'salt',3);g.p(3,12,'salt',3);g.p(13,11,'salt',2)},
 af_marea:g=>{for(let x=1;x<15;x++){g.p(x,6+Math.round(Math.sin(x/2)*2),'azul',3);g.p(x,10+Math.round(Math.sin(x/2+1)*2),'azul',2)}},
 af_brasa:g=>{g.poly([[4,13],[8,1],[12,13]],'ember');g.e(8,11,4,3,'ember');g.e(8,11,2,2,'lantern')},
 af_hierro:g=>{g.r(3,4,10,4,'iron');g.r(5,8,6,3,'iron');g.r(2,11,12,3,'iron');g.p(4,5,'steel',3)},
 af_sal:g=>{g.poly([[8,1],[13,8],[8,15],[3,8]],'salt');g.l(8,2,8,14,'salt',3);g.p(6,6,'iris',3)},
 af_sombra:g=>{g.e(8,8,6,6,'umbra');g.ex(10.5,6.5,5,5);g.p(3,4,'glowV',3);g.p(12,12,'glowV',2)},
 pulsera:g=>{g.e(8,8,6,4,'blood');g.ex(8,8,4,2.4);g.p(3,6,'blood',3);g.p(13,9,'blood',3);g.p(8,4,'gold',3)},
 silbato:g=>{g.r(2,6,9,4,'salt');g.e(11,8,3,3,'salt');g.p(4,7,'void',0);g.l(13,4,15,2,'salt',2)},
 collar:g=>{for(let i=0;i<12;i++){const t=i/11*Math.PI;g.p(8-Math.cos(t)*6,4+Math.sin(t)*7,'ochre',i%2?3:1)}g.e(8,12,2,2,'iris')},
 farolillo:g=>{g.l(8,1,8,3,'iron',2);g.r(5,4,7,9,'iron');g.r(6,5,5,7,'lantern');g.p(8,7,'gold',3);g.r(5,13,7,2,'iron')}
});
for(const k of['historia','guardian','alba','af_marea','af_brasa','af_hierro','af_sal','af_sombra','pulsera','silbato','collar','farolillo'])IMGCSS.push(`.ic-${k}{background-image:url(${hornear(16,16,1,ICONOS[k]).toDataURL()})}`);
MOTIVO.lazo=(g,R)=>{for(let x=3;x<26;x++){const y=6+Math.round(Math.sin(x/3)*3);g.p(x,y,R,3);g.p(x,y+1,R,1)}g.e(14,6,3,3,R);g.ex(14,6,1.4,1.4)};
MOTIVO.campana=(g,R)=>{g.poly([[11,1],[17,1],[19,8],[21,11],[7,11],[9,8]],R);g.p(14,12,R,3);g.l(12,3,11,9,R,3)};

/* ---- registro de sprites nuevos ---- */
const SPRITES2={
 mecha:[32,32,fMecha],ofelia:[32,32,fOfelia],dorian:[32,32,fDorian],nico:[32,32,fNico],perroC:[32,32,fPerroC],
 naufrago:[32,32,fNaufrago],gaviota:[32,32,fGaviota],muneca:[32,32,fMuneca],farero:[32,32,fFarero],hilandera:[32,32,fTejedora],capullo:[32,32,fHilo],
 reina:[48,48,fReina(1)],reina2:[48,48,fReina(2)],tejedoraG:[48,48,fTejedoraG(1)],tejedoraG2:[48,48,fTejedoraG(2)],alba:[48,48,fAlba(1)],alba2:[48,48,fAlba(2)],alba3:[48,48,fAlba(3)],
 jug_lazo:[32,32,fJugador,{blood:'rosa',glowV:'rosa'}]
};
for(const[k,[W,H,fn,rm]]of Object.entries(SPRITES2))IMGCSS.push(`.s-${k}{background-image:url(${hornear(W,H,4,fn,rm).toDataURL()})}`);
/* variantes: evolución (_e), brillante (_b) y brillante evolucionada (_be) de cada Eco y criatura */
const SPR_ECO={lobo:fLobo,monje:fMonje,farol:fFarol,cuervo:fCuervo,sirena:fSirena,guardian:fGuardian,rastrero:fRastrero,larva:fLarva,polilla:fPolilla,ojo:fOjo,perro:fPerro,devoto:fDevoto,ahogado:fAhogado,cantor:fCantor,hilandera:fTejedora,centinela:fCentinela,relojero:fRelojero,naufrago:fNaufrago,gaviota:fGaviota,muneca:fMuneca};
for(const[k,fn]of Object.entries(SPR_ECO)){
 const ex=EVO_EXTRA[k],evo=(g,f)=>{fn(g,f);if(ex)ex(g,f)};
 IMGCSS.push(`.s-${k}_e{background-image:url(${hornear(32,32,4,evo).toDataURL()})}`);
 IMGCSS.push(`.s-${k}_b{background-image:url(${hornear(32,32,4,fn,SHINY).toDataURL()})}`);
 IMGCSS.push(`.s-${k}_be{background-image:url(${hornear(32,32,4,evo,SHINY).toDataURL()})}`);
}

/* ---- fondos nuevos (240×100, tramado) ---- */
function fondoV5(tipo){
 const W=240,H=100,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const R=mulberry(tipo.length*131+7);
 const px=(i,j,col)=>{if(i<0||j<0||i>=W||j>=H)return;x.fillStyle=col;x.fillRect(i,j,1,1)};
 const dith=(i,j,a)=>BAYER[j&3][i&3]/16<a;
 const grad=(y0,y1,cols)=>{for(let j=y0;j<y1;j++)for(let i=0;i<W;i++){const t=(j-y0)/(y1-y0)*(cols.length-1);let k=Math.floor(t+BAYER[j%4][i%4]/16);k=Math.max(0,Math.min(cols.length-1,k));px(i,j,cols[k])}};
 const halo=(cx,cy,r,col,a)=>{for(let j=Math.floor(cy-r);j<cy+r;j++)for(let i=Math.floor(cx-r);i<cx+r;i++){const d=Math.hypot(i-cx,j-cy);if(d<r&&dith(i,j,a*(1-d/r)))px(i,j,col)}};
 if(tipo==='faro'){
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const fila=Math.floor(j/6),off=fila%2?7:0,borde=j%6===0||((i+off)%14===0);px(i,j,borde?'#170f17':(R()<.05?'#2a1f2a':'#241a24'))}
  const ven=(x0)=>{for(let j=14;j<58;j++)for(let i=x0;i<x0+34;i++){const marco=i<x0+2||i>x0+31||j<16||j>55;if(marco){px(i,j,'#120c12');continue}const t=(j-16)/40;px(i,j,j>40?(dith(i,j,.5)?'#28333e':'#1f2833'):(dith(i,j,t)?'#1f2833':'#28333e'));if(j===41)px(i,j,'#3a4652')}for(let j=14;j<58;j++){px(x0+17,j,'#120c12')}for(let i=x0;i<x0+34;i++)px(i,35,'#120c12')};
  ven(18);ven(188);
  halo(120,38,54,'#5a3a20',.5);halo(120,38,30,'#9e4539',.4);
  for(let j=18;j<62;j++)for(let i=104;i<137;i++){const dx=Math.abs(i-120);if(dx<12-(j-18)*.05&&j<56){px(i,j,(dx<3||j%5===0)?'#fbb954':'#f79617')}}
  for(let i=100;i<141;i++){px(i,17,'#2e222f');px(i,62,'#2e222f');px(i,63,'#170f17')}
  for(let j=17;j<63;j++){px(100,j,'#2e222f');px(140,j,'#2e222f')}
  for(let j=62;j<80;j++)for(let i=112;i<129;i++)px(i,j,(i===112||i===128)?'#170f17':'#3e3546');
  for(let k=0;k<7;k++){const y0=76-k*9;for(let i=0;i<22;i++)px(4+i+(k%2)*6,y0,'#3e3546')}
  for(let j=80;j<H;j++)for(let i=0;i<W;i++)px(i,j,(j===80)?'#4c3e24':(i+j*3)%17===0?'#2e1f1a':((j-80)%5===0?'#2a1c17':'#3a2a1e'));
  for(let i=168;i<214;i++){px(i,70,'#4c3e24');px(i,71,'#2e1f1a')}for(let j=71;j<80;j++){px(170,j,'#2e1f1a');px(211,j,'#2e1f1a')}
  for(let i=176;i<184;i++)for(let j=62;j<70;j++)px(i,j,j<64?'#c7dcd0':'#9babb2');px(185,66,'#9babb2');px(186,65,'#9babb2');
  for(let i=192;i<206;i++)for(let j=66;j<70;j++)px(i,j,j%2?'#7a3045':'#a24b6f');
 }else if(tipo==='cuarto'){
  grad(0,H,['#0d1022','#11152b','#151a33']);
  for(let j=10;j<52;j++)for(let i=150;i<196;i++){const m=i<152||i>193||j<12||j>49||i===172||j===30;px(i,j,m?'#2a2f55':(dith(i,j,(j-12)/60)?'#1a2244':'#222c55'))}
  for(let j=14;j<28;j++)for(let i=176;i<190;i++){const d=Math.hypot(i-184,j-20);if(d<5.5)px(i,j,d<4.6?'#d6d2ec':'#9a9fc8')}
  for(let k=0;k<9;k++)px(153+Math.floor(R()*38),13+Math.floor(R()*15),'#8a90b8');
  for(let j=52;j<100;j++)for(let i=0;i<W;i++){const t=Math.abs(i-(172+(j-52)*.9));if(t<22-(j-52)*.1&&dith(i,j,.22))px(i,j,'#2a3366')}
  for(let j=76;j<H;j++)for(let i=0;i<W;i++)if(j===76)px(i,j,'#1d2342');else if((i+(j%2)*5)%22===0)px(i,j,'#0e1226');
  const cama=(x0,col,sab)=>{for(let j=58;j<80;j++)for(let i=x0;i<x0+66;i++){if(j<62&&i<x0+6)px(i,j-12,'#3a2a1e');if(j>=66)px(i,j,j===66?sab:(j>75?'#1a1220':col));else if(i<x0+16)px(i,j,'#d6d2ec')}for(let j=46;j<80;j++){px(x0,j,'#2e1f1a');px(x0+1,j,'#3a2a1e')}};
  cama(14,'#323a6e','#4a5290');cama(220-66,'#5a2e48','#7a3d5e');
  for(let i=170;i<184;i++)for(let j=60;j<66;j++){const d=Math.hypot((i-177)/7,(j-63)/3);if(d<1)px(i,j,d<.6?'#4d9be6':'#4d65b4')}px(172,62,'#0e0a12');
  for(let i=92;i<112;i++)for(let j=62;j<80;j++)px(i,j,(j===62)?'#4c3e24':'#2e1f1a');for(let i=96;i<104;i++)for(let j=55;j<62;j++)px(i,j,j===55?'#ab947a':'#45293f');px(99,58,'#ea4f36');px(100,58,'#ea4f36');
  for(let i=40;i<70;i++)for(let j=16;j<36;j++){const b=i===40||i===69||j===16||j===35;px(i,j,b?'#0e1226':(j<26?'#1a3a4a':'#16304a'))}for(let i=46;i<64;i++)px(i,26+Math.round(Math.sin(i/3)*2),'#4d9be6');
 }else if(tipo==='vacio'){
  grad(0,H,['#06050b','#0b0914','#120d1e','#0b0914']);
  for(let k=1;k<6;k++){const r=k*24;for(let a=0;a<360;a+=1.2){const t=a*Math.PI/180;const i=Math.round(120+Math.cos(t)*r*1.6),j=Math.round(50+Math.sin(t)*r*.5);if(dith(i,j,.5-k*.07))px(i,j,'#2a2352')}}
  for(let k=0;k<70;k++){const i=Math.floor(R()*W),j=Math.floor(R()*H);px(i,j,R()<.3?'#a884f3':'#3e3478')}
  halo(120,50,16,'#6b3e75',.4);
  for(let j=42;j<58;j++)for(let i=113;i<128;i++){const w=3+(j-42)*.35;if(Math.abs(i-120.5)<w)px(i,j,(Math.abs(i-120.5)>w-1.2)?'#1c1533':'#120d1e')}
 }else if(tipo==='fondo'){
  grad(0,H,['#06141a','#0a1d24','#0d262e','#0a1d24','#071419']);
  for(let k=0;k<5;k++){const x0=30+k*45+Math.floor(R()*10);for(let j=0;j<80;j++)for(let i=x0+j*.35-3;i<x0+j*.35+3+j*.08;i++)if(dith(Math.floor(i),j,.18*(1-j/80)))px(Math.floor(i),j,'#1b4a52')}
  for(let i=150;i<230;i++){const h=58+Math.round(Math.sin((i-150)/80*Math.PI)*-18);for(let j=h;j<84;j++)if((i-150)%9<2||j===h)px(i,j,'#0e2a30')}
  for(let j=20;j<76;j++)for(let i=58;i<70;i++){const w=4+(j-20)*.06;if(Math.abs(i-64)<w)px(i,j,j%7===0?'#0a1d24':'#123a40')}
  for(let j=22;j<28;j++)for(let i=60;i<68;i++)px(i,j,dith(i,j,.6)?'#f9c22b':'#7a5a20');
  halo(64,25,14,'#2a5a40',.45);
  for(let j=84;j<H;j++)for(let i=0;i<W;i++)px(i,j,(j===84)?'#1b4a52':(R()<.07?'#0e2a30':'#071419'));
  for(let k=0;k<14;k++){const x0=Math.floor(R()*W),h=8+Math.floor(R()*14);for(let j=0;j<h;j++)px(x0+Math.round(Math.sin(j/2+k)*1.5),84-j,'#0e3a30')}
  for(let k=0;k<26;k++){const i=Math.floor(R()*W),j=Math.floor(R()*80);px(i,j,'#4a8a90');if(R()<.4)px(i+1,j-2,'#2a5a60')}
 }else if(tipo==='amanecer'){
  grad(0,56,['#1c1533','#3e3478','#7a3d6e','#c3546a','#f07a5a','#f9b25a']);
  for(let j=0;j<56;j++)for(let i=0;i<W;i++){const d=Math.hypot(i-150,(j-56)*1.4);if(d<14)px(i,j,d<12?'#fbe08a':'#f9c22b')}
  for(let j=56;j<H;j++)for(let i=0;i<W;i++){const t=(j-56)/44;let col=dith(i,j,t)?'#2a2a5a':'#4a3a6a';if(Math.abs(i-150)<14-(j-56)*.12&&((i+j*3)%5<2))col='#f9c22b';else if(((i*7+j*13)%29===0))col='#c3546a';px(i,j,col)}
  for(let i=0;i<70;i++){const h=Math.round(38+Math.sin(i/14)*4+i*.18);for(let j=h;j<H;j++)px(i,j,'#120d1e')}
  for(let j=18;j<48;j++)for(let i=22;i<34;i++){const w=3+(j-18)*.12;if(Math.abs(i-28)<w)px(i,j,(j>28&&j<34)?'#c8463f':(j%6===0?'#1c1533':'#2a2352'))}
  for(let j=12;j<18;j++)for(let i=24;i<33;i++)px(i,j,'#fbe08a');halo(28,15,18,'#fbe08a',.35);
  for(const[gx,gy]of[[90,22],[104,16],[118,26]]){px(gx,gy,'#1c1533');px(gx-1,gy-1,'#1c1533');px(gx+1,gy-1,'#1c1533');px(gx-2,gy-1,'#1c1533');px(gx+2,gy-1,'#1c1533')}
 }
 return c.toDataURL();
}
FONDOS.push(fondoV5('fondo'));
ZONAS.push('IV · El Fondo');
const FONDOS_ESC={faro:fondoV5('faro'),cuarto:fondoV5('cuarto'),vacio:fondoV5('vacio'),amanecer:fondoV5('amanecer'),fondo:FONDOS[3],orilla:FONDOS[0],ciudad:FONDOS[1],campanario:FONDOS[2]};
