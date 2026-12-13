"use strict";
/* ============ estado ============ */
let P,G,FX=[];
function estadoNuevo(pant){
 P={hp:70,max:70,block:0,energy:3,maxE:3,shade:0,reserva:0,sMode:'golpe',st:{},pow:{},deck:[],pila:[],mano:[],desc:[],agot:[],jugadas:0,es:0,rango:0,rel:[],ceniza:0,ecoBonus:0};
 G={pant,paso:0,elegidos:[],enemigos:[],sel:null,ocupado:false,don:null,tara:null,tipoCombate:'combate',turno:0,eco:null,eco2:null,fragRun:0,desbloq:{},grieta:0,mapa:[],zmap:[],hist:{},nombradosRun:[],nuevosRun:[],evoluciones:[],guardianes:0,despertar:null,rangoDon:0,
  stats:{dano:0,recibido:0,cartas:0,turnos:0,maxGolpe:0,maxSombra:0,muertos:0,nombrados:0,eficaz:0,relevos:0}};
}
function nuevaPartida(pant){estadoNuevo(pant||'titulo');render()}
const tiene=k=>P.rel.includes(k);

/* ============ reglas de combate ============ */
const NEUTRO={st:{}};
const alive=()=>G.enemigos.filter(e=>e.hp>0);
const idDe=t=>t===P?'pl':'en-'+t.uid;
const afJugador=()=>G.don==='lazo'?(G.eco?ECOS[G.eco.k].af:null):((DONES[G.don]||{}).af||null);
function hit(t,base,de=P,af){
 if(!t||t.hp<=0)return 0;
 if(af===undefined)af=de===P?afJugador():null;
 let d=base+((de.st&&de.st.str)||0);
 if(de===P&&G.mult)d*=G.mult;
 const ef=t===P?1:efic(af,t.af);
 if(ef!==1)d=Math.floor(d*ef);
 if(de.st&&de.st.weak)d=Math.floor(d*.75);
 if(t.st.vul)d=Math.floor(d*1.5);
 d=Math.max(0,d);
 const ab=Math.min(t.block,d);t.block-=ab;const real=d-ab;t.hp-=real;
 if(t===P)G.stats.recibido+=real;else{G.stats.dano+=real;if(real>G.stats.maxGolpe)G.stats.maxGolpe=real;if(real>=25)encargo('golpe25')}
 if(ef!==1&&t!==P&&d>0){FX.push({k:'efic',id:idDe(t),m:ef});if(ef>1){G.stats.eficaz++;encargo('eficaz');if(!SIM()&&real>=30)logro('eficaz')}}
 FX.push({k:'hit',id:idDe(t),n:real,ab,big:real>=20});
 if(t===P){if(real>0&&G.despertar==='erizo')P.st.thorns=(P.st.thorns||0)+1;salvar();munecaCura()}
 else if(t.hp<=0)matar(t);
 if(t===P&&de!==P&&de!==NEUTRO&&de.hp>0&&P.st.thorns)directo(de,P.st.thorns,'var(--iron)');
 if(t!==P&&de===P&&t.hp>0&&t.st.thorns)hit(P,t.st.thorns,NEUTRO);
 return real;
}
function directo(t,n,col){if(t.hp<=0)return;t.hp-=n;if(t===P)G.stats.recibido+=n;else G.stats.dano+=n;FX.push({k:'hit',id:idDe(t),n,col});if(t===P)salvar();else if(t.hp<=0)matar(t)}
function salvar(){
 if(P.hp>0)return;
 const gi=[G.eco,G.eco2].findIndex(e=>e&&e.k==='guardian');
 if(gi>=0&&!P.salvado){P.hp=1;P.salvado=1;if(gi===1)[G.eco,G.eco2]=[G.eco2,G.eco];FX.push({k:'fase',t:'[ El Guardián se interpone. ]'});return}
 if(G.despertar==='fenix'&&!P.fenix){P.fenix=1;P.hp=Math.ceil(P.max*.3);FX.push({k:'fase',t:'[ Renaces de tus cenizas. ]'});FX.push({k:'cura',id:'pl',n:P.hp})}
}
function munecaCura(){if(P.hp>0&&P.hp<=P.max*.35&&!P.muneca&&G.eco&&G.eco.k==='muneca'){P.muneca=1;heal((evoE(G.eco)?12:8)+2*vEco(G.eco));FX.push({k:'eco',n:1})}}
function matar(t){
 t.hp=0;G.stats.muertos++;if(!SIM()){M.total.muertos++;if(M.total.muertos>=100)logro('cazador')}
 t.tMuerte=performance.now();FX.push({k:'muere',id:idDe(t)});
 if(t.carta){const c=t.carta;t.carta=null;if(!G.ocupado&&P.mano.length<10)P.mano.push(c);else P.desc.push(c);FX.push({k:'texto',id:idDe(t),t:'Recuperas '+C[c.k].n})}
 if(G.despertar==='hoguera'&&t.st.burn){const o=alive().filter(x=>x!==t);if(o.length)status(pick(o),'burn',t.st.burn)}
}
function block(n){if(n<=0)return;if(G.despertar==='yunque')n+=1;P.block+=n;FX.push({k:'blk',id:'pl',n})}
function heal(n){const a=P.hp;P.hp=Math.min(P.max,P.hp+n);FX.push({k:'cura',id:'pl',n:P.hp-a})}
function shade(n){if(n<=0)return;P.shade+=n;if(P.shade>G.stats.maxSombra)G.stats.maxSombra=P.shade;FX.push({k:'sombra',n})}
function consumir(n){const u=Math.min(n,P.shade);P.shade-=u;
 if(u>0&&tiene('espejo')&&!P.espejoT){P.espejoT=1;const r=Math.floor(u/2);if(r)shade(r)}
 if(u>0&&G.despertar==='eclipse'){const h=Math.min(u,6-(P.eclipseT||0));if(h>0){P.eclipseT=(P.eclipseT||0)+h;heal(h)}}
 return u}
