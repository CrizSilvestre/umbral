"use strict";
/* ---- personajes (miran a la derecha) ---- */
function fJugador(g,f){
 const b=f>=2?1:0,sw=[0,1,1,0][f];
 g.poly([[11,14+b],[5-sw,29],[13,29]],'cloak');
 g.r(12,24,3,6,'void');g.r(17,24,3,6,'void');g.r(11,29,4,1,'void');g.r(17,29,4,1,'void');
 g.poly([[12,13+b],[20,13+b],[23,28],[9,28]],'cloak');
 g.l(13,19+b,10,27,'cloak',1);g.l(18,19+b,21,27,'cloak',1);
 g.l(10,21+b,22,21+b,'bronze',1);g.p(16,21+b,'gold',3);
 g.r(11,14+b,10,2,'blood');g.poly([[11,15+b],[6-sw,20+b],[8,20+b],[12,16+b]],'blood');
 g.r(21,17+b,2,4,'cloak');g.p(22,21+b,'skin',2);
 g.l(23,20+b,29,11+b,'steel',3);g.l(24,20+b,30,12+b,'steel',1);g.p(30,10+b,'steel',3);
 g.l(21,19+b,24,22+b,'bronze',2);
 g.p(10,21+b,'glowV',3);g.p(10,22+b,'glowV',2);
 g.e(16,9+b,6,6.5,'cloak');g.l(14,3+b,12,1+b,'cloak',2);
 g.e(17.5,10+b,3.6,3.4,'void');
 const o=f===3?1:3;g.p(16,10+b,'glowV',o);g.p(19,10+b,'glowV',o);
}
const REMAP_SOMBRA={cloak:'umbra',void:'void',blood:'umbra',steel:'glowV',bronze:'umbra',gold:'glowV',skin:'umbra'};
function fRastrero(g,f){
 const s=f%2,b=f>=2?1:0;
 for(let i=0;i<4;i++){const x=10+i*5,d=(i+s)%2;g.l(x,24,x-3+d*2,29,'ash',1);g.p(x-3+d*2,30,'ash',0)}
 g.e(17,21+b,11,6,'ash');
 for(let i=0;i<4;i++){g.l(11+i*5,16+b,12+i*5,26+b,'ash',1);g.p(12+i*5,14+b,'ash',3);g.p(12+i*5,15+b,'bone',3)}
 g.e(7,22+b,5,4,'ash');
 g.l(2,24+b,4,26+b,'salt',2);g.l(3,23+b,1,25+b,'salt',3);
 g.p(4,21+b,'blood',3);g.p(6,20+b,'blood',3);g.p(8,21+b,'blood',2);
}
RAMP.bone=RAMP.salt;
function fLarva(g,f){
 const p=[0,1,1,0][f];
 g.e(24,24,5,4.5+p*.5,'ember');g.e(16,22,6,6+p*.5,'ember');g.e(8,21,5,5,'ember');
 g.l(12,16-p,19,16-p,'ash',2);g.l(21,19,27,19,'ash',2);g.l(5,16,10,16,'ash',1);
 g.p(16,22,'lantern',3);g.p(17,24,'lantern',3);g.p(24,25,'lantern',3);g.p(15,25,'lantern',2);
 for(let i=0;i<5;i++)g.p(6+i*5,27,'ash',1);
 g.l(2,21,4,24,'ash',1);g.l(3,20,5,23,'salt',2);g.p(6,19,'void',0);g.p(5,19,'lantern',3);
}
function fOjo(g,f){
 const y=[0,-1,-2,-1][f];
 for(let i=0;i<4;i++){const x=11+i*3;for(let j=0;j<8;j++){g.p(x+Math.round(Math.sin((j+f*1.5+i*2)*.8)),21+y+j,'flesh',j<3?2:j<6?1:0)}}
 g.e(16,13+y,10,9,'flesh');
 g.e(15,13+y,7,6,'salt');
 g.e(13,13+y,4,4,'iris');
 g.r(12,12+y,2,3,'void');g.p(11,11+y,'salt',3);
 g.p(20,10+y,'blood',2);g.p(21,11+y,'blood',2);g.p(20,16+y,'blood',2);g.p(10,17+y,'blood',1);
 if(f===3){g.l(9,9+y,21,9+y,'flesh',1)}
}
function fPerro(g,f){
 const s=f%2;
 g.e(27,15-s,3,2,'smoke');g.e(29,12-s,2,2,'smoke');g.p(30,9-s,'smoke',2);
 g.r(9,24,2,6-s,'smoke');g.r(13,24,2,5+s,'smoke');g.r(20,24,2,6-s,'smoke');g.r(24,24,2,5+s,'smoke');
 g.e(17,20,9,5,'smoke');
 g.e(9,16,4,4,'smoke');g.r(3,17,5,3,'smoke');
 g.poly([[7,9],[10,13],[6,13]],'smoke');g.poly([[10,10],[12,14],[9,13]],'smoke');
 g.p(7,15,'ember',3);g.p(8,15,'ember',2);g.p(4,20,'salt',3);g.p(6,20,'salt',3);g.p(3,17,'void',0);
 for(let i=0;i<5;i++)g.p(12+i*3,14+((i+f)%2),'smoke',3);
}
function fAhogado(g,f){
 const b=[0,0,1,1][f],sw=f%2;
 g.r(16,24,3,6,'drown');g.r(21,24,3,6,'drown');
 g.e(19,18+b,6,8,'drown');
 g.l(14,15+b,9,25+b,'drown',1);g.l(15,15+b,10,25+b,'drown',2);g.p(8,26+b,'salt',2);g.p(10,27+b,'salt',2);g.p(9,27+b,'salt',3);
 g.e(13,11+b,4,5,'drown');
 for(let i=0;i<5;i++)g.l(11+i*2,7+b,10+i*2+sw,15+b+i%3,'weed',1+i%2);
 g.p(11,11+b,'iris',3);g.r(11,14+b,2,1,'void');
 g.p(21,15+b,'salt',2);g.p(23,19+b,'salt',2);g.p(18,21+b,'salt',2);
 g.p(9,20+(f*3)%9,'iris',3);
}
function fCantor(g,f){
 const a=[0,1,2,1][f];
 g.poly([[13,10],[19,10],[23,30],[9,30]],'salt');
 g.l(14,14,12,29,'salt',1);g.l(18,14,20,29,'salt',1);g.l(16,12,16,29,'salt',3);
 g.l(13,12,8,6-a,'salt',2);g.l(19,12,24,6-a,'salt',2);
 g.e(16,7,3.5,4,'salt');g.r(14,8,2,3,'void');
 g.p(14,6,'void',0);g.p(17,6,'void',0);
 const o=f%2;g.p(10-o,8+o,'iris',3);g.p(9-o,10+o,'iris',3);g.p(8-o,12,'iris',2);
 g.p(12,11,'salt',3);g.p(20,11,'salt',3);g.p(11,29,'iris',2);g.p(21,29,'iris',2);
}
function fCentinela(g,f){
 const b=f>=2?1:0,gl=[3,3,2,3][f];
 g.l(26,2,26,30,'ochre',1);g.poly([[23,2],[30,4],[26,9]],'steel');
 g.r(11,24,4,6,'iron');g.r(18,24,4,6,'iron');g.r(10,29,6,1,'iron');g.r(17,29,6,1,'iron');
 g.r(9,12+b,14,13,'iron');g.l(9,18+b,22,18+b,'iron',0);
 g.e(9,13+b,4,3,'iron');g.e(23,13+b,4,3,'iron');
 g.e(16,8+b,5,5,'iron');g.r(13,8+b,6,2,'void');g.p(14,8+b,'blood',gl);g.p(17,8+b,'blood',gl);
 g.l(16,1+b,16,3+b,'blood',2);g.p(15,2+b,'blood',3);
 g.r(14,19+b,4,3,'void');g.p(15,20+b,'blood',gl);g.p(16,20+b,'ember',gl);
 g.r(2,14+b,7,12,'bronze');g.l(5,16+b,5,23+b,'bronze',1);g.p(5,19+b,'blood',3);g.l(3,15+b,7,15+b,'bronze',3);
}
function fTejedora(g,f){
 const s=f%2;
 g.l(22,0,22,12,'salt',1);
 const kx=[3,8,17,23],ky=[13,10,10,13],fx=[1,5,20,27];
 for(let i=0;i<4;i++){const k=ky[i]+((i+s)%2);g.l(13,19,kx[i],k,'web',2);g.l(kx[i],k,fx[i],29,'web',1)}
 g.e(22,19,8,7,'web');
 g.p(22,15,'gold',3);g.p(21,17,'gold',2);g.p(23,17,'gold',2);g.p(22,19,'gold',2);g.p(21,21,'gold',1);g.p(23,21,'gold',1);
 g.e(13,19,5,4,'web');g.e(8,19,3,3,'web');
 g.p(6,18,'blood',3);g.p(7,17,'blood',3);g.p(8,18,'blood',3);g.p(6,20,'blood',2);
 g.p(5,21,'salt',2);g.p(7,22,'salt',3);
}
function fHilo(g,f){
 const b=f>=2?1:0;
 g.l(16,0,16,12,'salt',1);g.e(16,20+b,5,8,'salt');
 g.l(11,16+b,21,18+b,'salt',1);g.l(11,21+b,21,23+b,'salt',1);g.l(12,25+b,20,26+b,'salt',1);
 g.p(15,19+b,'blood',f===3?1:3);
}
function fPolilla(g,f){
 const w=[0,2,4,2][f],y=[0,-1,-1,0][f],o=Math.round(w/2);
 g.poly([[16,13+y],[4,5+w+y],[2,16+y],[10,21+y]],'ochre');g.poly([[16,13+y],[28,5+w+y],[30,16+y],[22,21+y]],'ochre');
 g.poly([[15,17+y],[6,26+y],[13,27+y]],'ash');g.poly([[17,17+y],[26,26+y],[19,27+y]],'ash');
 g.e(8,12+o+y,2.6,2.6,'lantern');g.p(8,12+o+y,'void',0);g.e(24,12+o+y,2.6,2.6,'lantern');g.p(24,12+o+y,'void',0);
 g.l(5,8+w+y,13,15+y,'ash',1);g.l(27,8+w+y,19,15+y,'ash',1);
 g.e(16,17+y,2.6,7.5,'ash');for(let i=0;i<3;i++)g.l(14,14+i*3+y,18,14+i*3+y,'ochre',1);
 g.e(16,9+y,2.6,2.6,'ash');g.l(15,7+y,12,3+y,'ochre',3);g.l(17,7+y,20,3+y,'ochre',3);
 g.p(15,9+y,'blood',3);g.p(17,9+y,'blood',3);
 if(f%2)g.p(4+f*6,29,'ochre',2);
}
function fDevoto(g,f){
 const b=f>=2?1:0,fl=[3,2,3,2][f];
 g.poly([[11,13+b],[21,13+b],[26,30],[6,30]],'web');
 g.l(17,15+b,19,29,'web',0);g.l(11,22,9,29,'web',1);g.l(22,20,24,29,'web',3);
 g.e(16,10+b,5.5,6.2,'web');g.e(15,11+b,3.4,4.4,'salt');g.l(13,13+b,16,13+b,'salt',1);
 g.l(12,18+b,7,19+b,'web',2);g.e(7,20+b,4,2,'bronze');g.r(3,19+b,8,1,'bronze');g.p(7,19+b,'void',0);
 g.p(7,17-(f%2)+b,'glowV',fl);g.p(6,15-(f%2),'glowV',2);g.p(8,13-((f+1)%2),'glowV',1);
 g.r(26,25,2,5,'salt');g.p(26,24,'lantern',fl);g.p(27,23,'ember',fl-1);
}
function fRelojero(g,f){
 const sw=[-2,-1,2,1][f],b=f>=2?1:0,h=[[3,0],[3,0],[0,3],[-3,0]][f];
 g.r(10,25,4,5,'bronze');g.r(18,25,4,5,'bronze');g.r(9,29,6,1,'iron');g.r(17,29,6,1,'iron');
 g.l(16,24+b,16+sw,30,'iron',2);g.e(16+sw,30,1.6,1.4,'gold');
 g.r(7,10+b,18,15,'bronze');g.l(7,24+b,24,24+b,'bronze',0);
 g.e(16,17+b,6.2,6.2,'iron');g.e(16,17+b,5,5,'salt');
 for(const[a,c]of[[0,-4],[4,0],[0,4],[-4,0]])g.p(16+a,17+b+c,'iron',0);
 g.l(16,17+b,16,13+b,'void',0);g.l(16,17+b,16+h[0],17+b+h[1],'blood',3);g.p(16,17+b,'gold',3);
 g.e(16,5+b,4.2,4.2,'bronze');g.r(13,5+b,7,2,'void');g.p(14,5+b,'lantern',3);g.p(18,5+b,'lantern',3);g.l(16,0+b,16,1+b,'gold',3);
 g.l(7,12+b,2,21+b,'bronze',1);g.l(25,12+b,30,21+b,'bronze',1);
 g.poly([[0,21+b],[5,21+b],[2,27+b]],'steel');g.r(28,21+b,4,2,'iron');
}
function fMercader(g,f){
 const b=f>=2?1:0,fl=[3,2,3,1][f];
 g.r(2,27,28,3,'web');for(let i=0;i<7;i++)g.p(3+i*4,28,'gold',2);
 g.poly([[9,12+b],[21,12+b],[25,27],[5,27]],'cloak');g.l(15,14+b,15,26,'cloak',0);
 g.e(15,9+b,6,6.5,'cloak');g.e(15,10+b,3.6,4,'void');g.p(14,10+b,'lantern',fl);g.p(17,10+b,'lantern',fl);
 g.l(21,16+b,26,20,'cloak',2);g.l(26,12,26,20,'iron',1);g.r(24,13,5,6,'iron');g.r(25,14,3,4,'lantern');g.p(26,15,'gold',3);
 g.e(9,25,2.5,2,'ochre');g.p(9,24,'gold',3);g.r(18,24,3,3,'iron');g.p(19,25,'glowV',3);
}
function fBadajo(g,f){
 const sw=[0,1,0,-1][f];
 g.l(16,0,16+sw,9,'iron',1);g.r(14+sw,8,4,3,'iron');
 g.e(16+sw,19,6,8,'bronze');g.p(13+sw,23,'verd',2);g.p(19+sw,15,'verd',2);
 g.e(16+sw,19,2.5,2,'salt');g.p(16+sw,19,'blood',3);
}
function fCampana(fase){return(g,f)=>{
 const t=fase>=3?[0,1,0,-1][f]:0;
 g.l(14,0,19,10,'iron',1);g.l(34,0,29,10,'iron',1);g.l(15,0,20,10,'iron',2);
 g.r(20+t,6,8,4,'bronze');
 g.poly([[17+t,9],[31+t,9],[35+t,26],[38+t,35],[42+t,40],[6+t,40],[10+t,35],[13+t,26]],'bronze');
 g.r(5+t,39,38,3,'bronze');g.l(6+t,39,42+t,39,'bronze',3);
 g.e(24+t,43,15,1.6,'void');
 g.e(21+t,16,3,2,'verd');g.e(31+t,31,4,2,'verd');g.e(14+t,34,3,1.5,'verd');g.p(26+t,12,'verd',2);
 const o=fase>=2?5:4;g.e(24+t,26,o+2,o,'salt');g.e(24+t,26,o-1,o-1,'blood');g.r(23+t,24,2,5,'void');
 if(fase===1&&f===3)g.l(17+t,26,31+t,26,'bronze',1);
 if(fase>=2){g.l(18+t,12,21+t,20,'void',0);g.l(21+t,20,19+t,28,'void',0);g.l(31+t,14,29+t,22,'void',0);g.l(29+t,22,32+t,30,'void',0)}
 if(fase>=3){g.l(19+t,13,21+t,19,'ember',3);g.l(30+t,15,29+t,21,'ember',3);g.l(12+t,30,16+t,37,'ember',2);g.l(36+t,30,33+t,37,'ember',2);g.p(24+t,26,'lantern',3)}
 g.p(10+t,43+(f*2)%5,'iris',3);g.p(37+t,44+(f+1)%4,'iris',3);g.p(24+t,45+f%3,'iris',2);
}}
/* ecos */
function fLobo(g,f){
 const b=f>=2?1:0,t=f%2;
 g.e(6,26-t,4,2,'fur');g.e(3,23-t,2,2,'fur');g.p(1,20-t,'fur',2);
 g.e(13,22,7,7,'fur');g.r(17,24,2,6,'fur');g.r(20,24,2,6,'fur');
 g.e(18,19,4,5,'fur');
 g.e(21,12+b,4,4,'fur');g.r(24,13+b,4,2,'fur');g.p(27,13+b,'void',1);
 g.poly([[19,9+b],[20,4+b],[22,8+b]],'fur');g.poly([[22,8+b],[24,4+b],[25,9+b]],'fur');
 g.p(23,11+b,'iris',3);g.p(17,18,'salt',3);g.p(18,20,'salt',2);
}
function fMonje(g,f){
 const b=f>=2?1:0;
 g.l(23,5,23,30,'ochre',1);g.e(23,4,2,2,'lantern');g.p(23,4,'lantern',f%2?3:2);
 g.poly([[12,13+b],[19,13+b],[22,30],[9,30]],'ochre');
 g.r(10,20+b,12,1,'blood');g.l(15,15+b,14,29,'ochre',1);
 g.e(16,9+b,3.6,4,'skin');g.p(16,9+b,'void',1);g.p(18,9+b,'void',1);g.p(17,12+b,'skin',1);
 g.r(20,16+b,3,2,'skin');
}
function fFarol(g,f){
 const b=f>=2?1:0,fl=[3,2,3,3][f];
 g.poly([[13,14+b],[19,14+b],[22,27],[10,27]],'teal');g.l(11,26,21,26,'salt',2);
 g.r(13,27,2,3,'void');g.r(17,27,2,3,'void');
 g.e(16,9+b,4,4.5,'skin');g.e(15,7+b,4.5,3,'crow');g.r(11,7+b,2,8,'crow');g.p(12,15+b,'crow',2);
 g.p(17,10+b,'void',1);g.p(19,10+b,'void',1);g.p(18,12+b,'blood',2);
 g.l(19,15+b,22,18+b,'skin',2);
 g.l(23,16+b,23,18+b,'iron',1);g.r(21,19+b,5,6,'iron');g.r(22,20+b,3,4,'lantern');g.p(23,21+b,'lantern',fl);g.p(23,22+b,'lantern',3);
}
function fCuervo(g,f){
 const b=f%2;
 g.l(2,27,29,27,'ochre',2);g.l(2,28,29,28,'ochre',0);g.p(6,26,'weed',2);g.p(25,26,'weed',2);
 g.e(15,20+b,6,5,'crow');g.poly([[9,21+b],[3,26+b],[8,24+b]],'crow');
 g.e(20,14+b,3.5,3.5,'crow');g.poly([[23,13+b],[28,15+b],[23,16+b]],'gold');
 g.p(21,13+b,'gold',3);g.e(13,19+b,4,3,'crow');g.l(10,20+b,16,22+b,'crow',3);
 g.l(14,25,14,27,'gold',1);g.l(17,25,17,27,'gold',1);
}
function fSirena(g,f){
 const y=[0,-1,-1,0][f],h=f%2;
 g.poly([[12,20+y],[20,20+y],[18,27+y],[14,31]],'salt');g.l(14,22+y,15,30,'salt',1);
 g.e(16,16+y,4,5,'salt');g.e(17,9+y,3.5,4,'salt');
 g.e(14,8+y,4,4,'ember');g.l(11,8+y,5-h,14+y,'ember',2);g.l(12,10+y,7,18+y+h,'ember',1);g.l(11,6+y,6,4+y-h,'ember',3);g.p(4-h,15+y,'lantern',3);
 g.p(18,9+y,'ember',3);g.p(20,9+y,'ember',3);
 g.l(19,15+y,25,12+y,'salt',2);g.p(26,11+y,'lantern',3);g.p(27,10+y-h,'ember',3);
}
function fGuardian(g,f){
 const b=f>=2?1:0;
 g.poly([[9,13+b],[4,29],[12,29]],'blood');
 g.r(11,24,3,6,'iron');g.r(17,24,3,6,'iron');
 g.r(10,12+b,11,13,'gold');g.l(10,19+b,20,19+b,'gold',1);
 g.e(10,13+b,3,3,'gold');g.e(21,13+b,3,3,'gold');
 g.e(15,7+b,4.5,5,'gold');g.r(13,7+b,6,2,'void');g.p(16,7+b,'salt',f===3?1:3);g.l(15,1+b,15,2+b,'blood',2);
 g.r(20,11+b,8,15,'iron');g.r(21,12+b,6,13,'gold');g.l(24,13+b,24,23+b,'iron',1);g.l(22,16+b,26,16+b,'iron',1);
}
/* iconos 16×16 */
const ICONOS={
 combate:g=>{g.l(3,3,12,12,'steel',3);g.l(12,3,3,12,'steel',3);g.l(2,10,5,13,'bronze',2);g.l(13,10,10,13,'bronze',2)},
 elite:g=>{g.e(8,9,5,5,'salt');g.r(5,8,2,2,'void');g.r(9,8,2,2,'void');g.p(6,8,'blood',3);g.p(10,8,'blood',3);g.l(4,6,1,1,'bronze',2);g.l(12,6,15,1,'bronze',2);g.r(6,13,5,2,'salt');g.p(7,14,'void',0);g.p(9,14,'void',0)},
 descanso:g=>{g.l(3,14,12,12,'ochre',1);g.l(3,12,12,14,'ochre',2);g.e(8,8,3.5,4.5,'ember');g.p(8,3,'ember',2);g.e(8,10,1.6,2.4,'lantern')},
 evento:g=>{g.e(8,8,7,4.5,'salt');g.e(8,8,3,3,'glowV');g.p(8,8,'void',0);g.p(7,7,'salt',3)},
 tienda:g=>{g.e(8,10,5.5,4.6,'ochre');g.r(5,4,6,3,'ochre');g.l(5,6,11,6,'bronze',1);g.l(6,3,10,3,'bronze',2);g.e(8,10,2,2,'gold');g.p(7,9,'gold',3);g.p(12,13,'gold',3);g.p(13,12,'gold',2)},
 jefe:g=>{g.poly([[6,2],[10,2],[12,10],[14,13],[2,13],[4,10]],'bronze');g.r(2,12,13,2,'bronze');g.e(8,8,1.5,1.5,'blood');g.p(8,15,'iron',2)},
 linterna:g=>{g.l(6,1,10,1,'iron',2);g.r(4,3,8,11,'iron');g.r(5,4,6,9,'void');g.p(8,9,'glowV',3);g.p(7,10,'glowV',2);g.p(8,7,'umbra',2)},
 espejo:g=>{g.e(8,7,5,6,'iron');g.e(8,7,3.5,4.5,'void');g.p(6,5,'glowV',3);g.p(7,4,'glowV',2);g.r(7,13,2,3,'bronze')},
 colmillo:g=>{g.poly([[4,2],[12,2],[8,15]],'salt');g.p(8,12,'glowV',3);g.l(5,3,11,3,'glowV',2)},
 brujula:g=>{g.e(8,8,6.5,6.5,'bronze');g.e(8,8,4.8,4.8,'salt');g.l(5,11,11,5,'blood',2);g.l(5,11,8,8,'iron',1);g.p(8,1,'bronze',3)},
 cantimplora:g=>{g.e(8,10,5.5,5,'ochre');g.r(6,2,4,4,'iron');g.l(2,5,4,9,'blood',2);g.p(6,8,'ochre',3)},
 piedra:g=>{g.e(8,9,6.5,4,'ash');g.l(3,8,13,7,'ash',3);g.p(11,7,'salt',3)},
 campanilla:g=>{g.poly([[6,3],[10,3],[12,10],[13,12],[3,12],[4,10]],'bronze');g.l(9,4,7,11,'void',0);g.p(8,14,'bronze',3)},
 yesca:g=>{g.e(8,12,5.5,3,'ochre');g.e(8,8,2.8,4,'ember');g.e(8,9,1.4,2,'lantern');g.p(8,3,'ember',2)},
 brasero:g=>{g.poly([[2,8],[14,8],[11,13],[5,13]],'iron');g.l(6,14,4,15,'iron',1);g.l(10,14,12,15,'iron',1);g.e(6,6,2,3,'ember');g.e(10,5,2,3.5,'ember');g.p(8,7,'lantern',3)},
 escudo:g=>{g.poly([[3,2],[13,2],[13,8],[8,14],[3,8]],'iron');g.l(8,3,8,12,'bronze',2);g.l(4,6,12,6,'bronze',2)},
 erizo:g=>{g.e(8,8,4,4,'iron');for(const[a,b]of[[8,1],[8,15],[1,8],[15,8],[3,3],[13,3],[3,13],[13,13]])g.l(8,8,a,b,'steel',3);g.e(8,8,3,3,'iron')}
};
/* arte de carta 28×13 */
const MOTIVO={
 hoja:(g,R)=>{g.l(8,10,22,2,R,3);g.l(9,11,23,3,R,1);g.p(23,1,R,3);g.l(5,8,9,12,'bronze',2);g.l(3,12,6,10,'ochre',1)},
 tajo2:(g,R)=>{g.l(5,11,15,1,R,3);g.l(11,12,21,2,R,3);g.l(4,11,14,1,R,1);g.l(10,12,20,2,R,1);g.p(16,0,R,3);g.p(22,1,R,3)},
 escudo:(g,R)=>{g.poly([[9,1],[19,1],[19,6],[14,12],[9,6]],R);g.l(14,2,14,10,'gold',2);g.l(10,4,18,4,'gold',2)},
 luna:(g,R)=>{g.e(14,6,5.5,5.5,R);g.ex(16.5,4.8,4.6,4.6);g.p(5,3,'salt',3);g.p(22,9,'salt',3);g.p(8,10,'salt',2);g.p(21,2,'salt',2)},
 ojo:(g,R)=>{g.e(14,6,9,4,'salt');g.e(14,6,3.5,3.5,R);g.p(14,6,'void',0);g.p(13,5,'salt',3);g.l(5,2,8,3,'salt',1);g.l(20,3,23,2,'salt',1)},
 llama:(g,R)=>{g.poly([[10,9],[14,0],[18,9]],R);g.e(14,9,4,3.5,R);g.e(14,9,2,2.5,'lantern');g.p(9,4,R,3);g.p(19,6,R,3)},
 mano:(g,R)=>{g.e(14,9,4.5,3,R);g.r(10,2,2,7,R);g.r(13,1,2,7,R);g.r(16,2,2,7,R);g.r(19,4,2,5,R);g.l(9,9,7,7,R,2)},
 doble:(g,R)=>{g.e(10,3,2,2,'steel');g.poly([[8,5],[12,5],[13,12],[7,12]],'steel');g.e(18,3.5,2,2,R);g.poly([[16,6],[20,6],[21,12],[15,12]],R);g.p(18,3,'glowV',3)},
 espiral:(g,R)=>{g.e(14,6,6,6,R);g.ex(14,6,4.5,4.5);g.e(14,6,3,3,R);g.ex(14,6,1.5,1.5);g.p(14,6,'salt',3)},
 corazon:(g,R)=>{g.e(11,5,3,3,'blood');g.e(17,5,3,3,'blood');g.poly([[8,6],[20,6],[14,12]],'blood');g.p(10,4,'blood',3)},
 estrella:(g,R)=>{g.l(14,0,14,12,R,3);g.l(7,6,21,6,R,3);g.l(11,3,17,9,R,1);g.l(17,3,11,9,R,1);g.p(14,6,'salt',3)},
 garra:(g,R)=>{for(let i=0;i<3;i++){g.l(8+i*4,11,14+i*4,1,R,3);g.l(9+i*4,11,15+i*4,1,R,1)}},
 ola:(g,R)=>{for(let x=3;x<26;x++){g.p(x,6+Math.round(Math.sin(x/2.6)*3),R,3);g.p(x,9+Math.round(Math.sin(x/2.6+1)*2),R,1)}},
 muro:(g,R)=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++)g.r(6+c*6+(r%2?3:0),1+r*4,5,3,R)},
 espinas:(g,R)=>{for(let i=0;i<5;i++)g.poly([[4+i*4,12],[6+i*4,2+(i%2)*3],[8+i*4,12]],R)},
 cadena:(g,R)=>{for(let i=0;i<5;i++){const x=4+i*5;if(i%2){g.e(x,6,2.2,3.2,'iron');g.ex(x,6,.9,1.8)}else{g.e(x,6,3.2,2.2,'iron');g.ex(x,6,1.8,.9)}}g.p(25,10,R,3);g.p(26,11,R,2);g.p(2,2,R,2)},
 llamas:(g,R)=>{for(let i=0;i<3;i++){g.poly([[4+i*7,11],[7+i*7,2+(i%2)*2],[10+i*7,11]],R);g.p(7+i*7,9,'lantern',3)}}
};
const IMGCSS=[];
const SPRITES={
 jugador:[32,32,fJugador],sombra:[32,32,fJugador,REMAP_SOMBRA],jug_brasa:[32,32,fJugador,{blood:'ember',glowV:'ember',steel:'lantern'}],jug_bastion:[32,32,fJugador,{cloak:'iron',blood:'bronze',glowV:'iris'}],
 rastrero:[32,32,fRastrero],larva:[32,32,fLarva],ojo:[32,32,fOjo],perro:[32,32,fPerro],ahogado:[32,32,fAhogado],cantor:[32,32,fCantor],
 centinela:[32,32,fCentinela],polilla:[32,32,fPolilla],devoto:[32,32,fDevoto],relojero:[32,32,fRelojero],tejedora:[32,32,fTejedora],hilo:[32,32,fHilo],badajo:[32,32,fBadajo],
 campana:[48,48,fCampana(1)],campana2:[48,48,fCampana(2)],campana3:[48,48,fCampana(3)],
 mercader:[32,32,fMercader],lobo:[32,32,fLobo],monje:[32,32,fMonje],farol:[32,32,fFarol],cuervo:[32,32,fCuervo],sirena:[32,32,fSirena],guardian:[32,32,fGuardian]
};
for(const[k,[W,H,fn,rm]]of Object.entries(SPRITES))IMGCSS.push(`.s-${k}{background-image:url(${hornear(W,H,4,fn,rm).toDataURL()})}`);
for(const[k,fn]of Object.entries(ICONOS))IMGCSS.push(`.ic-${k}{background-image:url(${hornear(16,16,1,fn).toDataURL()})}`);

