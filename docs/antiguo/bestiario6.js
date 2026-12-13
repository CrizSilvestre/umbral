"use strict";
/* =====================================================================================
   BESTIARIO v6: todos los personajes y criaturas esculpidos con el Escultor.
   Convenciones: miran a la derecha · el suelo está en y≈H-3 · t = fase del ciclo (0…1).
   ===================================================================================== */
const sn=t=>Math.sin(t*TAU),cs=t=>Math.cos(t*TAU);

/* ---------- Ari (tú): chaval de hoy arrastrado al Umbral; el Don le tiñe pelo y ojos y le da un arma ----------
   «_d» = forma despierta (tras el Despertar del Don): la transformación de manga. */
const VAR_ARI={
 penumbra:{pelo:'peloB',ojo:'#ffc94a',sud:'sudadera',forro:'telaV',cam:'gris',pant:'vaquero',capucha:1,hoja:'sangre',gema:'#c27dff',llama:['#3b1a73','#6d3ac0','#a170f0','#f1e2ff'],tent:2},
 brasa:{pelo:'peloR',ojo:'#ff9a3c',sud:'sudadera',forro:'telaR',cam:'negro',pant:'tela',capucha:0,puntas:1,grietas:1,hoja:'oxido',gema:'#ffd04a',llama:['#8e1a0c','#d9420f','#fb8a1e','#fff3c0'],brasas:1},
 bastion:{pelo:'peloN',ojo:'#7fe8ff',sud:'telaA',forro:'hierro',cam:'gris',pant:'tela',capucha:1,escudo:1,hoja:'hierro',gema:'#7fe8ff',hombrera:1},
 lazo:{pelo:'peloV',ojo:'#8ff0b0',sud:'sudadera',forro:'verde',cam:'gris',pant:'vaquero',capucha:0,coleta:1,hoja:'bronce',gema:'#b6ffcf',hilos:'#9df0b4',farol:1},
 base:{pelo:'pelo',ojo:'#d8c8a8',sud:'sudadera',forro:'tela',cam:'gris',pant:'vaquero',capucha:0,sinArma:1,mechon:1}
};
function fHeroe(s,t,f,pose,V,D){
 const b=sn(t)*.45,w=sn(t),at=pose==='atk',ab=at?-2:0,ax=at?5:0,ay=at?-3:0;
 const HX=43,HY=16.5+b; /* centro de la cabeza */
 /* aura de la forma despierta */
 if(D&&V.llama){for(let i=0;i<5;i++)s.llama(24+i*6.5,70,9+(i%2)*6,3,t+i*.2,V.llama.slice(0,3),-8,i*3)}
 /* tentáculos de sombra: finos, ondulantes, con borde violeta */
 if(V.tent){const n=4+(D?3:0);for(let i=0;i<n;i++){const ph=t*TAU+i*1.7,P=[],L=16+(i%3)*5+(D?7:0),ang=-2.4+i*.33;
  for(let j=0;j<9;j++){const q=j/8;P.push([35+Math.cos(ang)*L*q+Math.sin(ph+q*5)*2.2*q,25+Math.sin(ang)*L*q*.8+Math.cos(ph+q*4)*1.6*q,-7-i*.5,(1.9-(i%2)*.4)*(1-q*.9)])}
  s.tubo(P,{m:'sombraviva',k:.8})}}
 /* coleta al viento (Lazo) */
 if(V.coleta){const P=[];for(let j=0;j<8;j++){const q=j/7;P.push([38-q*17,11+q*9+Math.sin(t*TAU+q*3.5)*2.2*q,-5,3*(1-q*.65)])}s.tubo(P,{m:V.pelo,k:1});s.esf(38.5,11,-2,1.7,{m:V.forro})}
 /* pierna trasera estirada hacia atrás (zancada) */
 s.cap(36,45,-2,30,55,-2,3.9,3.4,{m:V.pant});s.cap(30,55,-2,25,65,-2,3.4,2.9,{m:V.pant});
 s.elip(24,67,-1,5,2.6,3.4,{m:'negro'});s.lin(19,69,29,69,'lino',4,1);s.lin(21,66,26,66,'lino',2,1);
 /* brazo trasero: barre hacia atrás con la palma abierta */
 s.cap(35,27+b,-3,29,33+b,-3,3.4,3,{m:V.sud});s.cap(29,33+b,-3,24+ab,38+b,-2,3,2.6,{m:V.sud});
 s.elip(22.8+ab,39.6+b,-1,2.2,2,2,{m:'palida'});
 /* torso: camiseta + sudadera holgada y abierta */
 s.elip(41.5,34+b,0,7,9,5.4,{m:V.cam,k:2});
 s.tela([[39.5,26+b],[42.5,26+b],[43.5,46],[38.5,46]],2.6,2,{m:V.forro,borde:1.5});
 s.tela([[32,25+b],[39.5,24+b],[40.5,35],[39,46.5],[30,47],[29.5,35]],1,5.5,{m:V.sud,pl:{f:1.1,a:.9,ang:.15},borde:3,domo:.7});
 s.tela([[43.5,24+b],[50,25+b],[52.5,35],[51.5,46.5],[44,47],[43.5,35]],3,5.5,{m:V.sud,pl:{f:1.1,a:.9,ang:-.12},borde:3,domo:.7});
 s.caja(29.5,45.5,3,23,2.8,2.4,{m:V.sud,r:1});
 if(!V.capucha){s.elip(38,22.5+b,-1,6,3.4,3.6,{m:V.sud,k:2})} /* capucha caída tras la nuca */
 if(V.hombrera){s.elip(48,26+b,7,5.4,3.8,3.4,{m:'hierro'});s.lin(44,25+b,52,26+b,'bronce',4,11);s.elip(47,32+b,6,4.2,2.8,2.8,{m:'hierro'})}
 if(V.cam==='gris'){s.lin(42,27+b,41.5,32+b,'lino',3,7);s.pix(41.5,33+b,'hierro',4,8);s.lin(44,27+b,44,31+b,'lino',3,7);s.pix(44,32+b,'hierro',4,8)}
 /* pierna delantera: rodilla doblada hacia el enemigo */
 s.cap(44,45,2,50,53,3,4,3.5,{m:V.pant});s.cap(50,53,3,52,65,3,3.5,3,{m:V.pant});
 s.elip(53.6,67,4,5.2,2.6,3.4,{m:'negro'});s.lin(49,69,59,69,'lino',4,4);s.lin(51,66,57,66,'lino',2,4);
 /* cabeza grande y adelantada, cuello corto */
 s.cap(41.5,21+b,1,42,24+b,1,2.6,2.8,{m:'palida'});
 s.elip(HX,HY,2,5.6,6.3,5.2,{m:'palida'});s.elip(HX+2.8,HY+3.4,4,2.6,2,2.6,{m:'palida'});
 if(V.capucha){/* capucha alzada: sombra sobre los ojos, el pelo asoma */
  s.elip(HX-1.6,HY-1.6,0,8,8.8,6.6,{m:V.sud,k:2});s.cap(HX-6,HY+5,0,HX+3,HY+6,1,3.8,3.8,{m:V.sud,k:2});s.cap(HX-4,HY-8,-1,HX-9,HY-10,-3,2.6,.8,{m:V.sud,k:1});
  s.hueco(HX+2.6,HY-.6,7.4,4.4,6,4.6,{m:'negro'});
  s.elip(HX+2.2,HY+.2,5.4,3.3,4.8,3,{m:'palida'});s.elip(HX+3.6,HY+3.2,6,1.9,1.5,1.6,{m:'palida'});
  const nm=D?8:6;for(let i=0;i<nm;i++){const x=HX-1.5+i*1.25,ln=5.5+(i%3)*1.8+(D?2.5:0);s.cap(x,HY-6.5,8,x+2.6+(i%2)*.8,HY-6.5+ln,9,1.2,.35,{m:V.pelo})}
  if(D)for(let i=0;i<5;i++){const P=[];for(let j=0;j<6;j++){const q=j/5;P.push([HX-7-q*12,HY-4+i*2+q*6+Math.sin(t*TAU+q*3+i)*2*q,-4,1.5*(1-q*.7)])}s.tubo(P,{m:V.pelo})}
 }else{/* pelo con volumen: masa sobre la cabeza, picos hacia atrás y flequillo */
  s.elip(HX-1,HY-3.2,1,6.6,5.2,5.4,{m:V.pelo,k:1.5});s.elip(HX-3.6,HY,0,4,5,4,{m:V.pelo,k:1.5});
  const P=V.puntas?[[HX-3,HY-6,HX-7,HY-15],[HX,HY-7,HX+1,HY-16],[HX+3,HY-6,HX+7,HY-13],[HX-5,HY-3,HX-14,HY-9],[HX-6,HY,HX-15,HY-1],[HX-5,HY+3,HX-12,HY+6]]
   :[[HX-3,HY-6,HX-8,HY-11],[HX,HY-7,HX+1,HY-12],[HX-5,HY-3,HX-13,HY-6],[HX-6,HY+1,HX-13,HY+3],[HX-5,HY+4,HX-10,HY+8]];
  for(const[x0,y0,x1,y1]of P){const dd=D?1.25:1,ex=x0+(x1-x0)*dd,ey=y0+(y1-y0)*dd+(V.puntas?sn(t+x0*.1)*.7:0);s.cap(x0,y0,2,ex,ey,1,2.6,.35,{m:V.pelo,k:.8});if(V.puntas)s.emis(ex,ey,D?'#fff3c0':'#ffb347')}
  for(let i=0;i<4;i++){const x=HX+.5+i*1.5;s.cap(x,HY-6,7,x+2.4,HY-1+(i%2)*1.8,8,1.25,.4,{m:V.pelo})}
 }
 /* el ojo: brilla bajo el flequillo; despierto deja estela */
 const oy=HY+.2,ox=HX+4;
 if(f!==5||D){s.ojo(ox,oy,V.ojo,{halo:!V.sinArma});if(D){s.emis(ox-2,oy,V.ojo,29);s.emis(ox-3,oy+.5,V.ojo,28);s.emis(ox-4,oy+1,V.llama?V.llama[1]:V.ojo,27)}}
 else s.pix(ox,oy,'palida',1,30);
 s.pix(ox-3.2,oy+.3,'negro',1,20);
 /* careta de carnaval del Umbral (Penumbra despierta): negra, cuernos cortos, espejitos y dientes */
 if(D&&V.tent){s.elip(HX+3,HY-.5,8,3.8,5,2.2,{m:'negro'});for(const[x0,y0,x1,y1]of[[HX+1,HY-4,HX-1,HY-9],[HX+3,HY-4.5,HX+4,HY-10],[HX+5,HY-4,HX+8,HY-8],[HX,HY-2,HX-4,HY-5]])s.cap(x0,y0,9,x1,y1,9,1.1,.2,{m:'hueso'});
  s.emis(ox,oy,'#ffc94a',12);s.emis(ox+1,oy,'#fff1b0',12);for(let i=0;i<4;i++)s.pix(HX+2+i,HY+3,'hueso',5,12);s.emis(HX+1,HY-1.5,'#c27dff',12);s.emis(HX+6,HY-1.5,'#c27dff',12)}
 /* brazo delantero con el arma */
 s.cap(48,27+b,6,52+ax*.4,33+b+ay*.5,8,3.4,3,{m:V.sud});s.cap(52+ax*.4,33+b+ay*.5,8,56+ax,38+b+ay,10,3,2.5,{m:V.sud});
 s.elip(57+ax,39.4+b+ay,11,2.2,2.1,2,{m:'palida'});
 if(V.grietas){s.lin(51+ax*.4,34+b,55+ax,38+b+ay,'fuego',D?5:4,12);s.emis(53+ax*.6,36+b+ay*.6,'#ffd04a');if(D)s.lin(29,33+b,25,38+b,'fuego',4,0)}
 if(!V.sinArma&&!V.escudo){const hx=57.5+ax,hy=39+b+ay,dx=at?12:8,dy=at?-1:7;
  s.cap(hx-1.7,hy-2.5,12,hx+1.7,hy+2.5,12,1,1,{m:'hierro'});s.emis(hx,hy,V.gema,13);
  s.tubo([[hx+1,hy+.5,12,1.8],[hx+dx*.55,hy+dy*.4-1.5,12,1.4],[hx+dx,hy+dy,12,.3]],{m:V.hoja});
  s.lin(hx+2,hy-.5,hx+dx-1,hy+dy-1.5,V.hoja,5,13);
  if(V.brasas)for(let i=0;i<3;i++){const q=(t+i/3)%1;s.emis(hx+3+i*2,hy+i-q*5,q<.5?'#ffd04a':'#fb8a1e',14)}}
 if(V.escudo){const ex=54+ax*.6,ey=39+b+ay*.5;s.caja(ex-6.5,ey-14,12,13,28,3,{m:'hierro',r:2.5});
  s.lin(ex-5.5,ey-13,ex-5.5,ey+13,'bronce',4,16);s.lin(ex+5.5,ey-13,ex+5.5,ey+13,'bronce',2,16);
  const ne=D?8:6;for(let i=0;i<ne;i++){s.cap(ex+6.5,ey-12+i*(24/ne),15,ex+(D?10.5:9),ey-13+i*(24/ne),15,.9,.2,{m:'hierro'})}
  s.lin(ex,ey-7,ex,ey+7,'oro',4,17);s.pix(ex-1,ey-8,'oro',5,17);s.pix(ex+1,ey-8,'oro',5,17);s.emis(ex,ey-9,D?'#7fe8ff':'#fff3b0',17);s.lin(ex-2,ey+7,ex+2,ey+7,'oro',3,17);
  s.cap(23+ab,40+b,-1,19+ab,29+b,-1,1,1,{m:'hierro'});s.esf(18.5+ab,28+b,-1,2.4,{m:'hierro'});
  if(D){s.elip(HX-1.5,HY-6.5,9,5.4,3,3,{m:'hierro'});s.emis(ox,oy,'#cffaff',12)}}
 if(V.farol){const fx=21+ab,fy=46+b+w*.6;s.lin(22.6+ab,41+b,fx,fy-3,'bronce',2,0);s.torno(fx,1,[[fy-3,1.4],[fy-1,3],[fy+3,3],[fy+4,1.8]],{m:'bronce'});
  s.emis(fx,fy,'#fff6c2',6);s.emis(fx,fy+1,'#ffd665',6);s.emis(fx+1,fy+.5,'#ffd665',6);s.emis(fx-1,fy+.5,'#f3a42a',6);
  const nh=D?18:10;for(let i=0;i<nh;i++){const q=i/(nh-1),px=58+ax-q*12+Math.sin(q*9+t*TAU)*2,py=38+b+ay-q*9+Math.cos(q*7+t*TAU)*3;s.emis(px,py,i%3?V.hilos:'#e8fff0',14)}
  for(let i=0;i<3;i++){const x=31+i*6.5;s.caja(x,47,4,2,5+(i%2)*2,1,{m:'papel',r:.6});s.pix(x+1,49,'sangre',3,6)}
  if(D)for(let i=0;i<12;i++){const a=i/12*TAU+t*TAU*.5;s.emis(HX-1+Math.cos(a)*9,HY-8+Math.sin(a)*3.5,'#b6ffcf',i%2?-2:10)}}
 /* llamas en la mano trasera (Penumbra violeta, Brasa naranja) */
 if(V.llama){s.llama(22.5+ab,39.5+b,D?17:12,D?4.2:3.2,t,V.llama,4,1);s.llama(24.5+ab,38.5+b,D?11:7.5,2.3,t+.4,V.llama,5,4);
  for(let i=0;i<6;i++){const q=(t*1.3+i/6)%1;s.emis(26+i*5+sn(q+i)*1.5,68-q*9,V.llama[1+(i%2)],-3)}}
}
for(const[k,V]of Object.entries(VAR_ARI)){const key=k==='penumbra'?'jugador':k==='base'?'ari':'jug_'+k;
 SPR6[key]={w:72,h:72,n:8,dur:1.1,fn:(s,t,f,p)=>fHeroe(s,t,f,p,V,0)};
 if(k!=='base')SPR6[key+'_d']={w:72,h:72,n:8,dur:.9,fn:(s,t,f,p)=>fHeroe(s,t,f,p,V,1)}}

