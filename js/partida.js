"use strict";
/* ============ empezar una noche ============ */
function historiaPendiente(zi){
 if(SIM()||(G.modo&&G.modo!=='historia'))return null;
 if(zi===0&&flag('noche1')&&!flag('dorian1'))return 'dorian1';
 if(zi===1&&flag('reina1')&&flag('dorian1')&&!flag('dorian2'))return 'dorian2';
 if(zi===3&&!flag('nico'))return 'nico_fondo';
 return null;
}
const ecoDe=k=>k&&ECOS[k]?{k,v:SIM()?0:(M.ecos[k]||0),br:!SIM()&&!!M.brillo[k]}:null;
function iniciarNoche(k,opt={}){
 G.modo=opt.modo||'historia';G.semilla=opt.semilla||null;G.corrientes=(opt.corrientes||[]).slice();G.vu=[];G.vuelta=0;G.elegI=[];
 G.don=k;G.tara=opt.tara||conSemilla('tara',()=>pick(Object.keys(TARAS)));
 G.rangoDon=SIM()?(opt.rangoDon||0):rangoDon(k);
 P.deck=[...Array(4).fill('golpe'),...Array(4).fill('guardia'),...DONES[k].ini].map(c=>mk(c));
 if(G.tara==='fragil'){P.max-=12;P.hp=P.max}
 if(G.rangoDon>=1){P.max+=5;P.hp+=5}
 G.grieta=SIM()?(opt.grieta||0):opt.grieta!=null?opt.grieta:Math.min(M.opt.grieta||0,M.grieta);if(G.grieta>=5)P.deck.push(mk('lastre'));if(G.grieta>=8){P.max-=8;P.hp=Math.min(P.hp,P.max)}
 if(SIM()){G.eco=opt.eco?{k:opt.eco,v:opt.v||0,br:false}:null;G.eco2=opt.eco2?{k:opt.eco2,v:opt.v2||0,br:false}:null;P.rel=opt.rel?[opt.rel]:[];G.desbloq=opt.desbloq||{}}
 else{const eq=(M.eq.ecos||[]).filter(x=>M.ecos[x]!=null);G.eco=ecoDe(eq[0]);G.eco2=ecoDe(eq[1]);P.rel=M.eq.rel&&M.rel[M.eq.rel]?[M.eq.rel]:[];G.desbloq={...M.cartas};M.historia.ultDon=k;guardarMeta()}
 if(G.rangoDon>=5){const r=shuffle(Object.keys(REL).filter(x=>REL[x].cls===k&&!tiene(x)))[0];if(r)P.rel.push(r)}
 const{m,z,h,e}=conSemilla('mapa',()=>generarMapa(historiaPendiente,G.modo,G.modo==='historia'?3:4));G.mapa=m;G.zmap=z;G.hist=h;G.enl=e;G.vu=m.map(()=>0);G.paso=0;
 if(G.corrientes.includes('lastre'))P.deck.push(mk('lastre'));
 G.tuto=!SIM()&&!flag('noche1');
 if(SIM()){G.pant='mapa';return}
 if(!G.tuto&&!opt.sinVotos&&typeof ofrecerVotos==='function')return ofrecerVotos(()=>introNoche(k,eq0()));
 introNoche(k,eq0());
}
function eq0(){return[G.eco,G.eco2].filter(Boolean).map(e=>`<b>${nombreEco(e.k,e.v)}</b>`)}
function introNoche(k,eq){
 const modoTxt=typeof MODOS!=='undefined'&&G.modo!=='historia'?MODOS[G.modo].n:'';
 runas([`<b>[ ${G.tuto?'Primera noche':modoTxt?modoTxt:'Cierras los ojos'}. ]</b>`,...(G.corrientes.length?[`Corrientes: ${G.corrientes.map(c=>`<b>${CORRIENTES[c].n}</b>`).join(' · ')}.`]:[]),`Don: <b style="color:${DONES[k].c}">${DONES[k].n}</b> · rango ${RANGOS_DON[G.rangoDon].l}. ${DONES[k].q}`,`Tara de esta noche: <b>${TARAS[G.tara].n}</b>. ${TARAS[G.tara].d}`,eq.length?`Te acompaña${eq.length>1?'n':''}: ${eq.join(' y ')}.`:'Ningún Eco te acompaña todavía. Nombra a una criatura y se vendrá contigo.'],()=>{G.pant='mapa';guardarRun();transicion(render);setTimeout(()=>tuto('mapa'),600)});
}
/* ============ progreso dentro de la noche ============ */
function ganar(){
 if(G.pant!=='combate')return;
 G.ganando=0;
 const tipo=G.tipoCombate,z=zonaDe(G.paso),guard=esGuardian(tipo),g=G.guardianActual||GUARDIANES[Math.min(3,z)],hist=G.modo==='historia'||!G.modo;
 darFrag({combate:8,elite:20,rival:24,guardian:35,jefe:50,alba:80}[tipo]||8);
 if(tiene('cantimplora'))P.hp=Math.min(P.max,P.hp+5);
 if(tipo==='elite'||tipo==='rival')encargo('elite');
 let cura=0;
 if(guard){G.guardianes++;encargo('guardian');if(!SIM())M.total.guardianes++;const a=P.hp;P.hp=Math.min(P.max,P.hp+Math.ceil(P.max*.3));cura=P.hp-a;if(G.modo==='sinfin'&&typeof nuevaCorriente==='function')nuevaCorriente()}
 const escenas=[];
 if(hist){
 if(G.escenaFarero){G.escenaFarero=0;escenas.push('farero')}
 if(tipo==='rival')escenas.push('dorian2_post');
 if(tipo==='guardian'&&g==='reina'&&!flag('reina1'))escenas.push('reina1');
 if(tipo==='guardian'&&g==='tejedora'){if(G.liaLibre&&!flag('lia'))escenas.push('lia');else if(!flag('tejedora1'))escenas.push('tejedora1')}
 if(tipo==='jefe'&&!SIM()&&!flag('campana1'))return encadenar([...escenas,'campana1'],()=>finPartida(true,{motivo:'campana1'}));
 }
 if(tipo==='alba'&&hist){
  if(SIM())return finPartida(true,{final:'normal'});
  const fin=G.finalAlba?'final_alba':flag('final1')?'final_rep':'final_normal';
  return encadenar([...escenas,fin],()=>fin==='final_rep'?finPartida(true,{final:'rep'}):creditos(()=>finPartida(true,{final:G.finalAlba?'alba':'normal'}),!!G.finalAlba));
 }
 const es={combate:4,elite:10,rival:10,guardian:12,jefe:14}[tipo]||4;P.es+=es;
 const nOp=G.rangoDon>=2?4:3,opciones=[];conSemilla('r'+G.paso,()=>{for(const k of shuffle(poolCartas()))if(!opciones.includes(k)&&opciones.length<nOp)opciones.push(k)});
 const conRel=tipo==='elite'||tipo==='rival'||guard;
 const reliquias=conRel?conSemilla('rr'+G.paso,()=>shuffle(relDisponibles()).slice(0,3)):null;
 let cz=guard?40+rnd(11):conRel?30+rnd(11):13+rnd(8);if(G.corrientes&&G.corrientes.includes('botin'))cz=Math.round(cz*1.5);ganarCeniza(cz);
 G.recompensa={es,frag:Math.round(({combate:8,elite:20,rival:24,guardian:35,jefe:50}[tipo]||8)*(1+.2*G.grieta)),cz,opciones,reliquias,relTomada:null,cura,nuevos:G.nuevosRun.slice(G.nuevosVistos||0)};
 G.nuevosVistos=G.nuevosRun.length;
 const seguir=()=>{G.pant='recompensa';transicion(render)};
 if(SIM())return seguir();
 encadenar(escenas,()=>evolucionesPend(seguir));
}
function poolCartas(){const r=G.rangoDon||0;const base=Object.keys(C).filter(k=>C[k].cls===G.don&&!C[k].ult&&!C[k].story&&(!C[k].av||r>=3)&&!['pasoumbrio','filo'].includes(k));const neut=['tajo','respiro',...Object.keys(G.desbloq)];return[...base,...base,...neut]}
function relDisponibles(){return Object.keys(REL).filter(k=>!tiene(k)&&!REL[k].esp&&(REL[k].cls===G.don||!REL[k].cls))}
function recompensaReliquia(k){if(!G.recompensa||G.recompensa.relTomada||!REL[k])return;G.recompensa.relTomada=k;P.rel.push(k);render()}
function recompensaCarta(k){if(G.pant!=='recompensa')return;if(k)P.deck.push(mk(k));chequearRango(avanzar)}
function chequearRango(seguir){
 const sig=RANGOS[P.rango+1];
 if(sig&&P.es>=sig.es){
  P.rango++;
  if(P.rango===1){P.max+=6;P.hp+=6;SND.play('ascenso');return runas([`<b>[ Has ascendido. ]</b>`,`Rango: <b>${sig.n}</b>.`,'Tus PV máximos suben en 6.'],seguir)}
  P.maxE+=1;return ofrecerDespertar(seguir);
 }
 seguir();
}
function ofrecerDespertar(seguir){
 const L=DESPERTARES[G.don];const ops=G.rangoDon>=4?L.slice():shuffle(L.slice()).slice(0,2);
 if(SIM()){aplicarDespertar(G.despBot?L.find(d=>d.k===G.despBot)||ops[0]:ops[0]);return seguir()}
 G.despOps={ops,seguir};G.pant='despertar';SND.play('nivel');transicion(render);
}
function aplicarDespertar(d){G.despertar=d.k;P.deck.push(mk(d.arte));titulo('forjado')}
function elegirDespertar(k){
 const D=G.despOps;if(!D)return;const d=D.ops.find(x=>x.k===k);if(!d)return;
 aplicarDespertar(d);G.despOps=null;bark('despertar');
 runas([`<b>[ Despertar: ${d.n}. ]</b>`,d.d,`Tu energía máxima sube a <b>${P.maxE}</b>.`,`Nueva carta en tu mazo: <b style="color:var(--r4)">${C[d.arte].n}</b> (Arte final).`],D.seguir);
}
function avanzar(){
 G.paso++;G.dentro=null;G.dentroEv=null;
 if(G.paso>=G.mapa.length&&G.modo==='sinfin'&&!SIM()){nuevaVuelta();const zN=zonaDe(G.paso);G.pant='mapa';guardarRun();return transicion(()=>{render();banner(`${ZONAS[zN]} · Vuelta ${G.vuelta+1}`)})}
 if(G.paso>=G.mapa.length){
  if(!SIM()&&G.mapa[G.mapa.length-1][0]==='jefe'&&flag('campana1')&&!G.bajado){G.pant='bajar';guardarRun();return transicion(render)}
  return finPartida(true);
 }
 const zPrev=zonaDe(G.paso-1),zNow=zonaDe(G.paso);
 G.pant='mapa';guardarRun();
 transicion(()=>{render();if(zNow!==zPrev)banner(ZONAS[zNow])});
}
function bajarAlFondo(){
 G.bajado=1;const pend=historiaPendiente(3);
 const ini=G.mapa.length;conSemilla('fondo',()=>anexarZona(3,pend,G.modo||'historia'));for(let i=ini;i<G.mapa.length;i++)G.vu[i]=G.vuelta||0;
 G.pant='mapa';guardarRun();
 const ir=()=>{G.pant='mapa';transicion(()=>{render();banner(ZONAS[3])})};
 if(!M.historia.vistas.fondo1)return escena('fondo1',ir);
 ir();
}
function elegirNodo(x){
 if(G.pant!=='mapa'||!G.mapa[G.paso])return;
 if(!G.elegI)G.elegI=[];
 const al=alcanzables();
 const idx=typeof x==='number'?x:(G.dentro&&G.elegI[G.paso]!=null&&G.mapa[G.paso][G.elegI[G.paso]]===x?G.elegI[G.paso]:al.find(k=>G.mapa[G.paso][k]===x));
 if(idx==null||!al.includes(idx))return;
 const tipo=G.mapa[G.paso][idx];
 if(G.dentro&&(G.dentro!==tipo||(G.elegI[G.paso]!=null&&G.elegI[G.paso]!==idx)))return;
 G.elegidos[G.paso]=tipo;G.elegI[G.paso]=idx;G.dentro=tipo;guardarRun();
 if(tipo==='cofre')return abrirCofre();
 if(tipo==='ruina')return visitarRuina();
 if(tipo==='errante')return encuentroErrante();
 if(tipo==='combate'||tipo==='elite')return empezarCombate(tipo);
 if(esGuardian(tipo)){
  const g=GUARDIANES[Math.min(3,zonaDe(G.paso))],pre=g+'_pre';
  const ver=!M.historia.vistas[pre]||g==='alba'||(g==='tejedora'&&flag('dorian2')&&!flag('lia'));
  if(ver&&GUION[pre]&&!SIM())return escena(pre,()=>empezarCombate(tipo));
  return empezarCombate(tipo);
 }
 if(tipo==='historia'){const id=G.hist[G.paso];
  if(id==='dorian2')return escena('dorian2_pre',()=>empezarCombate('rival',['dorian','perroC']));
  return escena(id,avanzar)}
 if(tipo==='descanso'){G.pant='descanso';return transicion(render)}
 if(tipo==='tienda'){if(!G.tienda||G.tiendaPaso!==G.paso){G.tienda=crearTienda();G.tiendaPaso=G.paso;guardarRun()}G.pant='tienda';return transicion(render)}
 G.ev=crearEvento(G.dentroEv);G.dentroEv=G.ev.id;guardarRun();G.pant='evento';transicion(render);
}
const curaHoguera=()=>Math.ceil(P.max*(G.grieta>=3?.2:.3)*(G.corrientes&&G.corrientes.includes('escasez')?.5:1))+(tiene('farolillo')?8:0);
function descansar(){P.hp=Math.min(P.max,P.hp+curaHoguera());avanzar()}
function ganarCeniza(n){P.ceniza+=n;if(P.ceniza>=200)logro('bolsillo')}
function templar(i){const c=P.deck[i];if(!c||c.up)return;c.up=true;runas([`<b>[ Templado. ]</b>`,`${C[c.k].n} se vuelve <b>${C[c.k].n}+</b>.`],avanzar)}
function olvidar(i){if(!P.deck[i])return;P.deck.splice(i,1);if(G.elegidos[G.paso]==='tienda'&&G.tienda){P.ceniza-=G.tienda.quitar;G.tienda.quitado=true;G.pant='tienda';SND.play('moneda');return render()}avanzar()}
/* ============ misterios ============ */
const especieZona=()=>{const z=Math.min(3,zonaDe(G.paso));const L=[...new Set(POOL[z].flat(2))].filter(k=>ECOS[k]&&E[k]&&!E[k].mini);return pick(L.length?L:['rastrero'])};
const EVENTOS={
 altar:()=>({t:'Un altar sin dios. Tiene hambre, y no de comida.',op:[{t:'Ofrecer 8 PV (carta de tu Don al azar)',f:()=>{P.hp=Math.max(1,P.hp-8);const k=pick(poolCartas().filter(k=>C[k].cls));P.deck.push(mk(k));runas([`El altar acepta. Recibes <b>${C[k].n}</b>.`],avanzar)}},{t:'Seguir de largo',f:avanzar}]}),
 reflejo:()=>({t:'Un charco quieto te devuelve una cara que no es la tuya.',op:[{t:'Mirarla (olvidar una carta)',f:()=>{G.pant='olvidar';render()}},{t:'Romper el reflejo (+3 Esencia)',f:()=>{P.es+=3;chequearRango(avanzar)}}]}),
 pozo:()=>({t:'Un pozo seco. Desde el fondo sube un brillo azul y una voz que cuenta hacia atrás.',op:[{t:'Bajar la mano (+20 ◈, pierdes 5 PV)',f:()=>{P.hp=Math.max(1,P.hp-5);darFrag(20);runas(['Algo frío se te queda en la palma. <b>+20 ◈</b>.'],avanzar)}},{t:'Beber del borde (+10 PV)',f:()=>{heal(10);FX.length=0;avanzar()}}]}),
 estatua:()=>({t:'Una estatua con tu cara, pero más vieja. Le falta la mano izquierda.',op:[{t:'Darle tu mano (−6 PV máx.; templa 2 cartas al azar)',dis:P.max<=24,f:()=>{P.max-=6;P.hp=Math.min(P.hp,P.max);const cs=shuffle(P.deck.filter(c=>!c.up&&C[c.k].t!=='cur')).slice(0,2);cs.forEach(c=>c.up=true);runas([`La piedra se calienta. ${cs.length?cs.map(c=>`<b>${C[c.k].n}+</b>`).join(' y '):'Nada cambia.'}`],avanzar)}},{t:'Dejarla en paz',f:avanzar}]}),
 mesa:()=>({t:'Una mesa puesta para alguien que nunca llegó. La sopa todavía humea.',op:[{t:'Sentarte a comer (+5 PV máx. y +5 PV)',f:()=>{P.max+=5;heal(5);FX.length=0;runas(['Sabe a la cocina de tu casa. <b>+5 PV máx.</b>'],avanzar)}},{t:'Llevarte los cubiertos de plata (+45 Ceniza)',f:()=>{ganarCeniza(45);runas(['Nadie te detiene. Eso es lo peor. <b>+45 ✦</b>'],avanzar)}}]}),
 sombra:()=>({t:'Una sombra sin dueño se te pega a los talones. Pesa como un abrigo mojado.',op:[{t:'Dejar que se quede (reliquia al azar y la carta Lastre)',dis:!relDisponibles().length,f:()=>{const k=pick(relDisponibles());P.rel.push(k);P.deck.push(mk('lastre'));runas([`Recibes <b>${REL[k].n}</b>.`,REL[k].d,'Y algo que no se suelta: <b>Lastre</b>.'],avanzar)}},{t:'Sacudírtela (−7 PV)',f:()=>{P.hp=Math.max(1,P.hp-7);avanzar()}}]}),
 vasos:()=>({t:'Tres vasos boca abajo y unas manos que los mueven demasiado rápido. «¿Dónde está la luz?»',op:[{t:'Apostar 25 Ceniza (1 de 3: ganas 85)',dis:P.ceniza<25,f:()=>{P.ceniza-=25;if(Math.random()<1/3){ganarCeniza(85);SND.play('moneda');runas(['Levantas el vaso del medio. Brilla. <b>+85 ✦</b>'],avanzar)}else runas(['Vacío. Cuando levantas la vista, las manos ya no están.'],avanzar)}},{t:'No jugar',f:avanzar}]}),
 campanita:()=>({t:'Un niño toca una campanita y te mira. «¿Me cambias algo?»',op:[{t:'Darle un Golpe o una Guardia (recibes una carta de tu Don)',dis:!P.deck.some(c=>c.k==='golpe'||c.k==='guardia'),f:()=>{const i=P.deck.findIndex(c=>c.k==='golpe');const j=i>=0?i:P.deck.findIndex(c=>c.k==='guardia');const dada=C[P.deck[j].k].n;P.deck.splice(j,1);const k=pick(poolCartas().filter(k=>C[k].cls));P.deck.push(mk(k));runas([`Le das <b>${dada}</b>. Te devuelve <b>${C[k].n}</b> y se va sonando.`],avanzar)}},{t:'Negarte',f:avanzar}]}),
 portal:()=>{const k=especieZona();return{t:`En un portal, una criatura herida te mira sin atacar: ${E[k].n}. Está tan débil que casi recuerda algo.`,op:[{t:'Decirle su nombre (se une a ti como Eco)',f:()=>{const n=nombreDe(k);registrarNombre(k,false,n);runas([`Le dices su nombre: <b>«${esc(n)}»</b>.`,`<b>${ECOS[k].n}</b> deja de temblar y se pone a tu lado.`],avanzar)}},{t:'Dejarla descansar (+8 PV)',f:()=>{heal(8);FX.length=0;avanzar()}}]}},
 botella:()=>({t:'Una botella flota en un charco. Dentro hay un papel mojado: «Alba: guárdame la cena. Vuelvo pronto. Papá».',op:[{t:'Guardarte el papel (+12 PV)',f:()=>{heal(12);FX.length=0;runas(['Lo doblas con cuidado. Alguien, en alguna parte, sigue esperando esa cena.'],avanzar)}},{t:'Devolver la botella al agua (+30 Ceniza)',f:()=>{ganarCeniza(30);runas(['La botella se aleja girando. En el fondo brilla algo de ceniza. <b>+30 ✦</b>'],avanzar)}}]})
};
function crearEvento(id){return conSemilla('ev'+G.paso,()=>{if(!EVENTOS[id])id=pick(Object.keys(EVENTOS).filter(k=>!EVENTOS_SOLO_HIST.includes(k)||G.modo==='historia'));return{id,...EVENTOS[id]()}})}
const EVENTOS_SOLO_HIST=[];
/* ---- Mercader ---- */
function crearTienda(){return conSemilla('t'+G.paso,crearTienda0)}
function crearTienda0(){
 const r=G.rangoDon||0;
 const cl=shuffle(Object.keys(C).filter(k=>C[k].cls===G.don&&!C[k].ult&&!C[k].story&&(!C[k].av||r>=3)&&!['pasoumbrio','filo'].includes(k)));
 const neu=shuffle(['tajo','respiro',...Object.keys(G.desbloq)]);
 const precio=k=>{const d=C[k];return(d.t==='pow'||d.c>=2||d.rar===2||d.av?72:48)+rnd(9)};
 const inf=G.corrientes&&G.corrientes.includes('avaricia')?1.25:1,pr=v=>Math.round(v*inf*(G.grieta>=7?1.12:1));
 return{cartas:[...cl.slice(0,3),neu[0]].filter(Boolean).map(k=>({k,p:pr(precio(k))})),rels:shuffle(relDisponibles()).slice(0,2).map(k=>({k,p:pr((REL[k].cls?135:115)+rnd(16))})),quitar:pr(55+rnd(11)),quitado:false,vial:pr(30),vialUsado:false};
}
function comprarCarta(i){const o=G.tienda.cartas[i];if(!o||o.v||P.ceniza<o.p)return;P.ceniza-=o.p;o.v=1;P.deck.push(mk(o.k));SND.play('moneda');render()}
function comprarRel(i){const o=G.tienda.rels[i];if(!o||o.v||P.ceniza<o.p)return;P.ceniza-=o.p;o.v=1;P.rel.push(o.k);SND.play('moneda');render()}
function comprarVial(){const T=G.tienda;if(T.vialUsado||P.ceniza<T.vial)return;P.ceniza-=T.vial;T.vialUsado=true;P.hp=Math.min(P.max,P.hp+15);SND.play('cura');render()}
/* ============ final de la noche ============ */
function derrota(){if(G.pant==='derrota')return;finPartida(false)}
function finPartida(v,info={}){
 G.ocupado=false;
 if(G.pant==='derrota'||G.pant==='victoria')return;
 const z=Math.min(3,zonaDe(G.paso));
 if(!SIM()){
  M.partidas++;M.total.noches++;encargo('noche');setFlag('noche1');
  if(v){M.victorias++;G.nuevaGrieta=G.grieta===M.grieta&&M.grieta<GRIETAS.length-1&&(!G.modo||G.modo==='historia'||G.modo==='travesia');if(G.nuevaGrieta)M.grieta++;
   logro('primera');logro('m_'+G.don);if(!G.elegidos.includes('descanso')){logro('insomne');titulo('insomne')}if(!G.eco&&!G.eco2)logro('soledad');if(G.grieta>=3)logro('grieta3')}
  const xp=G.paso*4+G.guardianes*20+(v?40:0),antes=rangoDon(G.don);
  M.dones[G.don]=xpDon(G.don)+xp;const despues=rangoDon(G.don);
  G.xpRun={xp,antes,despues};if(despues>antes)setTimeout(()=>SND.play('nivel'),900);
  if(despues>=5){logro('rangoS');titulo('leyenda')}
  darFrag(v?0:G.paso*2);
  ULTIMA={v,z,jefe:!v&&G.pant==='combate'?(esGuardian(G.tipoCombate)?GUARDIANES[z]:G.tipoCombate==='rival'?'dorian':null):null};
  if(typeof registrarRecord==='function')registrarRecord(v);
  guardarMeta();borrarRun();SND.play(v?'victoria':'derrota');
 }
 G.finInfo=info;G.pant=v?'victoria':'derrota';transicion(render);
}
/* ============ partida guardada ============ */
const RUN_KEY='umbral.run.v2';
try{localStorage.removeItem('umbral.run.v1')}catch(e){}
function guardarRun(){if(SIM()||window.DEMO)return;try{const g={...G,enemigos:[],ev:null,runas:null,recompensa:null,marca:null,sel:null,ocupado:false,despOps:null,credFin:null,atrSub:null};localStorage.setItem(RUN_KEY,JSON.stringify({v:6,P,G:g,uid}))}catch(e){}}
function borrarRun(){if(SIM()||window.DEMO)return;try{localStorage.removeItem(RUN_KEY)}catch(e){}}
function leerRun(){try{const s=localStorage.getItem(RUN_KEY);const r=s?JSON.parse(s):null;return r&&r.v===6&&r.G&&r.G.mapa&&r.G.mapa.length?r:null}catch(e){return null}}
function cargarRun(){const s=leerRun();if(!s){borrarRun();return aviso('No se pudo recuperar la noche')}
 estadoNuevo('mapa');P=s.P;G=Object.assign(G,s.G);uid=Math.max(uid,s.uid||0);G.pant='mapa';G.ocupado=false;G.sel=null;G.enemigos=[];G.ganando=0;G.modoNombrar=false;
 for(const k of['eco','eco2'])if(G[k]&&!ECOS[G[k].k])G[k]=null;P.rel=P.rel.filter(k=>REL[k]);P.deck=P.deck.filter(c=>C[c.k]);
 if(G.paso>=G.mapa.length)G.paso=G.mapa.length-1;
 if(!G.enl)G.enl=G.mapa.map((p,i)=>G.mapa[i+1]?p.map(()=>G.mapa[i+1].map((_,k)=>k)):[]);
 if(!G.elegI)G.elegI=(G.elegidos||[]).map((t,i)=>G.mapa[i]?Math.max(0,G.mapa[i].indexOf(t)):0);
 if(!G.modo)G.modo='historia';if(!G.vu)G.vu=G.mapa.map(()=>0);if(!G.corrientes)G.corrientes=[];
 transicion(render)}