/* fondos por zona (240×100, tramado) */
const BAYER=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function fondo(z){
 const W=240,H=100,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const R=mulberry(11+z*97);
 const px=(i,j,col)=>{x.fillStyle=col;x.fillRect(i,j,1,1)};
 const grad=(y0,y1,cols)=>{for(let j=y0;j<y1;j++)for(let i=0;i<W;i++){const t=(j-y0)/(y1-y0)*(cols.length-1);let k=Math.floor(t+BAYER[j%4][i%4]/16-.5+.5);k=Math.max(0,Math.min(cols.length-1,k));px(i,j,cols[k])}};
 const dith=(i,j,a)=>BAYER[j%4][i%4]/16<a;
 if(z===0){
  grad(0,H,['#0c1017','#11161f','#171e28','#1f2833','#28333e']);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const d=Math.hypot(i-188,j-22);if(d<11)px(i,j,d<9.5?'#cdd4d6':'#9aa3a8');else if(d<22&&dith(i,j,(22-d)/40))px(i,j,'#2c3a46')}
  px(184,19,'#aab3b8');px(185,19,'#aab3b8');px(190,25,'#aab3b8');px(191,24,'#aab3b8');px(186,26,'#b4bcc0');
  for(let i=0;i<W;i++){const h1=Math.round(60+Math.sin(i*.03)*6+Math.sin(i*.071+1)*3);for(let j=h1;j<H;j++)px(i,j,'#131a22');const h2=Math.round(71+Math.sin(i*.05+2)*5+Math.sin(i*.13)*2);for(let j=h2;j<H;j++)px(i,j,'#0e131a')}
  const arbol=(x0,h)=>{for(let j=0;j<h;j++){px(x0,84-j,'#080b10');if(j<h*.6)px(x0+1,84-j,'#080b10')}let bx=x0,by=84-h;for(let k=0;k<4;k++){const L=4+Math.floor(R()*7),d=R()<.5?-1:1,yy=84-Math.floor(h*(.45+R()*.5));for(let s=0;s<L;s++)px(x0+d*s,yy-Math.floor(s*.6),'#080b10')}};
  arbol(28,34);arbol(64,22);arbol(150,28);arbol(214,38);arbol(110,16);
  for(let j=84;j<H;j++)for(let i=0;i<W;i++)px(i,j,(j===84)?'#1a222c':R()<.06?'#1a222b':'#0b0f14');
  for(let j=66;j<86;j++)for(let i=0;i<W;i++){const a=.22*Math.sin((j-66)/20*Math.PI)*(0.6+0.4*Math.sin(i*.04+j*.2));if(dith(i,j,a))px(i,j,'#2c3743')}
 }else if(z===1){
  grad(0,H,['#090a16','#0d1022','#131833','#1a2244','#222c55']);
  for(let k=0;k<34;k++)px(Math.floor(R()*W),Math.floor(R()*40),R()<.25?'#8a90b8':'#353a5c');
  const torre=(x0,w,h,col,ventana)=>{const top=78-h;let d=0;for(let i=x0;i<x0+w;i++){if((i-x0)%2===0)d=R()<.5?Math.floor(R()*6):0;for(let j=top+d;j<80;j++)px(i,j,col)}
   if(ventana)for(let j=top+4;j<76;j+=5)for(let i=x0+2;i<x0+w-2;i+=4)if(R()<.18)px(i,j,R()<.5?'#d9b45a':'#5b6aa8')};
  for(let k=0;k<11;k++)torre(Math.floor(R()*230),8+Math.floor(R()*14),18+Math.floor(R()*40),'#0e1226',true);
  for(let k=0;k<7;k++)torre(Math.floor(R()*230),12+Math.floor(R()*18),10+Math.floor(R()*22),'#0a0d1c',false);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(j>=78){const base=(j===78)?'#2a3a6a':'#0a1128';px(i,j,base);if(R()<.05)px(i,j,'#1d2b58');if(j>80&&((i+j*7)%23===0))px(i,j,'#3a4c86')}}
  for(let k=0;k<20;k++){const i=Math.floor(R()*W),j=80+Math.floor(R()*18);for(let s=0;s<3+Math.floor(R()*5);s++)px(i+s,j,R()<.2?'#a08a4a':'#2a3a70')}
 }else{
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const fila=Math.floor(j/5),off=fila%2?6:0;const borde=j%5===0||((i+off)%12===0);px(i,j,borde?'#0f0b13':(R()<.04?'#1c1622':'#16111c'))}
  const ventana=(cx)=>{for(let j=6;j<66;j++)for(let i=cx-22;i<=cx+22;i++){const dx=i-cx;const arco=j<28?Math.hypot(dx,(j-28)*1.1)<=22:Math.abs(dx)<=22;if(!arco)continue;const marco=(Math.abs(dx)>=20)||(j<28&&Math.hypot(dx,(j-28)*1.1)>20);if(marco){px(i,j,'#09070c');continue}const mull=dx===0||Math.abs(dx)===11||j===40;px(i,j,mull?'#0b080f':(dith(i,j,.35+(66-j)/180)?'#3e3478':'#2a2352'))}
   const mx=cx+8,my=22;for(let j=my-6;j<=my+6;j++)for(let i=mx-6;i<=mx+6;i++)if(Math.hypot(i-mx,j-my)<5.5&&!(i===cx+11))px(i,j,'#d6d2ec')};
  ventana(120);
  for(let j=66;j<88;j++)for(let i=90;i<150;i++){const w=30+(j-66)*1.3;if(Math.abs(i-120)<w&&dith(i,j,.18-(j-66)/180))px(i,j,'#3e3478')}
  const pilar=(x0)=>{for(let j=0;j<88;j++)for(let i=x0;i<x0+18;i++)px(i,j,i===x0+2?'#2a2032':i>x0+14?'#07050a':'#120e17');for(let i=x0-3;i<x0+21;i++){px(i,8,'#221a2a');px(i,9,'#07050a')}};
  pilar(22);pilar(198);
  for(let j=82;j<H;j++)for(let i=0;i<W;i++){const t=(i+(j-82)*2)%14===0||j===82;px(i,j,j===82?'#2a2032':t?'#0c0910':'#141018')}
  for(const cx of[46,190]){px(cx,74,'#c8c0a0');px(cx,75,'#c8c0a0');px(cx,76,'#c8c0a0');px(cx,73,'#ffc040');px(cx,72,'#f08a3a');for(let j=60;j<80;j++)for(let i=cx-8;i<cx+8;i++){const d=Math.hypot(i-cx,j-72);if(d<8&&d>1.5&&dith(i,j,.3*(1-d/8)))px(i,j,'#5a3a20')}}
 }
 return c.toDataURL();
}
const FONDOS=[0,1,2].map(fondo);
const ZONAS=['I · Orilla gris','II · Ciudad anegada','III · Campanario'];