/* ---------- la Sombra de Penumbra: tu sombra, crecida y con hambre ---------- */
SPR6.sombra={w:88,h:88,n:8,dur:1.4,remap:null,fn(s,t,f){
 const b=sn(t)*1.2;
 /* cuerpo que se deshace en humo por abajo */
 for(let i=0;i<7;i++){const q=(t+i/7)%1;s.esf(30+i*5+sn(q+i)*2,80-q*10,0,4-q*2.5,{m:'sombraviva',k:2})}
 s.tela([[30,30+b],[58,30+b],[64,60],[60,78],[50,74],[44,80],[36,74],[26,78],[24,58]],0,8,{m:'sombraviva',pl:{f:.9,a:2,abre:.03,cx:44,y0:30},domo:.8});
 s.elip(44,34+b,2,15,10,8,{m:'sombraviva',k:4});
 /* capucha con cuernos de pelo */
 s.elip(46,20+b,3,10,11,8,{m:'sombraviva',k:3});
 for(const[x0,y0,x1,y1]of[[40,12,30,0],[45,10,46,-2],[50,12,60,1],[38,18,26,14]])s.cap(x0,y0+b,2,x1,y1+b+sn(t+x0*.05),1,3.4,.3,{m:'sombraviva',k:1});
 s.hueco(50,21+b,9,6,7,5,{m:'negro'});
 s.ojo(48,20+b,'#e9dcff',{r:2});s.ojo(55,20+b,'#e9dcff',{r:2});
 for(let i=0;i<5;i++)s.emis(47+i*2,27+b+(i%2),'#8a74e6',12);
 /* brazos largos con garras */
 s.cap(58,34+b,6,68,46+b+sn(t+.2),8,4,3,{m:'sombraviva',k:2});s.cap(68,46+b+sn(t+.2),8,74,58+b,8,3,2,{m:'sombraviva'});
 for(let i=0;i<4;i++)s.cap(74,58+b,8,76+i*1.5,66+b-i*.5,8,1.1,.2,{m:'sombraviva'});
 s.cap(30,34+b,-2,20,48+b,-2,4,3,{m:'sombraviva',k:2});s.cap(20,48+b,-2,16,60+b,-2,3,2,{m:'sombraviva'});
 for(let i=0;i<14;i++){const q=(t+i/14)%1;s.emis(26+(i*7)%40+sn(q+i)*2,70-q*40,i%3?'#6d3ac0':'#a170f0',-4)}
}};