function status(t,k,n){if(!n||!t)return;if(k==='burn'&&t!==P){if(tiene('yesca'))n++;if(G.despertar==='hoguera')n++}t.st[k]=(t.st[k]||0)+n;if(k==='burn')FX.push({k:'fuego',id:idDe(t)})}
function draw(n){for(let i=0;i<n;i++){if(!P.pila.length){if(!P.desc.length)break;P.pila=shuffle(P.desc);P.desc=[]}if(P.mano.length>=10)break;const c=P.pila.pop();c.nuevo=1;P.mano.push(c)}}
function decae(x){for(const k of['weak','vul']){if(x.st[k]){x.st[k]--;if(!x.st[k])delete x.st[k]}}}
const dmgSombra=()=>P.shade+1+(tiene('colmillo')?3:0);

/* ============ criaturas: especie, brillantes y Nombrar ============ */
const especie=e=>e.def.base||e.k;
const nombrableK=k=>!!(CRIA[k]&&!CRIA[k].no);
const umbralNombre=e=>e.def.elite?.25:.35;
const puedeNombrar=e=>!!e&&e.hp>0&&!e.def.boss&&!e.def.rival&&nombrableK(especie(e))&&e.hp<=Math.ceil(e.max*umbralNombre(e));
const costeNombrar=()=>P.nombrar0?0:1;
function nombrar(e){
 if(G.ocupado||G.pant!=='combate')return false;
 if(!e){const L=alive().filter(puedeNombrar);if(!L.length){aviso('Ninguna criatura está lo bastante débil para escucharte');return false}
  if(L.length===1)e=L[0];else{G.modoNombrar=!G.modoNombrar;G.sel=null;render();return false}}
 if(!puedeNombrar(e)){aviso(e.def.boss||e.def.rival?'A quien no recuerda nada, no lo puedes nombrar así':!nombrableK(especie(e))?'Eso no tiene nombre que devolver':'Todavía no te escucha: bájale más los PV');return false}
 if(P.energy<costeNombrar()){aviso('Nombrar cuesta 1 de energía');return false}
 P.energy-=costeNombrar();G.modoNombrar=false;G.sel=null;
 const k=especie(e),nombre=nombreDe(k);
 e.hp=0;e.nombrado=nombre;e.tMuerte=performance.now();G.nombCombate=(G.nombCombate||0)+1;G.stats.nombrados++;G.nombradosRun.push(k);
 FX.push({k:'nombra',id:idDe(e),t:nombre,br:e.brillante});
 registrarNombre(k,e.brillante,nombre);
 tras();
 return true;
}