/* ============ logros ============ */
const LOGROS={
 primera:{n:'Primera luz',d:'Termina una noche con victoria.',r:40},
 m_penumbra:{n:'Dueño de la sombra',d:'Gana con Penumbra.',r:30},
 m_brasa:{n:'Corazón de brasa',d:'Gana con Brasa.',r:30},
 m_bastion:{n:'Muralla viva',d:'Gana con Bastión.',r:30},
 m_lazo:{n:'Nudo firme',d:'Gana con Lazo.',r:30},
 sombra15:{n:'Noche sin luna',d:'Acumula 15 de Sombra a la vez.',r:20},
 golpe40:{n:'Un solo golpe',d:'Inflige 40 o más de daño de un golpe.',r:20},
 insomne:{n:'Insomne',d:'Gana sin descansar en ninguna hoguera.',r:40},
 soledad:{n:'Sin compañía',d:'Gana sin llevar ningún Eco.',r:40},
 grieta3:{n:'Al borde',d:'Gana en Grieta 3 o superior.',r:60},
 bolsillo:{n:'Bolsillo lleno',d:'Junta 200 de Ceniza a la vez.',r:20},
 cazador:{n:'Cazador del Umbral',d:'Derrota a 100 criaturas en total.',r:40},
 coro:{n:'Coro completo',d:'Consigue los seis Ecos del Santuario.',r:80},
 nombre1:{n:'Te recuerdo',d:'Devuelve su nombre a una criatura.',r:20},
 especies:{n:'Memoria del Umbral',d:'Nombra a todas las especies que pueden ser Eco.',r:120},
 brillo:{n:'Algo brilla',d:'Nombra a una criatura brillante.',r:60},
 evo:{n:'Ha evolucionado',d:'Haz que un Eco evolucione.',r:40},
 eficaz:{n:'Justo ahí',d:'Asesta un golpe eficaz de 30 o más.',r:20},
 arte:{n:'Arte final',d:'Usa un Arte final.',r:30},
 lia:{n:'Hilo rojo',d:'Libera a Lía.',r:60},
 campana:{n:'Silencio',d:'Haz callar a la Campana.',r:60},
 despertar:{n:'Despertar',d:'Llega a uno de los finales.',r:80},
 alba:{n:'Buenos días',d:'Devuélvele su nombre a Alba.',r:150},
 rangoS:{n:'Leyenda',d:'Lleva un Don al rango S.',r:100}
};
function logro(id){if(SIM()||window.DEMO||!LOGROS[id]||M.logros[id])return;M.logros[id]=1;M.frag+=LOGROS[id].r;guardarMeta();SND.play('logro');
 const el=document.createElement('div');el.className='logro';el.innerHTML=`<small>Logro desbloqueado</small><b>${LOGROS[id].n}</b><span>${LOGROS[id].d} <span class="frag">+${LOGROS[id].r} ◈</span></span>`;$('#logros').appendChild(el);setTimeout(()=>el.remove(),4600)}