/* ---------- Devoto sin rostro (zona II-III, Sombra) ---------- */
SPR6.devoto={w:64,h:64,n:8,dur:1.3,fn(s,t,f){
 const b=sn(t)*.7,bal=sn(t)*1.2;
 /* hábito largo con pliegues y bajo deshilachado */
 s.tela([[22,18+b],[42,18+b],[48,40],[50,60],[44,58],[40,61],[34,59],[29,61],[24,58],[16,60],[17,40]],0,6,{m:'telaA',pl:{f:.9,a:1.4,ang:.05,fase:.4},borde:5});
 s.elip(32,26+b,2,10,9,6,{m:'telaA',k:3});
 /* capucha alta */
 s.torno(32,1,[[2+b,1],[6+b,5],[12+b,8.5],[18+b,9.5],[21+b,8]],{m:'telaA',dz:.8});
 /* cara lisa de cera, sin rasgos, con una lágrima que gotea */
 s.elip(33,13+b,7,5,6.2,4,{m:'cera'});
 s.gota(31,17+b,3,'cera',12);s.gota(35,18+b,2,'cera',12);
 s.grieta([[33,9+b],[33,11+b]],2);
 /* velas derretidas sobre la cabeza */
 for(const[x,h,z]of[[27,6,-1],[33,9,0],[38,5,-1]]){const y0=2+b;s.torno(x,z+2,[[y0-h+1,1.2],[y0+1,1.5]],{m:'cera'});
  const fl=sn(t*2+x)*.6;s.emis(x,y0-h-1,'#ffd665');s.emis(x+fl,y0-h-2,'#fb8a1e');if(h>6)s.emis(x,y0-h-3,'#d06a12')}
 s.gota(25,4+b,4,'cera',8);s.gota(40,5+b,3,'cera',8);
 /* manos juntas rezando con un rosario de espinas de pez */
 s.cap(25,27+b,6,31,33+b,9,2.6,2.2,{m:'telaA'});s.cap(39,27+b,6,33,33+b,9,2.6,2.2,{m:'telaA'});
 s.elip(32,33.5+b,11,2.8,3.4,2.4,{m:'palida'});s.lin(32,31+b,32,36+b,'palida',1,14);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*.9+.15,x=32+Math.cos(a)*5,y=37+b+Math.sin(a)*6+bal*.2;s.esf(x,y,10,.9,{m:'hueso'})}
 s.esf(32,44+b,10,1.6,{m:'oro'});s.emis(32,44+b,'#fff3b0');
 /* ex-voto: corazón de lata colgado */
 s.elip(23,40+b,8,2.2,2.6,1,{m:'oro'});s.lin(23,36+b,23,38+b,'hueso',2,8);
}};