/* ============ enemigos ============ */
function nuevoEnemigo(k,mult=1){
 const d=E[k];if(G.grieta>=1)mult*=1.08;if(!d.boss)mult*=[1,1.15,1.3,1.4][Math.min(3,zonaDe(G.paso))];
 const vu=G.vu&&G.vu[G.paso]||0,cor=G.corrientes||[];if(vu)mult*=1+.3*vu;if(cor.includes('marea_alta'))mult*=1.15;if(G.grieta>=6&&d.elite)mult*=1.15;
 const hp=Math.round((d.hp[0]+rnd(d.hp[1]-d.hp[0]+1))*mult);
 const e={uid:++uid,k,def:d,n:d.n,spr:d.spr||k,af:d.af,hp,max:hp,block:0,st:{},mi:rnd(2),fase:1};
 if(G.tara==='mirada')e.st.str=1;if(!d.boss)e.st.str=(e.st.str||0)+[0,1,1,2][Math.min(3,zonaDe(G.paso))];if(d.espinas)e.st.thorns=d.espinas;if(d.boss||d.ia==='reloj'||d.rival||d.ia==='farero')e.mi=0;
 if(G.grieta>=2&&(d.elite||d.boss))e.st.str=(e.st.str||0)+1;
 if(G.grieta>=4&&d.boss){e.hp+=30;e.max+=30}
 if(vu)e.st.str=(e.st.str||0)+vu;if(cor.includes('furia'))e.st.str=(e.st.str||0)+1;if(cor.includes('espinas')&&(d.elite||d.boss))e.st.thorns=(e.st.thorns||0)+3;if(G.grieta>=9&&d.boss)e.st.str=(e.st.str||0)+2;if(G.grieta>=10)e.st.str=(e.st.str||0)+1;
 const sp=especie(e);
 if(nombrableK(sp)&&!CRIA[sp].noEco&&Math.random()<(cor.includes('brillo')?1/10:1/50)){e.brillante=1;e.spr=sp+'_b';e.n+=' ✧';FX.push({k:'brilla',id:idDe(e)})}
 if(!SIM()&&!window.DEMO)M.codice.vis[sp]=(M.codice.vis[sp]||0)+1;
 return e;
}
function convocar(k){if(alive().length>=5)return null;const e=nuevoEnemigo(k);e.mi=0;G.enemigos.push(e);e.int=elegirMov(e);FX.push({k:'nace',id:idDe(e)});return e}
function envolver(){
 if(alive().length>=5)return;
 let c=P.pila.pop();if(!c&&P.desc.length)c=P.desc.splice(rnd(P.desc.length),1)[0];if(!c)return;
 const cap=convocar('capullo');if(!cap){P.desc.push(c);return}
 cap.carta=c;cap.n='Capullo · '+C[c.k].n+(c.up?'+':'');
 FX.push({k:'texto',id:idDe(cap),t:'Envuelve «'+C[c.k].n+'»'});
}
const IA={
 reloj:e=>e.def.moves[e.mi++%3],
 cantor:e=>{if(alive().filter(x=>x!==e).length===0)return{n:'Lamento',a:10};const m=e.def.moves[e.mi%3];e.mi++;return m},
 hilandera:e=>{let m=e.def.moves[e.mi%3];e.mi++;if(m.summon&&alive().filter(x=>x.k==='hilo').length>=2)m={n:'Picadura',a:6,x:2,vul:1};return m},
 capullo:()=>({n:'Apretar',b:4}),
 dorian:e=>e.def.moves[e.mi++%4],
 farero:e=>{let m=e.def.moves[e.mi++%4];if(m.summon&&alive().filter(x=>x.k==='naufrago').length>=2)m={n:'Ancla',a:21};return m},
 campana:e=>{
  if(e.fase===1){const L=[{n:'Tañido',a:12},{n:'Resonancia',weak:1,vul:1,b:12},{n:'Repique',a:4,x:3},{n:'Hundirse',b:18,str:2}];return L[e.mi++%4]}
  if(e.fase===2){const L=[{n:'Llamada',a:6,x:2},{n:'Marea',a:12,weak:1},{n:'Convocar',summon:'badajo',b:10}];let m=L[e.mi++%3];if(m.summon&&alive().filter(x=>x.k==='badajo').length>=2)m={n:'Marea',a:12,weak:1};return m}
  e.t3=(e.t3||0)+1;return e.t3%2?{n:'Toque de difuntos',a:8+3*e.t3}:{n:'Repique final',a:6,x:3}},
 reina:e=>{const L=e.fase===1?[{n:'Polvo de luz',a:6,weak:1},{n:'Llamar a sus hijas',summon:'polilla',b:8},{n:'Aleteo',a:4,x:3},{n:'Deslumbrar',a:8,vul:1}]:[{n:'Llamarada',a:13},{n:'Enjambre',summon:'polilla',a:5},{n:'Polvo ardiente',a:7,weak:1},{n:'Aleteo furioso',a:4,x:3}];
  let m=L[e.mi++%L.length];if(m.summon&&alive().filter(x=>x.k==='polilla').length>=2)m=e.fase===1?{n:'Aleteo',a:4,x:3}:{n:'Llamarada',a:13};return m},
 tejedora:e=>{const L=e.fase===1?[{n:'Enredar',a:9,weak:1},{n:'Envolver',envolver:1,b:10},{n:'Picadura',a:7,x:2,vul:1}]:[{n:'Hilo rojo',a:13,weak:1},{n:'Envolver',envolver:2,b:8},{n:'Tejer nombres',tejer:1,a:6,x:2}];
  let m=L[e.mi++%L.length];if(m.envolver&&alive().filter(x=>x.k==='capullo').length>=3)m={n:'Picadura',a:7,x:2,vul:1};return m},
 alba:e=>{
  if(e.fase===3){e.t3=(e.t3||0)+1;return e.t3%2?{n:'Para siempre',a:12+3*e.t3}:{n:'Lágrimas',a:8,x:2,weak:1}}
  const L=e.fase===1?[{n:'Nana',a:12,weak:1},{n:'Marea alta',a:6,x:3},{n:'Dormir más',b:20,str:2},{n:'Llamar a sus muñecas',summon:'muneca',b:8}]:[{n:'Campanada',a:18,vul:1},{n:'Abrazo frío',a:9,drain:3,b:6},{n:'Llamar a la tripulación',summon:'naufrago',b:10},{n:'Resaca',resaca:1,a:12},{n:'Pesadilla',a:7,x:3}];
  let m=L[e.mi++%L.length];if(m.summon&&alive().filter(x=>x.k===m.summon).length>=2)m=L[0];return m}
};
function elegirMov(e){
 const d=e.def;if(IA[d.ia])return IA[d.ia](e);
 let m=d.moves[e.mi%d.moves.length];e.mi++;
 if(m.summon&&alive().filter(x=>x.k===m.summon).length>=2)m=d.moves.find(x=>x.a&&!x.summon)||{n:'Golpe',a:8};
 return m;
}
const FASES={
 campana:e=>{
  if(e.fase===1&&e.hp<=e.max*.6){e.fase=2;e.spr='campana2';delete e.st.weak;delete e.st.vul;e.block+=15;convocar('badajo');e.mi=0;e.int=elegirMov(e);FX.push({k:'fase',t:'[ La Campana se agrieta. ]'})}
  if(e.fase===2&&e.hp<=e.max*.25){e.fase=3;e.spr='campana3';e.st.str=(e.st.str||0)+3;e.int=elegirMov(e);FX.push({k:'fase',t:'[ Toque de difuntos. ]'})}},
 reina:e=>{if(e.fase===1&&e.hp<=e.max*.5){e.fase=2;e.spr='reina2';e.st.str=(e.st.str||0)+1;delete e.st.weak;e.mi=0;e.int=elegirMov(e);FX.push({k:'fase',t:'[ La lámpara de la Reina se rompe. ]'})}},
 tejedora:e=>{
  if(e.fase===1&&e.hp<=e.max*.5){e.fase=2;e.spr='tejedoraG2';e.block+=10;e.mi=0;e.int=elegirMov(e);FX.push({k:'fase',t:'[ La Tejedora deshace su red. ]'})}
  if(e.hp<=e.max*.25&&flag('dorian2')&&!flag('lia')&&!G.cartaLia&&!SIM()){G.cartaLia=1;if(P.mano.length<10)P.mano.push(mk('nombrelia'));else P.desc.push(mk('nombrelia'));FX.push({k:'fase',t:'[ Recuerdas lo que te pidió Dorian. ]'})}},
 alba:e=>{
  if(e.fase===1&&e.hp<=e.max*.6){e.fase=2;e.spr='alba2';e.af='sombra';delete e.st.weak;delete e.st.vul;e.block+=15;e.mi=0;e.int=elegirMov(e);FX.push({k:'fase',t:'[ La pesadilla despierta. Alba ahora es de Sombra. ]'})}
  if(e.fase===2&&e.hp<=e.max*.25){e.fase=3;e.spr='alba3';e.af='sal';e.mi=0;const ap=e.st.burn;if(ap){e.st.burn=Math.floor(ap/2);if(!e.st.burn)delete e.st.burn}e.int=elegirMov(e);FX.push({k:'fase',t:ap?'[ Alba llora: sus lágrimas apagan la mitad de tus brasas. Ahora es de Sal. ]':'[ Alba llora. Ahora es de Sal. ]'})}
  if(e.fase===3&&letrasCompletas()&&!G.cartaAlba&&!SIM()){G.cartaAlba=1;if(P.mano.length<10)P.mano.push(mk('nombrealba'));else P.desc.push(mk('nombrealba'));FX.push({k:'fase',t:'[ Las cuatro letras arden en tu mano. ]'})}}
};
function chequearFases(){for(const e of G.enemigos){if(e.hp>0&&FASES[e.def.ia])FASES[e.def.ia](e)}}