const GRIETAS=['Sin grieta: la noche tal cual.','Las criaturas tienen un 8 % más de PV.','Élites y Guardianes empiezan con 1 de Fuerza.','Las hogueras curan un 20 % en vez de un 30 %.','Los Guardianes tienen 30 PV más.','Empiezas con un Lastre en el mazo.','Las élites tienen un 15 % más de PV.','El Mercader cobra un 12 % más.','Empiezas con 8 PV máximos menos.','Los Guardianes empiezan con 2 de Fuerza más.','Todas las criaturas empiezan con 1 de Fuerza más.'];
/* ============ visor de cartas ============ */
function verCartas(q){if(!P||!G.don)return;const L={deck:['Tu mazo',P.deck],pila:['Mazo de robo (orden oculto)',P.pila],desc:['Descarte',P.desc],agot:['Agotadas',P.agot]}[q];if(!L)return;
 const prev=$('#ver');if(prev)prev.remove();
 const cs=L[1].slice().sort((a,b)=>(C[a.k].cls?0:1)-(C[b.k].cls?0:1)||C[a.k].n.localeCompare(C[b.k].n));
 const ov=document.createElement('div');ov.id='ver';
 ov.innerHTML=`<div class="vbox"><div class="vhead"><span class="rank">${L[0]} · ${cs.length}</span><span class="grow"></span>${G.pant==='combate'?['pila','desc','agot'].filter(x=>x!==q).map(x=>`<button class="chip" data-ver="${x}">${{pila:'Robo',desc:'Descarte',agot:'Agotadas'}[x]}</button>`).join(''):''}<button class="btn ghost" id="vcerrar">Cerrar</button></div><div class="deckgrid">${cs.map(c=>cartaHTML(c.k,{up:c.up,tag:'div'})).join('')||'<p class="hint">No hay nada aquí.</p>'}</div></div>`;
 document.body.appendChild(ov);ov.querySelector('#vcerrar').onclick=()=>ov.remove();ov.onclick=e=>{if(e.target===ov)ov.remove()}}