/* ---------- Ahogado (zona II, Marea) ---------- */
SPR6.ahogado={w:64,h:64,n:8,dur:1.2,fn(s,t,f){
 const b=sn(t)*1,sw=sn(t+.15);
 /* piernas cortas y pies descalzos hinchados */
 s.cap(27,46,0,24,58,0,4,3.4,{m:'ahogada'});s.cap(37,46,1,40,58,1,4.2,3.6,{m:'ahogada'});
 s.elip(23,59.5,1,4.4,2.3,3,{m:'ahogada'});s.elip(41,59.5,2,4.4,2.3,3,{m:'ahogada'});
 /* cuerpo abotargado, encorvado hacia delante */
 s.elip(31,38+b,0,12.5,12,9,{m:'ahogada',k:3});s.elip(36,30+b,3,9,8,7,{m:'ahogada',k:4});
 /* camisa rota y red de pesca enredada */
 s.tela([[21,30+b],[40,26+b],[44,36+b],[41,46+b],[24,49+b],[19,42+b]],6,2.5,{m:'lino',pl:{f:1.1,a:.7,ang:.7},borde:2});
 for(let i=0;i<5;i++){s.grieta([[20+i*5,32+b],[26+i*4,48+b]],1);s.grieta([[19,36+i*3+b],[43,33+i*3+b]],1)}
 s.borrar(30,40+b,2,2.5);s.borrar(36,44+b,1.6,1.8);
 /* percebes de sal */
 for(const[x,y]of[[24,36],[27,44],[38,40],[42,31],[22,41]]){s.esf(x,y+b,9,1.3,{m:'sal'})}
 /* cabeza caída con algas por pelo */
 s.elip(44,24+b,5,6.5,6.8,6,{m:'ahogada',k:2});
 s.hueco(46.5,27+b,10,2.2,2.6,2,{m:'negro'});s.gota(46,29+b,4,'mar',13);
 s.ojo(48,22.5+b,'#7ff8e0');
 for(let i=0;i<7;i++){const x=38+i*1.8,ln=8+((i*5)%4);s.tubo([[x,18+b,9],[x+sw*.6,22+b+ln*.4,10],[x+sw*1.2-1,22+b+ln,9]].map(p=>[p[0],p[1],p[2],1.1-i%2*.3]),{m:'alga'})}
 /* brazos largos colgando hacia delante, dedos afilados */
 s.cap(41,32+b,6,47,42+b+sw*.5,10,3.6,3,{m:'ahogada'});s.cap(47,42+b+sw*.5,10,52,50+b+sw,11,3,2.2,{m:'ahogada'});
 for(let i=0;i<3;i++)s.cap(52,50+b+sw,11,54+i*1.4,55+b+sw,11,.9,.5,{m:'hueso'});
 s.cap(23,32+b,-3,18,44+b-sw*.5,-2,3.4,2.8,{m:'ahogada'});
 s.gota(52,56+b,3,'mar',12);s.gota(27,50+b,3,'mar',8);
}};