/* ============ combate ============ */
const posZona=p=>{let i=0;while(p-i-1>=0&&zonaDe(p-i-1)===zonaDe(p))i++;return i};
const esGuardian=t=>t==='guardian'||t==='jefe'||t==='alba';
function empezarCombate(tipo,grupoForzado){
 G.tipoCombate=tipo;G.turno=0;G.nombCombate=0;G.cartaLia=0;G.cartaAlba=0;
 const z=zonaDe(G.paso);
 let grupo=grupoForzado;
 if(!grupo){
  conSemilla('c'+G.paso,()=>{
  if(esGuardian(tipo))grupo=[G.guardianActual=typeof elegirGuardian==='function'?elegirGuardian(z):GUARDIANES[Math.min(3,z)]];
  else if(tipo==='elite')grupo=[pick(ELITES[Math.min(3,z)])];
  else{const pz=POOL[Math.min(3,z)];grupo=pick(pz[Math.min(pz.length-1,posZona(G.paso)>=2?1:0)])}
  });
 }
 const mult=tipo==='elite'&&z===2?1.25:1;
 G.enemigos=grupo.map(k=>nuevoEnemigo(k,mult));
 G.enemigos.forEach(e=>e.int=elegirMov(e));
 Object.assign(P,{block:0,shade:0,reserva:0,st:{},pow:{},pila:shuffle(P.deck.slice()),mano:[],desc:[],agot:[],salvado:0,piedra:0,fenix:0,muneca:0,ecoBonus:tiene('pulsera')?2:0,ecoNext:0,relevoT:0,nombrar0:0,eclipseT:0,energiaExtra:0});
 for(const e of[G.eco,G.eco2])if(e)e.crece=0;
 P.pila.forEach(c=>c.nuevo=0);
 G.pant='combate';G.sel=null;G.ocupado=false;G.marca=null;G.modoNombrar=false;
 transicion(()=>{presentarCombate();inicioTurno()});
}
function inicioTurno(){
 G.turno++;G.stats.turnos++;
 if(G.despertar==='fortaleza')P.block=Math.min(P.block,40);else if(!P.pow.baluarte)P.block=0;
 P.energy=P.maxE+(P.energiaExtra||0);P.energiaExtra=0;P.jugadas=0;P.sMode='golpe';P.espejoT=0;P.relevoT=0;P.nombrar0=0;P.eclipseT=0;
 let n=5+(G.tara==='fragil'?1:0);
 if(G.turno===1){
  if(G.don==='penumbra')shade(1);
  if(tiene('linterna'))shade(3);
  if(tiene('escudo'))block(10);
  if(tiene('erizo'))status(P,'thorns',3);
  if(G.despertar==='erizo')status(P,'thorns',3);
  if(tiene('campanilla'))alive().forEach(e=>status(e,'vul',1));
  if(tiene('brujula'))n+=2;
  if(G.corrientes&&G.corrientes.includes('bruma'))n=Math.max(1,n-1);
  if(G.corrientes&&G.corrientes.includes('sangre')&&P.hp>3)directo(P,3);
  if(G.eco&&G.eco.k==='rastrero'&&evoE(G.eco))status(P,'thorns',2);
  if(tiene('silbato')&&G.eco)ecoActua(G.eco,true);
 }
 if(P.reserva){const r=Math.ceil(P.reserva*1.5);P.reserva=0;shade(r)}
 if(P.pow.noche)shade(P.pow.noche);
 if(G.despertar==='legion')shade(1);
 if(P.pow.pira)alive().forEach(e=>status(e,'burn',P.pow.pira));
 if(tiene('brasero')&&alive().length)status(pick(alive()),'burn',2);
 ecoInicio(G.eco);
 if(P.pow.sincronia&&G.eco)ecoActua(G.eco,true);
 chequearFases();
 draw(n);
 FX.push({k:'turno'});
 render();reproducir();
 if(!alive().length)tras();
}
function necesitaObjetivo(d){return(d.t==='atk'&&!d.all)||d.tg}
const vfn=c=>n=>(c.up||c.tup)?Math.ceil(n*1.4):n;
const STORY_OBJ={nombrelia:'tejedora',nombrealba:'alba'};
function jugar(i,obj){
 if(G.ocupado||G.pant!=='combate')return false;
 const c=P.mano[i];if(!c)return false;const d=C[c.k];
 if(d.t==='cur'){aviso('Lastre: esta carta no se puede jugar');return false}
 if(d.c>P.energy){aviso('No te alcanza la energía');return false}
 if(G.tara==='juramento'&&P.jugadas>=4){aviso('Juramento corto: ya jugaste 4 cartas este turno');return false}
 if(necesitaObjetivo(d)&&!(obj&&obj.hp>0)){const al=alive().filter(e=>!d.story||e.k===STORY_OBJ[c.k]);if(al.length===1)obj=al[0];else{G.sel=(G.sel===i?null:i);G.modoNombrar=false;render();return false}}
 if(d.story&&obj.k!==STORY_OBJ[c.k]){aviso('Ese nombre no es el suyo');return false}
 if(necesitaObjetivo(d))G.marca=obj;
 volarCarta(i);
 P.energy-=d.c;P.jugadas++;G.stats.cartas++;P.mano.splice(i,1);G.sel=null;G.modoNombrar=false;
 encargo('carta');
 const efecto=()=>{
  if(d.t==='atk'&&tiene('piedra')&&!P.piedra){P.piedra=1;G.mult=2}
  d.f(obj,vfn(c));
  G.mult=0;
  if(d.t==='atk'&&P.pow.sombrafiel)shade(1);
  (d.t==='pow'||d.ex?P.agot:P.desc).push(c);
  chequearFases();
  tras();
 };
 if(d.ult&&!SIM()){const g0=G;G.ocupado=true;render();M.total.artes++;logro('arte');bark('arte');cutin(c.k,()=>{if(G!==g0)return;G.ocupado=false;efecto()})}
 else efecto();
 return true;
}
function tras(){
 if(G.stats.maxGolpe>=40)logro('golpe40');if(G.stats.maxSombra>=15)logro('sombra15');
 render();reproducir();
 if(G.pant!=='combate')return;
 if(P.hp<=0){P.hp=0;return derrota()}
 if(!alive().length&&!G.ganando){G.ganando=1;if(SIM())ganar();else setTimeout(ganar,750)}
}
async function finTurno(){
 if(G.ocupado||G.pant!=='combate')return;
 const g0=G,sigue=()=>G===g0&&G.pant==='combate';
 G.ocupado=true;G.sel=null;G.modoNombrar=false;
 P.desc.push(...P.mano);P.mano=[];render();
 await accionEco();if(!sigue())return;if(finCombate())return;
 await accionSombra();if(!sigue())return;if(finCombate())return;
 decae(P);
 for(const e of alive())e.block=0;
 for(const e of G.enemigos.slice()){
  if(e.hp<=0)continue;
  if(e.st.burn){directo(e,e.st.burn,'var(--ember)');FX.push({k:'fuego',id:idDe(e)});if(!P.pow.horno&&G.despertar!=='solnegro'){e.st.burn--;if(!e.st.burn)delete e.st.burn}chequearFases();render();reproducir();await sleep(360);if(!sigue())return;if(e.hp<=0)continue}
  if(e.st.aturdido){delete e.st.aturdido;FX.push({k:'texto',id:idDe(e),t:'Aturdido'});render();reproducir();await sleep(380);if(!sigue())return;decae(e);continue}
  const m=e.int||elegirMov(e);
  FX.push({k:'embiste',id:idDe(e)});
  ejecutar(e,m);
  if(e.def.crece)e.st.str=(e.st.str||0)+e.def.crece;
  render();reproducir();await sleep(520);if(!sigue())return;
  if(P.hp<=0){P.hp=0;render();await sleep(500);G.ocupado=false;return derrota()}
  decae(e);
 }
 G.ocupado=false;
 if(!alive().length){tras();return}
 for(const e of alive())e.int=elegirMov(e);
 inicioTurno();
}
function finCombate(){if(P.hp<=0){G.ocupado=false;derrota();return true}if(!alive().length){G.ocupado=false;tras();return true}return false}
function ejecutar(e,m){
 if(m.b)e.block+=m.b;
 if(m.drain&&P.shade>0){const u=Math.min(m.drain,P.shade);P.shade-=u;e.block+=u*2;FX.push({k:'drena',id:idDe(e)})}
 if(m.resaca&&(P.block||P.st.thorns)){P.block=0;if(P.st.thorns)P.st.thorns=Math.floor(P.st.thorns/2);FX.push({k:'texto',id:'pl',t:'La marea se lleva tu defensa'})}
 if(m.a)for(let x=0;x<(m.x||1);x++){if(P.hp<=0)break;hit(P,m.a,e)}
 if(m.str)e.st.str=(e.st.str||0)+m.str;
 if(m.weak)status(P,'weak',m.weak);
 if(m.vul)status(P,'vul',m.vul);
 if(m.buff)alive().forEach(o=>{if(m.buff.str)o.st.str=(o.st.str||0)+m.buff.str;if(m.buff.b)o.block+=m.buff.b});
 if(m.summon)for(let i=0;i<(m.sx||1);i++)convocar(m.summon);
 if(m.envolver)for(let i=0;i<m.envolver;i++)envolver();
 if(m.tejer){const n=alive().filter(x=>x.k==='capullo').length;if(n){const a=e.hp;e.hp=Math.min(e.max,e.hp+4*n);FX.push({k:'cura',id:idDe(e),n:e.hp-a})}}
}

/* ============ Ecos: equipo de dos, Relevo y habilidades ============ */
const vEco=e=>(e.v||0)+(G.despertar==='vinculo'?2:0);
const evoE=e=>vEco(e)>=3;
const masPV=()=>alive().sort((a,b)=>b.hp-a.hp)[0];
const menosPV=()=>alive().sort((a,b)=>a.hp-b.hp)[0];
function ecoGolpe(eco,t,n){if(!t||t.hp<=0)return 0;FX.push({k:'ecoAtk',id:idDe(t),de:eco===G.eco2?'eco2':'eco'});return hit(t,n+P.ecoBonus+(P.ecoNext||0),NEUTRO,ECOS[eco.k].af)}
const ECO_FX={
 lobo:{fin:(e,v,E)=>{const t=menosPV();ecoGolpe(e,t,5+v+(E?2:0));if(E&&t&&t.hp>0)status(t,'vul',1)}},
 monje:{cada:2,fin:(e,v,E)=>heal(4+v+(E?3:0))},
 farol:{fin:(e,v,E)=>{if(G.don==='penumbra'){block(2+v+(E?2:0));shade(1)}else block(4+v+(E?2:0))}},
 cuervo:{cada:3,cadaE:2,ini:(e,v)=>{draw(1+(v>=3?1:0));P.energy++}},
 sirena:{fin:(e,v,E)=>{for(const t of alive()){ecoGolpe(e,t,3+v);if(t.hp>0)status(t,'burn',E?2:1)}}},
 guardian:{fin:(e,v,E)=>block(4+v+(E?2:0))},
 rastrero:{fin:(e,v,E)=>block(3+v+(E?1:0))},
 larva:{fin:(e,v,E)=>{const t=masPV();ecoGolpe(e,t,2+v);if(t&&t.hp>0)status(t,'burn',E?2:1)}},
 polilla:{fin:(e,v,E)=>{for(const t of(E?alive():[pick(alive())])){ecoGolpe(e,t,2+Math.floor(v/2));if(t.hp>0)status(t,'weak',1)}}},
 ojo:{ini:(e,v,E)=>{const t=masPV();if(t)status(t,'vul',E?2:1)},fin:(e,v)=>ecoGolpe(e,masPV(),2+v)},
 perro:{fin:(e,v,E)=>{for(let i=0;i<(E?3:2);i++)ecoGolpe(e,menosPV(),2+Math.floor(v/2))}},
 devoto:{cada:2,fin:(e,v,E)=>{heal(3+v+(E?1:0));if(E){delete P.st.weak;delete P.st.vul}}},
 ahogado:{fin:(e,v,E)=>{ecoGolpe(e,masPV(),2+v+(e.crece||0));e.crece=(e.crece||0)+(E?2:1)}},
 cantor:{cada:3,cadaE:2,ini:(e,v)=>{P.st.str=(P.st.str||0)+1;block(2+v)}},
 hilandera:{fin:(e,v,E)=>{for(const t of alive())ecoGolpe(e,t,2+Math.floor(v/2)+(E?1:0));const t=masPV();if(t)status(t,'weak',1)}},
 centinela:{fin:(e,v,E)=>{block(2+v+(E?1:0));if(G.turno%(E?2:3)===0)ecoGolpe(e,masPV(),10+v)}},
 relojero:{cada:3,fin:(e,v,E)=>{ecoGolpe(e,masPV(),(E?16:12)+2*v);if(E)P.energiaExtra=(P.energiaExtra||0)+1}},
 naufrago:{fin:(e,v,E)=>{const t=masPV();ecoGolpe(e,t,5+v);if(E&&t&&t.hp>0)status(t,'weak',1)}},
 gaviota:{cada:2,ini:(e,v,E)=>{draw(1);block(1+v+(E?3:0))}},
 muneca:{fin:(e,v)=>block(2+Math.floor(v/2))}
};
function ecoTurnoOk(fx,eco,ini){const c=evoE(eco)&&fx.cadaE?fx.cadaE:fx.cada;if(!c)return true;return ini?G.turno%c===1:G.turno%c===0}
function ecoActua(eco,forzado){
 if(!eco||!alive().length)return false;const fx=ECO_FX[eco.k];if(!fx)return false;const v=vEco(eco),E=evoE(eco);let hizo=false;
 if(fx.fin&&(forzado||ecoTurnoOk(fx,eco,false))){fx.fin(eco,v,E);hizo=true}
 else if(forzado&&fx.ini){fx.ini(eco,v,E);hizo=true}
 if(hizo){P.ecoNext=0;FX.push({k:'eco',de:eco===G.eco2?'eco2':'eco'});encargo('ecoact')}
 return hizo;
}
function ecoInicio(eco){if(!eco||!alive().length)return;const fx=ECO_FX[eco.k];if(fx&&fx.ini&&ecoTurnoOk(fx,eco,true)){fx.ini(eco,vEco(eco),evoE(eco));FX.push({k:'eco',de:'eco'})}}
async function accionEco(){
 const eco=G.eco;if(!eco||!alive().length)return;
 const veces=G.despertar==='alma'?2:1;
 for(let i=0;i<veces;i++){if(!alive().length)break;if(ecoActua(eco,false)){chequearFases();render();reproducir();await sleep(420)}}
}
function relevo(gratis){
 if(G.pant!=='combate')return false;
 if(!G.eco2){if(!gratis)aviso('No llevas un segundo Eco');return false}
 if(G.ocupado&&!gratis)return false;
 if(P.relevoT&&!gratis&&G.despertar!=='manada'){aviso('Ya hiciste Relevo este turno');return false}
 const primera=!P.relevoT;
 [G.eco,G.eco2]=[G.eco2,G.eco];P.relevoT=(P.relevoT||0)+1;G.stats.relevos++;
 if(P.pow.instinto&&primera)P.energy++;
 if(G.despertar==='manada')block(4);
 if(tiene('collar'))block(3);
 FX.push({k:'relevo'});encargo('relevo');
 if(!gratis){render();reproducir()}
 return true;
}
const objetivoSombra=()=>{const al=alive();if(G.marca&&G.marca.hp>0)return G.marca;return al.sort((a,b)=>a.hp-b.hp)[0]};
async function accionSombra(){
 if(P.shade<=0||!alive().length)return;
 const veces=P.pow.desdoblar?2:1;
 for(let v=0;v<veces;v++){
  if(!alive().length)break;
  if(P.sMode==='cubrir'){block(P.shade*2);FX.push({k:'sombraCubre'})}
  else{const objs=P.sMode==='acecho'?alive():[objetivoSombra()];
   if(G.despertar==='legion'&&P.sMode!=='acecho'){const o2=alive().filter(x=>x!==objs[0]).sort((a,b)=>a.hp-b.hp)[0];if(o2)objs.push(o2)}
   for(const t of objs){if(!t||t.hp<=0)continue;FX.push({k:'tajoSombra',id:idDe(t)});hit(t,dmgSombra(),NEUTRO,'sombra');if(G.despertar==='corona'&&t.hp>0)status(t,'weak',1)}}
  chequearFases();render();reproducir();await sleep(460);
 }
 if(!P.pow.silueta&&G.despertar!=='corona')P.shade=Math.max(0,P.shade-1);
}
