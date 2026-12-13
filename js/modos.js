"use strict";
/* ============ v6: modes, Vows, Currents, new nodes, Archive and Wanderers ============ */
M.rec=Object.assign({sinfin:{},diaria:{},travesia:{}},M.rec||{});
M.archivo=M.archivo||{};M.errantes=M.errantes||{};M.opt.modo=M.opt.modo||'historia';

/* ---- v6 data: Sir Aurelio's Eco, the Number 47 relic, icons and titles ---- */
ECO_FX.aurelio={fin:(e,v,E)=>{block(3+v);if(G.turno%(E?2:3)===0){const t=masPV();ecoGolpe(e,t,8+v);if(t&&t.hp>0)status(t,'weak',1)}}};
REL.numero47={n:'Número 47',esp:1,d:'El papelito de Tito. Cada vez que nombras a una criatura, te curas 5 PV.'};
Object.assign(ICONOS,{
 cofre:g=>{g.r(2,6,12,8,'ochre');g.r(2,4,12,3,'bronze');g.l(2,7,13,7,'bronze',1);g.r(7,7,2,3,'gold');g.p(8,8,'void',0);g.p(4,5,'bronze',3);g.l(3,13,12,13,'ochre',1)},
 ruina:g=>{g.r(2,5,3,9,'ash');g.r(11,8,3,6,'ash');g.r(1,13,14,2,'ash');g.l(3,4,7,2,'ash',2);g.l(4,6,4,12,'ash',1);g.p(8,9,'glowV',3);g.p(8,10,'glowV',2);g.p(12,9,'ash',3)},
 errante:g=>{g.poly([[6,3],[10,3],[12,14],[4,14]],'cloak');g.e(8,4,2.5,2.5,'cloak');g.p(8,5,'skin',2);g.l(13,2,13,14,'ochre',1);g.r(12,6,3,3,'lantern');g.p(13,7,'lantern',3)},
 numero47:g=>{g.r(2,4,12,8,'salt');g.p(2,4,'salt',3);g.p(13,11,'salt',1);g.l(4,5,4,8,'iron',0);g.l(4,8,7,8,'iron',0);g.l(6,6,6,10,'iron',0);g.l(9,5,11,5,'iron',0);g.l(11,5,9,10,'iron',0)}
});
for(const k of['cofre','ruina','errante'])IMGCSS.push(`.ic-${k}{background-image:url(${hornear(16,16,1,ICONOS[k]).toDataURL()})}`);
IMGCSS.push(`.ic-r-numero47{background-image:url(${hornear(16,16,1,ICONOS.numero47).toDataURL()})}`);
Object.assign(TITULOS,{
 recuerdo:{n:'Quien recuerda',d:'Reúne todos los dibujos de alguien pequeño.'},
 bitacora:{n:'Lector de bitácoras',d:'Reúne la Bitácora del Farero.'},
 visperas:{n:'Cronista de Vísperas',d:'Reúne todos los Vitrales de Vísperas.'},
 hermanos:{n:'Cartero',d:'Reúne todas las Cartas de Dorian a Lía.'},
 mar:{n:'Quien escucha al mar',d:'Reúne todas las Cartas en botellas.'},
 caballero:{n:'Escudero del Farol',d:'Completa la historia de Sir Aurelio.'},
 cartografa:{n:'Cartógrafo',d:'Completa la historia de Remedios.'},
 tito:{n:'Número 47',d:'Ayuda a Tito a encontrar a su madre.'},
 hondo:{n:'Sin fondo',d:'Llega a la segunda vuelta de la Noche sin fin.'},
 pesadilla:{n:'Soñador diario',d:'Termina una Pesadilla del día.'}
});
(()=>{const base=registrarNombre;registrarNombre=function(k,br,nombre){base(k,br,nombre);if(G&&G.pant==='combate'&&P&&P.rel&&P.rel.includes('numero47'))heal(5)}})();

/* ---- v6 enemies: they only join the pools once their art has loaded ---- */
Object.assign(E,{
 penitente:{n:'Penitente de sal',af:'sal',hp:[34,38],moves:[{n:'Flagelo',a:4,x:2,str:1},{n:'Cruz de sal',a:12},{n:'Arrepentirse',b:10,weak:1}]},
 monaguillo:{n:'Monaguillo',af:'sombra',hp:[15,18],mini:1,moves:[{n:'Incensario',a:3,weak:1},{n:'Cera caliente',a:6},{n:'Amén',buff:{b:5}}]},
 caballero:{n:'Caballero caído',af:'hierro',hp:[44,48],moves:[{n:'Farol roto',a:9,vul:1},{n:'Guardia',b:12,a:5},{n:'Embestida',a:16}]},
 gargola:{n:'Gárgola',af:'marea',hp:[30,34],espinas:2,moves:[{n:'Zarpazo',a:6,x:2},{n:'Petrificarse',b:14},{n:'Caída',a:14}]},
 abadesa:{n:'La Abadesa de Sal',af:'sal',hp:[132,132],boss:1,guard:1,ia:'abadesa',titulo:'Guardiana de la Capilla sumergida'}
});
IA.abadesa=e=>{const L=e.fase===1?[{n:'Rezo sin fin',b:14,str:1},{n:'Sal en la herida',a:9,weak:1},{n:'Llamar al coro',summon:'monaguillo',b:8},{n:'Penitencia',a:5,x:3}]:[{n:'Grito de sal',a:15,vul:1},{n:'Lluvia de sal',a:4,x:4},{n:'Absolución',drain:4,b:10},{n:'Llamar al coro',summon:'monaguillo',a:6}];
 let m=L[e.mi++%L.length];if(m.summon&&(!tieneArte('monaguillo')||alive().filter(x=>x.k==='monaguillo').length>=2))m=e.fase===1?{n:'Sal en la herida',a:9,weak:1}:{n:'Grito de sal',a:15,vul:1};return m};
FASES.abadesa=e=>{if(e.fase===1&&e.hp<=e.max*.5){e.fase=2;e.st.str=(e.st.str||0)+2;delete e.st.weak;e.block+=12;e.mi=0;e.int=elegirMov(e);FX.push({k:'fase',t:'[ La Abadesa rompe su voto de silencio. ]'})}};
const GRUPOS6=[[1,0,['gargola']],[1,0,['monaguillo','ahogado']],[1,1,['gargola','monaguillo','monaguillo']],[1,1,['gargola','cantor']],
 [2,0,['penitente','monaguillo']],[2,0,['caballero']],[2,1,['caballero','penitente']],[2,1,['penitente','penitente','monaguillo']],
 [3,0,['caballero','gaviota']],[3,1,['caballero','naufrago']]];
function enemigosV6(){for(const[z,d,g]of GRUPOS6)if(g.every(tieneArte)&&!POOL[z][d].some(x=>x.join()===g.join()))POOL[z][d].push(g)}
(()=>{const base=cargarArte6;cargarArte6=async function(){const r=await base();try{enemigosV6()}catch(e){console.warn('v6 enemigos',e)}return r}})();

const MODOS={
 historia:{n:'Historia',d:'Capítulo I · La Campana Ahogada. Cada noche avanza la historia de Nico, Alba y el Faro.'},
 travesia:{n:'Travesía',d:'Roguelike puro: cuatro zonas sin escenas, Guardianes que cambian, Grietas y semilla para repetir o compartir la noche.'},
 sinfin:{n:'Noche sin fin',d:'Las zonas vuelven una y otra vez, cada vuelta más duras, y cada Guardián trae una Corriente nueva. Gana quien llega más hondo.'},
 diaria:{n:'Pesadilla del día',d:'La misma noche para todo el mundo: mismo Don, mismo mapa y mismas Corrientes. Cambia a medianoche.'}
};
const modoLibre=k=>k==='historia'||flag('noche1');

/* ---- Currents: mutators of the endless night and the daily nightmare ---- */
const CORRIENTES={
 marea_alta:{n:'Marea alta',d:'Las criaturas tienen un 15 % más de PV.'},
 furia:{n:'Furia',d:'Las criaturas empiezan cada combate con 1 de Fuerza.'},
 escasez:{n:'Escasez',d:'Las hogueras curan la mitad.'},
 avaricia:{n:'Avaricia',d:'El Mercader cobra un 25 % más.'},
 espinas:{n:'Zarzas',d:'Élites y Guardianes tienen 3 de Espinas.'},
 lastre:{n:'Lastre',d:'Empiezas con un Lastre en el mazo.'},
 sangre:{n:'Sangría',d:'Pierdes 3 PV al empezar cada combate.'},
 bruma:{n:'Bruma',d:'El primer turno de cada combate robas 1 carta menos.'},
 brillo:{n:'Noche de nácar',d:'Las criaturas brillantes salen 5 veces más.',buena:1},
 botin:{n:'Botín',d:'Ganas un 50 % más de Ceniza.',buena:1}
};
function nuevaCorriente(){
 const malas=Object.keys(CORRIENTES).filter(k=>!CORRIENTES[k].buena&&!G.corrientes.includes(k));
 const buenas=Object.keys(CORRIENTES).filter(k=>CORRIENTES[k].buena&&!G.corrientes.includes(k));
 const L=G.guardianes%3===0&&buenas.length?buenas:malas;if(!L.length)return;
 const k=conSemilla('cor'+G.paso,()=>pick(L));G.corrientes.push(k);if(k==='lastre')P.deck.push(mk('lastre'));
 if(!SIM())setTimeout(()=>aviso(`Corriente nueva: ${CORRIENTES[k].n}. ${CORRIENTES[k].d}`),900);
}
function nuevaVuelta(){
 G.vuelta=(G.vuelta||0)+1;const ini=G.mapa.length;
 conSemilla('vuelta'+G.vuelta,()=>{for(let zi=0;zi<4;zi++)anexarZona(zi,null,'sinfin')});
 for(let i=ini;i<G.mapa.length;i++)G.vu[i]=G.vuelta;
 // the last guardian links to the new first column
 G.enl[ini-1]=enlazar(G.mapa[ini-1].length,G.mapa[ini].length);
}
/* the guardians change outside Historia: the Abbess of Salt competes for zone II if Remedios found her */
const GUARD_ALT={0:['reina'],1:['tejedora'],2:['campana'],3:['alba']};
function elegirGuardian0(zz){
 if(!G.modo||G.modo==='historia')return GUARDIANES[zz];
 const L=GUARD_ALT[zz].slice();if(zz===1&&(M.errantes.remedios||0)>=3&&tieneArte('abadesa'))L.push('abadesa');
 return pick(L);
}
function guardianDe(zi,vu){const zz=Math.min(3,zi),key=(vu||0)+'-'+zz;G.guardZ=G.guardZ||{};if(!G.guardZ[key])G.guardZ[key]=conSemilla('g'+key,()=>elegirGuardian0(zz));return G.guardZ[key]}
function elegirGuardian(z){return guardianDe(z,G.vu&&G.vu[G.paso]||0)}

/* ---- Vows: a boon to start the night ---- */
const VOTOS={
 vela:{n:'Voto de la vela',d:'+10 PV máximos.',f:()=>{P.max+=10;P.hp+=10}},
 bolsillo:{n:'Voto del bolsillo',d:'Empiezas con 90 de Ceniza.',f:()=>ganarCeniza(90)},
 filo:{n:'Voto del filo',d:'Una carta poco común de tu Don.',f:()=>{const L=poolCartas().filter(k=>C[k].cls&&(C[k].rar>=2||C[k].c>=2));const k=pick(L.length?L:poolCartas());P.deck.push(mk(k));return `Recibes <b>${C[k].n}</b>.`}},
 reliquia:{n:'Voto de la reliquia',d:'Una reliquia al azar.',dis:()=>!relDisponibles().length,f:()=>{const k=pick(relDisponibles());P.rel.push(k);return `Recibes <b>${REL[k].n}</b>: ${REL[k].d}`}},
 olvido:{n:'Voto del olvido',d:'Olvidas dos Golpes de tu mazo.',f:()=>{for(let i=0;i<2;i++){const j=P.deck.findIndex(c=>c.k==='golpe');if(j>=0)P.deck.splice(j,1)}}},
 temple:{n:'Voto del temple',d:'Templas dos cartas de tu Don al azar.',f:()=>{const cs=shuffle(P.deck.filter(c=>!c.up&&C[c.k].cls)).slice(0,2);cs.forEach(c=>c.up=true);return cs.length?`Se templan ${cs.map(c=>`<b>${C[c.k].n}+</b>`).join(' y ')}.`:''}},
 sangre:{n:'Voto de sangre',d:'+1 de energía máxima, pero −15 PV máximos.',riesgo:1,f:()=>{P.maxE+=1;P.max-=15;P.hp=Math.min(P.hp,P.max)}},
 maldito:{n:'Voto maldito',d:'Una reliquia y una carta de tu Don… y un Lastre.',riesgo:1,dis:()=>!relDisponibles().length,f:()=>{const r=pick(relDisponibles()),k=pick(poolCartas().filter(x=>C[x].cls));P.rel.push(r);P.deck.push(mk(k),mk('lastre'));return `Recibes <b>${REL[r].n}</b> y <b>${C[k].n}</b>. Y algo que pesa: <b>Lastre</b>.`}},
 vinculo:{n:'Voto del vínculo',d:'Tu Eco activo gana +1 de vínculo esta noche.',dis:()=>!G.eco||G.eco.v>=5,f:()=>{G.eco.v=Math.min(5,(G.eco.v||0)+1);return `<b>${nombreEco(G.eco.k,G.eco.v)}</b> se acerca un poco más.`}}
};
function ofrecerVotos(seguir){
 const L=Object.keys(VOTOS).filter(k=>!VOTOS[k].dis||!VOTOS[k].dis());
 const ops=conSemilla('votos',()=>{const s=shuffle(L.slice());const r=s.filter(k=>VOTOS[k].riesgo).slice(0,1),b=s.filter(k=>!VOTOS[k].riesgo);return shuffle([...b.slice(0,2),...(r.length?r:b.slice(2,3))])});
 G.votosOps={ops,seguir};G.pant='votos';SND.play('nivel');transicion(render);
}
function elegirVoto(k){
 const V=G.votosOps;if(!V||!V.ops.includes(k))return;G.votosOps=null;G.voto=k;
 const extra=VOTOS[k].f()||'';SND.play('ascenso');
 runas([`<b>[ ${VOTOS[k].n}. ]</b>`,VOTOS[k].d,extra].filter(Boolean),V.seguir);
}
PANT.votos=a=>{
 const V=G.votosOps;fondoZona(0);
 a.innerHTML=`<div class="scr center votos"><p class="sub px" style="color:var(--gold)">Antes de cruzar, enciende una vela</p><h2 class="voto-tit">Haz un voto</h2>
  <div class="v-velas">${V.ops.map(k=>{const v=VOTOS[k];return `<button class="voto ${v.riesgo?'riesgo':''}" data-v="${k}"><span class="v-llama"><i></i></span><b>${v.n}</b><span>${v.d}</span>${v.riesgo?'<em>Arriesgado</em>':''}</button>`}).join('')}</div>
  <p class="hint">Solo uno. La vela arde toda la noche.</p></div>`;
 a.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>elegirVoto(b.dataset.v));
};

/* ---- records ---- */
const puntuacion=v=>G.guardianes*100+G.paso*10+(v?1000:0)+Math.max(0,P.hp)+(G.vuelta||0)*500;
function registrarRecord(v){
 const R=M.rec,don=G.don;
 if(G.modo==='sinfin'){const prev=R.sinfin[don]||{g:0};G.recordNuevo=G.guardianes>prev.g;if(G.recordNuevo)R.sinfin[don]={g:G.guardianes,vuelta:G.vuelta||0,paso:G.paso}}
 if(G.modo==='diaria'){const hoy=hoyStr(),pts=puntuacion(v);if(R.diaria.fecha!==hoy)R.diaria={fecha:hoy,mejor:0,intentos:0};R.diaria.intentos++;G.recordNuevo=pts>R.diaria.mejor;if(G.recordNuevo)R.diaria.mejor=pts;G.puntos=pts}
 if(G.modo==='travesia'&&v){R.travesia[don]=Math.max(R.travesia[don]||0,G.grieta+1)}
 if(G.modo==='sinfin'&&(G.vuelta||0)>=1)titulo('hondo');if(G.modo==='diaria')titulo('pesadilla');
}
const diariaHoy=()=>{const s='D'+hoyStr(),h=hashStr(s),dones=Object.keys(DONES);const c=Object.keys(CORRIENTES).filter(k=>!CORRIENTES[k].buena);
 const a=c[h%c.length],b=c[(h>>>5)%c.length]===a?c[(h>>>9)%c.length]:c[(h>>>5)%c.length];const bu=Object.keys(CORRIENTES).filter(k=>CORRIENTES[k].buena)[(h>>>3)%2];
 return{semilla:s,don:dones[(h>>>11)%dones.length],corrientes:[...new Set([a,b])].concat(bu)}};

/* ============ new nodes ============ */
function abrirCofre(){
 const z=Math.min(3,zonaDe(G.paso));
 const{rel,cz,dientes}=conSemilla('cofre'+G.paso,()=>({rel:pick(relDisponibles()),cz:18+rnd(15)+z*6,dientes:z>=1&&azar()<.18}));
 if(SIM()){if(rel)P.rel.push(rel);ganarCeniza(cz);return avanzar()}
 SND.play('moneda');
 if(dientes){P.hp=Math.max(1,P.hp-6);ganarCeniza(cz*2);return runas(['<b>[ Un cofre… con dientes. ]</b>','La tapa se cierra sobre tus dedos y suelta un eructo de óxido. <b>−6 PV</b>.',`Escupe lo que tenía dentro: <b>+${cz*2} ✦</b>.`],avanzar)}
 if(rel){P.rel.push(rel);ganarCeniza(cz);return runas(['<b>[ Un cofre olvidado. ]</b>','Dentro, envuelto en un trapo húmedo:',`<b>${REL[rel].n}</b>. ${REL[rel].d}`,`Y un puñado de Ceniza: <b>+${cz} ✦</b>.`],avanzar)}
 ganarCeniza(cz+60);runas(['<b>[ Un cofre olvidado. ]</b>',`Solo hay Ceniza, pero mucha: <b>+${cz+60} ✦</b>.`],avanzar);
}

/* ---- The Archive: lore scattered over the map (Ruins), in any order and across nights ---- */
const ARCHIVO_SETS={
 dibujos:{n:'Dibujos de alguien pequeño',d:'Creyones gastados, papel de cuaderno. Alguien los dejó en el Umbral hace muchos años.',premio:'recuerdo'},
 bitacora:{n:'Bitácora del Farero',d:'Páginas arrancadas de un cuaderno de a bordo. La letra empeora con cada día.',premio:'bitacora'},
 vitrales:{n:'Vitrales de Vísperas',d:'Trozos de vidrio de colores de un reino que nadie recuerda.',premio:'visperas'},
 cartas:{n:'Cartas de Dorian a Lía',d:'Cartas que nunca se enviaron. Todas empiezan igual.',premio:'hermanos'},
 botellas:{n:'Cartas en botellas',d:'Mensajes que el mar del Umbral devuelve a la orilla. Nadie sabe cuánto tiempo llevan flotando.',premio:'mar',soloMar:1}
};
const ARCHIVO={
 d1:{s:'dibujos',t:'Una cama, un termómetro enorme y una figura pequeña con la cara muy roja.',x:'«38 y medio. Mamá dice que si cierro los ojos se me pasa.»'},
 d2:{s:'dibujos',t:'Una puerta dibujada en medio de la nada, sin pared alrededor. Por debajo se cuela una luz azul.',x:'«La puerta que no está.»'},
 d3:{s:'dibujos',t:'Una niña de pelo larguísimo, dormida en una cama de flores. A su lado, una velita con ojos.',x:'«Se llama ———. Me dio a Mecha para volver.» El nombre está tachado tantas veces que el papel se ha roto.'},
 d4:{s:'dibujos',t:'Dos manos con los meñiques enganchados.',x:'«Prometo volver. Prometo no olvidar tu nombre.» La tinta de la segunda frase está corrida, como si alguien hubiera llorado encima.'},
 d5:{s:'dibujos',t:'El Faro, visto desde abajo, con letras pintadas en la pared.',x:'«Si se me olvida, que me lo recuerde la pared.»'},
 b1:{s:'bitacora',t:'Día 1.',x:'Ofelia dice que estoy loco, que las campanas no suenan bajo el agua. Pero yo la oigo cada noche, desde el fondo de la bahía.'},
 b2:{s:'bitacora',t:'Día 9.',x:'En el sótano del Faro hay una armadura vieja con un farol grabado en el pecho. Debajo pone: «Que ninguno se pierda en la noche». Tobías dice que se la queda.'},
 b3:{s:'bitacora',t:'Día 23.',x:'Tobías ya no se despierta. Duerme con la armadura puesta, sentado en la puerta, como si vigilara algo. Ofelia le habla todas las mañanas.'},
 b4:{s:'bitacora',t:'Día 31.',x:'Los del puerto también la oyen. Zarpamos mañana a buscarla. Si la subimos, la callamos. Si la callamos, Tobías vuelve.'},
 b5:{s:'bitacora',t:'Día 32.',x:'Niebla. El agua está quieta como un espejo. Los muchachos reman cantando para no oírla. Ya la tenemos debajo. Es enorme. Tiene nombres escritos. Miles.'},
 b6:{s:'bitacora',t:'Página mojada, sin fecha.',x:'«No la subáis. No llama a los vivos: llama a los que duermen. Y nosotros ya…» El resto se lo comió el mar.'},
 v1:{s:'vitrales',t:'Un rey joven, coronado, mira un campo lleno de gente que lo saluda.',x:'«Vísperas, reino de los mil campanarios.»'},
 v2:{s:'vitrales',t:'El mismo rey, ya viejo, despierto de noche entre cientos de velas.',x:'«Temía al olvido más que a la muerte.»'},
 v3:{s:'vitrales',t:'Herreros fundiendo anillos, cucharas y llaves. Cada súbdito entrega algo con su nombre grabado.',x:'«Para que ninguno sea olvidado, que todos suenen juntos.»'},
 v4:{s:'vitrales',t:'Una campana inmensa sobre la ciudad. Debajo, la gente duerme en las calles, en las mesas, en los campos.',x:'«Y la Campana llamó, y todos acudieron al sueño.»'},
 v5:{s:'vitrales',t:'Caballeros con faroles bajan por una escalera infinita llevando de la mano a gente dormida.',x:'«La Orden del Farol, que devolvía a cada uno a su casa.»'},
 v6:{s:'vitrales',t:'Un trono vacío cubierto de sal. Una corona tirada en el suelo. El vidrio está rayado justo donde iría el nombre del rey.',x:'«Y el rey, que tanto temió ser olvidado, fue el primero en perder su nombre.»'},
 c1:{s:'cartas',t:'Lía:',x:'Hoy he atrapado un perro de humo. Sé que no te gustaría. Pero cuantas más cadenas tenga, más fuerte puedo tirar. Te voy a sacar de ahí. —D.'},
 c2:{s:'cartas',t:'Lía:',x:'La voz volvió anoche. Dice que puedo encadenar cualquier cosa si le quito el nombre. No sé de quién es. Viene de muy abajo. —D.'},
 c3:{s:'cartas',t:'Lía:',x:'Encontré la bufanda que me estabas tejiendo. Le faltan dos vueltas. No pienso terminarla yo. La vas a terminar tú. —D.'},
 c4:{s:'cartas',t:'Lía:',x:'Hay alguien nuevo. Va con una llamita que habla y tiene una marca en la muñeca. Nombra a las criaturas en vez de encadenarlas. Es idiota. …Creo que tiene razón. —D.'},
 m1:{s:'botellas',t:'Papel de carta, con un sello de gato.',x:'«Mamá: el mar de aquí no moja. Te escribo desde dentro de un sueño que no se acaba. Si ves a mi perro, dile que ya voy.» —Nina, la del tercero'},
 m2:{s:'botellas',t:'Una hoja de libro de cuentas, del puerto.',x:'«Al capitán: la boya de la bahía suena sola desde el martes. Da la misma nota que la campana de mi pueblo, el que se hundió cuando yo era niño.» —Un pescador que ya no duerme'},
 m3:{s:'botellas',t:'Letra redonda, de monja. El lacre tiene grabada una capilla bajo el agua.',x:'«Si lees esto, ya estás en el Umbral. No temas a las criaturas: casi todas fueron personas que olvidaron su nombre. Pregúntales. A veces contestan.» —La Madre Abadesa'},
 m4:{s:'botellas',t:'Un papelito arrugado, escrito con lápiz de cera.',x:'«Número 47. Así me llaman en la fila. Hay una fila larguísima que baja por una escalera, y al final hay un trono. Me escapé. No le digas a nadie que sé leer.» —T.'},
 m5:{s:'botellas',t:'Pergamino, con una gota de cera de farol.',x:'«Querida Ofelia: la armadura me queda grande, pero el farol sigue encendido. Ya no recuerdo la cara de mi madre. La tuya, sí. Que eso me baste.» —Tobías'},
 m6:{s:'botellas',t:'Diario del contramaestre, una sola página.',x:'«Sacamos la red y venía llena de llaves. Cientos. Todas con un nombre grabado. El capitán mandó tirarlas otra vez al agua. Esa noche nadie pudo dormir. Salvo él.»'},
 m7:{s:'botellas',t:'Sin firma. La tinta es de un azul que no existe.',x:'«El rey no está muerto. Está esperando. Cada nombre que se olvida allá arriba baja la escalera y se sienta a sus pies. Ya son tantos que el trono no se ve.»'},
 m8:{s:'botellas',t:'Papel de dibujo, doblado en forma de barco.',x:'«A quien lleve la marca en la muñeca: si esta botella te encuentra, es que el mar todavía te recuerda. No vuelvas a bajar sin Mecha. Te espero donde siempre.» —A.'}
};
const ARCHIVO_ORDEN=Object.keys(ARCHIVO);
const imgFrag=id=>`<img class="frag-img" src="img/arc/${id}.png" alt="" loading="lazy" onerror="this.remove()">`;
const setCompleto=s=>ARCHIVO_ORDEN.filter(k=>ARCHIVO[k].s===s).every(k=>M.archivo[k]);
const progresoSet=s=>{const L=ARCHIVO_ORDEN.filter(k=>ARCHIVO[k].s===s);return[L.filter(k=>M.archivo[k]).length,L.length]};
function visitarRuina(){
 const pend=ARCHIVO_ORDEN.filter(id=>!M.archivo[id]&&!ARCHIVO_SETS[ARCHIVO[id].s].soloMar);
 if(SIM()){ganarCeniza(15);return avanzar()}
 if(!pend.length){ganarCeniza(35);return runas(['<b>[ Una ruina. ]</b>','Ya lo has leído todo. Entre los escombros solo queda Ceniza: <b>+35 ✦</b>.'],avanzar)}
 // fragments come in order within each set (the story unfolds), but the sets in any order
 const sig=Object.keys(ARCHIVO_SETS).filter(s=>!ARCHIVO_SETS[s].soloMar).map(s=>ARCHIVO_ORDEN.find(k=>ARCHIVO[k].s===s&&!M.archivo[k])).filter(Boolean);
 const id=conSemilla('ruina'+G.paso,()=>pick(sig));
 M.archivo[id]=1;const f=ARCHIVO[id],S=ARCHIVO_SETS[f.s],[n,t]=progresoSet(f.s),comp=n===t;
 if(comp){titulo(S.premio);M.frag+=40;setFlag('set_'+f.s)}
 ganarCeniza(10);guardarMeta();
 G.ruina={id,comp};G.pant='ruina';SND.play('logro');transicion(render);
}
function leerBotella(){
 const id=ARCHIVO_ORDEN.find(k=>ARCHIVO[k].s==='botellas'&&!M.archivo[k]);
 if(SIM()||!id){ganarCeniza(20);return SIM()?avanzar():runas(['La botella está vacía. Solo arena y una moneda vieja: <b>+20 ✦</b>.'],avanzar)}
 M.archivo[id]=1;const[n,t]=progresoSet('botellas'),comp=n===t;
 if(comp){titulo(ARCHIVO_SETS.botellas.premio);M.frag+=40;setFlag('set_botellas')}
 ganarCeniza(10);guardarMeta();G.ruina={id,comp};G.pant='ruina';SND.play('logro');transicion(render);
}
EVENTOS.mensaje=()=>({tit:'Una botella',t:'Una botella verde encallada entre las rocas. Dentro hay un papel enrollado, seco por milagro.',op:[
 {t:'Leerlo (una carta para el Archivo)',f:leerBotella},
 {t:'Devolverla al mar (+25 Ceniza)',f:()=>{ganarCeniza(25);runas(['La botella se aleja despacio. Alguien más la encontrará.'],avanzar)}}]});
// outside the story the sea hands out more bottles
(()=>{const base=crearEvento;crearEvento=function(id){const ev=base.apply(this,arguments);
 if(ev&&G.modo&&G.modo!=='historia'&&ev.id!=='mensaje'&&ARCHIVO_ORDEN.some(k=>ARCHIVO[k].s==='botellas'&&!M.archivo[k])&&conSemilla('bot'+G.paso,()=>azar()<.3))return{id:'mensaje',...EVENTOS.mensaje()};
 return ev}})();
PANT.ruina=a=>{
 const R=G.ruina,f=ARCHIVO[R.id],S=ARCHIVO_SETS[f.s],[n,t]=progresoSet(f.s);fondoZona(Math.min(3,zonaDe(G.paso)));
 a.innerHTML=hud()+`<div class="scr center ruina"><p class="sub px" style="color:var(--gold)">${S.soloMar?'Botella':'Ruina'} · ${S.n} ${n}/${t}</p>
  <article class="frag-doc f-${f.s}">${imgFrag(R.id)}<h3>${f.t}</h3><p>${f.x}</p></article>
  ${R.comp?`<p class="runa-ok">Has reunido todos los fragmentos. Se guardan en el <b>Archivo</b> del Faro. <span class="frag">+40 ◈</span></p>`:'<p class="hint">El fragmento se guarda en el Archivo del Faro. +10 ✦</p>'}
  <button class="btn" id="seguir">Seguir</button></div>`;
 $('#seguir').onclick=()=>{G.ruina=null;avanzar()};
};

/* ---- Wanderers: stories told over several nights ---- */
const ERRANTES={
 aurelio:{n:'Sir Aurelio',t:'el último Caballero del Farol',spr:'aurelio',pasos:[
  {t:'Un caballero con una armadura dos tallas más grande te corta el paso con un farol apagado. «¡Alto! Soy Sir Aurelio, de la Orden del Farol. ¿Tendrías… por casualidad… un poco de fuego?»',
   op:()=>[{t:'Darle 20 de Ceniza para su farol',dis:P.ceniza<20,f:()=>{P.ceniza-=20;subirErrante('aurelio');runas(['El farol se enciende con un «puf» tímido. Sir Aurelio hace una reverencia tan profunda que se le cae el yelmo.','«La Orden no olvida a quien le da luz.»'],avanzar)}},{t:'Seguir tu camino',f:avanzar}]},
  {t:'Sir Aurelio otra vez, con el farol a medio arder. «La Orden juraba que ninguno se perdiera en la noche. Yo ya no recuerdo a quién tenía que guiar. ¿Tú sabes adónde lleva esta luz?»',
   op:()=>[{t:'Hablarle del Faro y de Ofelia',f:()=>{subirErrante('aurelio');runas(['Le cuentas que hay un faro donde alguien espera cada mañana.','A Sir Aurelio le tiembla el farol. «Un faro. Claro. Siempre fue un faro.»','Se aleja hacia la niebla, más derecho que antes.'],avanzar)}},{t:'«No lo sé»',f:avanzar}]},
  {t:'Sir Aurelio está de rodillas. Detrás de él, una armadura vacía lo imita, idéntica, pero sin nadie dentro. «Me sigue desde hace noches. Creo que soy yo, el día que me rinda.»',
   op:()=>[{t:'«No te vas a rendir. Ven conmigo.»',f:()=>{subirErrante('aurelio');if(M.ecos.aurelio==null)M.ecos.aurelio=0;guardarMeta();runas(['La armadura vacía se deshace como ceniza al viento.','Sir Aurelio se pone de pie, y esta vez el yelmo no se le cae.','<b>Sir Aurelio se une a ti como Eco.</b> Equípalo antes de partir.'],avanzar)}},{t:'Dejarlo con su sombra',f:()=>{M.errantes.aurelio=ERRANTES.aurelio.pasos.length;M.errantes.aurelioHueco=1;guardarMeta();runas(['Sir Aurelio no te mira. Le dejas el farol en el suelo, a su lado, y sigues tu camino.','Al cabo de unos pasos te vuelves. Solo queda una armadura de rodillas.','Luego, ni eso. <i>La armadura vacía se ha ido a buscar a quién guiar.</i>'],avanzar)}}]}
 ]},
 remedios:{n:'Remedios',t:'la Cartógrafa',spr:'remedios',pasos:[
  {t:'Una mujer con gafas de culo de botella persigue un mapa que se le escapa reptando. «¡No pises eso, que es la Ciudad anegada! Bueno, su mapa.» Te ofrece venderte una copia por 30 de Ceniza.',
   op:()=>[{t:'Comprar el mapa (30 ✦)',dis:P.ceniza<30,f:()=>{P.ceniza-=30;subirErrante('remedios');SND.play('moneda');runas(['El mapa todavía está tibio. Algunas calles se mueven cuando no las miras.','«Si encuentras algo que no salga en él, me lo cuentas. Es mi trabajo.»'],avanzar)}},{t:'No, gracias',f:avanzar}]},
  {t:'Remedios, sentada en un tejado, con el mapa hecho un nudo. «Los mapas cambian cuando nadie los mira. Necesito que alguien me diga por dónde ha venido. Con detalle.»',
   op:()=>[{t:'Contarle tu camino',f:()=>{subirErrante('remedios');heal(8);FX.length=0;runas(['Le describes cada puente, cada charco, cada farola rota. Ella lo dibuja todo sin mirar el papel.','A cambio te venda una herida con un pañuelo que huele a tinta. <b>+8 PV</b>.'],avanzar)}},{t:'Tienes prisa',f:avanzar}]},
  {t:'Remedios te agarra del brazo, sin aliento. «He encontrado algo que no sale en ningún mapa: una capilla bajo el agua. Hay alguien rezando dentro. Lleva siglos sin parar.»',
   op:()=>[{t:'«Llévame.»',f:()=>{subirErrante('remedios');M.frag+=60;guardarMeta();runas(['Remedios marca la capilla en tu mapa con un círculo rojo.','<b>La Abadesa de Sal</b> puede aparecer como Guardiana de la Ciudad anegada fuera de la Historia.','<span class="frag">+60 ◈</span>'],avanzar)}},{t:'«Otro día.»',f:avanzar}]}
 ]},
 tito:{n:'Tito',t:'el niño del número 47',spr:'tito',pasos:[
  {t:'Un niño aprieta un papelito arrugado con el número 47. «Mi mamá iba en la fila de delante. Se quedó dormida esperando y ya no estaba. ¿La has visto? Lleva un pañuelo amarillo.»',
   op:()=>[{t:'«Te ayudo a buscarla.»',f:()=>{subirErrante('tito');runas(['Tito te da la mano sin pedir permiso.','«Mamá dice que no hable con desconocidos. Pero tú no eres un desconocido. Tienes cara de estar buscando a alguien también.»'],avanzar)}},{t:'No tienes tiempo',f:avanzar}]},
  {t:'Tito te espera sentado en una parada de guagua sin calle. Mira a los Rastreros que pasan cargando sal. «Dicen que la gente que espera demasiado se vuelve de sal. ¿Es verdad?»',
   op:()=>[{t:'Contarle que los Rastreros fueron personas',f:()=>{subirErrante('tito');runas(['Tito se queda muy callado.','Luego se acerca a un Rastrero y le deja su número 47 encima del caparazón, por si acaso.'],avanzar)}},{t:'Mentirle',f:()=>runas(['«No, eso son cuentos.» Tito sonríe, aliviado. Tú no.'],avanzar)}]},
  {t:'Tito corre hacia un Rastrero que tiene un pañuelo amarillo enredado en la sal. «¡Mamá!» El Rastrero se para. Tiembla. No lo reconoce.',
   op:()=>[{t:(M.codice.nom.rastrero>0?'Decirle su nombre al Rastrero':'Aún no sabes nombrar a un Rastrero'),dis:!(M.codice.nom.rastrero>0),f:()=>{subirErrante('tito');P.rel.includes('numero47')||P.rel.push('numero47');M.rel.numero47=1;guardarMeta();runas(['Le dices «Mamá» y, después, su nombre: el que Tito grita sin parar.','La sal se cuartea y cae como azúcar. Debajo hay una mujer con un pañuelo amarillo que abraza a su hijo como si se fuera a acabar el mundo.','Tito te da su papelito. <b>Número 47</b> es tuyo.'],avanzar)}},{t:'Volver otro día',f:avanzar}]}
 ]}
};
const subirErrante=k=>{M.errantes[k]=(M.errantes[k]||0)+1;guardarMeta();if(M.errantes[k]>=ERRANTES[k].pasos.length)titulo({aurelio:'caballero',remedios:'cartografa',tito:'tito'}[k]);if(typeof revisarErrantes==='function')revisarErrantes()};
function encuentroErrante(){
 const L=Object.keys(ERRANTES).filter(k=>(M.errantes[k]||0)<ERRANTES[k].pasos.length);
 if(SIM()||!L.length){if(!SIM()&&!L.length){ganarCeniza(25);return runas(['<b>[ Un cruce de caminos. ]</b>','No hay nadie. Alguien dejó una bolsita de Ceniza en una piedra: <b>+25 ✦</b>.'],avanzar)}return avanzar()}
 const enCurso=L.filter(k=>M.errantes[k]>0),k=conSemilla('err'+G.paso,()=>pick(enCurso.length&&azar()<.7?enCurso:L)),D=ERRANTES[k],p=D.pasos[M.errantes[k]||0];
 G.ev={id:'errante',quien:k,tit:`${D.n}, ${D.t}`,spr:D.spr,t:p.t,op:p.op()};G.pant='evento';transicion(render);
}

/* ---- richer event screen: title and portrait sprite ---- */
PANT.evento=a=>{const ev=G.ev;fondoZona(Math.min(3,zonaDe(G.paso)));
 a.innerHTML=hud()+`<div class="scr center evento">${ev.tit?`<p class="sub px ev-tit">${ev.tit}</p>`:''}${ev.spr&&tieneArte(ev.spr)?`<div class="ev-pj"><span class="spr s-${ev.spr}"></span></div>`:''}<div class="runa"><div class="rl">${ev.t}</div></div><div class="row ev-ops">${ev.op.map((o,i)=>`<button class="btn ${i?'ghost':''}" data-o="${i}" ${o.dis?'disabled':''}>${o.t}</button>`).join('')}</div></div>`;
 a.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(G.ev!==ev)return;ev.op[+b.dataset.o].f()});
};

/* ---- Archive in the Faro ---- */
PANT.archivo=a=>{
 a.style.setProperty('--fondo',`url(${FONDOS_ESC.faro})`);
 const sel=G.arcSel||Object.keys(ARCHIVO_SETS)[0];
 a.innerHTML=`<div class="hud"><span class="rank">Archivo del Faro</span><span class="tag">Fragmentos ${ARCHIVO_ORDEN.filter(k=>M.archivo[k]).length}/${ARCHIVO_ORDEN.length}</span><span class="grow"></span><button class="btn ghost" id="vol">Volver</button></div>
 <div class="scr archivo"><nav class="arc-sets">${Object.entries(ARCHIVO_SETS).map(([s,S])=>{const[n,t]=progresoSet(s);return `<button class="chip ${s===sel?'on':''}" data-s="${s}">${S.n} · ${n}/${t}</button>`}).join('')}</nav>
  <p class="hint arc-d">${ARCHIVO_SETS[sel].d} Se encuentran en las <b>Ruinas</b> del mapa, en cualquier orden y en cualquier modo.</p>
  <div class="arc-docs">${ARCHIVO_ORDEN.filter(k=>ARCHIVO[k].s===sel).map(k=>M.archivo[k]?`<article class="frag-doc f-${sel}">${imgFrag(k)}<h3>${ARCHIVO[k].t}</h3><p>${ARCHIVO[k].x}</p></article>`:`<article class="frag-doc vacio"><h3>???</h3><p>Todavía en alguna ruina del Umbral.</p></article>`).join('')}</div>
  <h3 class="arc-h">Errantes</h3><div class="arc-err">${Object.entries(ERRANTES).map(([k,D])=>{const n=M.errantes[k]||0,t=D.pasos.length;return `<div class="err ${n>=t?'ok':''}"><span class="spr s-${D.spr}"></span><span><b>${n?D.n:'???'}</b><small>${n?D.t:'Aún no te has cruzado con este errante.'}</small><small>${n>=t?'Historia completa ✓':n?`Encuentros ${n}/${t}`:''}</small></span></div>`}).join('')}</div>
 </div>`;
 a.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{G.arcSel=b.dataset.s;render()});
 $('#vol').onclick=()=>{G.pant='faro';transicion(render)};
};
(()=>{const base=PANT.faro;PANT.faro=a=>{base(a);const m=a.querySelector('.faro-menu');if(m&&!a.querySelector('#arc')){const b=document.createElement('button');b.className='btn ghost';b.id='arc';const n=ARCHIVO_ORDEN.filter(k=>M.archivo[k]).length;b.innerHTML=`Archivo${n?` <small>${n}/${ARCHIVO_ORDEN.length}</small>`:''}`;b.onclick=()=>{G.pant='archivo';transicion(render)};m.appendChild(b)}}})();

/* ---- mode choice before sleeping ---- */
(()=>{const base=PANT.partir;PANT.partir=a=>{
 base(a);const scr=a.querySelector('.scr.partir');if(!scr)return;
 let modo=MODOS[M.opt.modo]&&modoLibre(M.opt.modo)?M.opt.modo:'historia';
 const D=modo==='diaria'?diariaHoy():null;
 if(D){G.donSel=D.don;a.querySelectorAll('.don').forEach(b=>{b.classList.toggle('on',b.dataset.k===D.don);if(b.dataset.k!==D.don)b.disabled=true;else b.disabled=false;b.classList.remove('bloq')})}
 const rec=modo==='sinfin'?M.rec.sinfin[G.donSel]:null,rd=M.rec.diaria&&M.rec.diaria.fecha===hoyStr()?M.rec.diaria:null;
 const box=document.createElement('section');box.className='p-modos';
 box.innerHTML=`<div class="modos-tabs">${Object.entries(MODOS).map(([k,m])=>`<button class="modo ${k===modo?'on':''} ${modoLibre(k)?'':'bloq'}" data-m="${k}" ${modoLibre(k)?'':'disabled title="Termina tu primera noche para desbloquearlo"'}><b>${m.n}</b></button>`).join('')}</div>
  <p class="modo-d">${MODOS[modo].d}</p>
  ${modo==='travesia'?`<label class="semilla">Semilla <input id="sem" maxlength="16" placeholder="al azar" value="${esc(M.opt.semilla||'')}"><small>Escribe una palabra para repetir o compartir una noche exacta.</small></label>`:''}
  ${modo==='sinfin'?`<p class="hint">Récord con ${DONES[G.donSel].n}: ${rec?`<b>${rec.g} Guardianes</b> · vuelta ${rec.vuelta+1}`:'ninguno todavía'}.</p>`:''}
  ${D?`<p class="hint">Don de hoy: <b style="color:${DONES[D.don].c}">${DONES[D.don].n}</b>${donLibre(D.don)?'':' (prestado por la pesadilla)'} · Corrientes: ${D.corrientes.map(c=>`<b title="${CORRIENTES[c].d}">${CORRIENTES[c].n}</b>`).join(' · ')}${rd?` · Tu mejor hoy: <b>${rd.mejor}</b> (${rd.intentos} intento${rd.intentos>1?'s':''})`:''}</p>`:''}`;
 scr.prepend(box);
 if(modo!=='historia'&&modo!=='travesia'){const g=a.querySelector('.grietas');if(g)g.style.display='none'}
 box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{M.opt.modo=b.dataset.m;guardarMeta();render()});
 const inp=box.querySelector('#sem');if(inp)inp.oninput=()=>{M.opt.semilla=inp.value.trim().slice(0,16);guardarMeta()};
 const go=a.querySelector('#go');
 if(go){go.textContent=modo==='historia'?'Cerrar los ojos':modo==='diaria'?'Soñar la pesadilla de hoy':modo==='sinfin'?'Entrar en la noche sin fin':'Empezar la travesía';
  go.onclick=()=>{
   let k=G.donSel;const opt={modo};
   if(modo==='travesia'){opt.semilla=(M.opt.semilla||'').trim()||Math.random().toString(36).slice(2,8).toUpperCase()}
   if(modo==='sinfin'){opt.grieta=0;opt.semilla=null}
   if(modo==='diaria'){const d=diariaHoy();k=d.don;opt.semilla=d.semilla;opt.corrientes=d.corrientes;opt.grieta=0}
   borrarRun();estadoNuevo('mapa');iniciarNoche(k,opt)}}
}})();

/* ---- end screens: mode, seed and records ---- */
(()=>{const base=PANT.victoria;PANT.victoria=PANT.derrota=a=>{base(a);if(!G.modo||G.modo==='historia')return;
 const v=G.pant==='victoria',d=document.createElement('div');d.className='fin-modo';
 d.innerHTML=`<b>${MODOS[G.modo].n}</b>${G.semilla&&G.modo!=='diaria'?` · semilla <code>${esc(G.semilla)}</code>`:''}${G.modo==='sinfin'?` · ${G.guardianes} Guardianes · vuelta ${(G.vuelta||0)+1}${G.recordNuevo?' · <em>¡Récord nuevo!</em>':''}`:''}${G.modo==='diaria'?` · ${G.puntos||0} puntos${G.recordNuevo?' · <em>¡Tu mejor de hoy!</em>':''}`:''}${G.corrientes&&G.corrientes.length?`<small>Corrientes: ${G.corrientes.map(c=>CORRIENTES[c].n).join(' · ')}</small>`:''}`;
 const s=a.querySelector('.scr');if(s)s.prepend(d)}})();

/* ---- Chapter II hook after the credits (the first time, and always after the true ending) ---- */
function tarjetaCap2(seguir){
 if(SIM())return seguir();SND.play('capitulo');
 const el=document.createElement('div');el.id='capitulo';el.className='cap2';
 el.innerHTML=`<div class="cap-n">${CAP2.n}</div><div class="cap-t">${CAP2.t}</div><div class="cap-l"></div><div class="cap-p">Próximamente</div>`;
 document.body.appendChild(el);
 let hecho=false;const fin=()=>{if(hecho)return;hecho=true;el.classList.add('fuera');setTimeout(()=>{el.remove();seguir()},450)};
 el.onclick=fin;setTimeout(fin,window.DEMO?60000:5200);
}
(()=>{const base=creditos;creditos=function(fin,desfile){
 const tras=G&&G.pant!=='titulo'&&(!G.modo||G.modo==='historia')&&typeof fin==='function'&&GUION.cap2&&(desfile||!flag('cap2'));
 return base(tras?()=>escena('cap2',()=>tarjetaCap2(fin)):fin,desfile)}})();

/* ---- title: the whole game is Chapter I ---- */
(()=>{const base=PANT.titulo;PANT.titulo=a=>{base(a);const l=a.querySelector('.t-lema');if(l&&!a.querySelector('.t-cap')){const p=document.createElement('p');p.className='t-cap';p.textContent='Capítulo I · La Campana Ahogada';l.after(p)}}})();


/* ---- Sir Aurelio, hollow: if you leave him with his shadow, the empty armour waits for you
   in later nights as an elite. Name it and he comes back as an Eco: whoever gives the Order
   light is never forgotten. ---- */
CRIA.aurelio={lore:'El último Caballero del Farol. Un día se rindió, y su armadura siguió caminando sin él, buscando a quién guiar.',nombres:['Sir Aurelio'],primero:'Sir Aurelio'};
E.aureliohueco={n:'Sir Aurelio, hueco',base:'aurelio',spr:'aurelioH',af:'hierro',hp:[60,64],elite:1,moves:[{n:'Farol apagado',a:8,weak:1},{n:'Guardia de la Orden',b:14,a:6},{n:'Carga sin rumbo',a:16},{n:'«¿A quién guiaba?»',str:2,b:8}]};
ARTE6.aurelioH={f:'aurelio',m:'torso',remap:(r,g,b)=>{const[h,s,l]=_hsl(r,g,b);return _emis(r,g,b)?_rgb(.56,.75,Math.min(1,l*1.08)):_rgb(.63,Math.min(.22,s*.45),l*.6)}};
const aurelioHueco=()=>M.errantes.aurelioHueco===1&&tieneArte('aurelioH');
(()=>{const base=empezarCombate;empezarCombate=function(tipo,grupo){
 if(!grupo&&tipo==='elite'&&aurelioHueco()&&zonaDe(G.paso)<3&&conSemilla('ah'+G.paso,()=>azar()<.5))grupo=['aureliohueco'];
 base.call(this,tipo,grupo);
 const e=(G.enemigos||[]).find(x=>x.k==='aureliohueco');if(!e)return;
 if(e.brillante){e.brillante=0;e.spr='aurelioH';e.n=e.def.n}
 if(!SIM())setTimeout(()=>aviso('Una armadura vacía levanta un farol apagado. Te reconoce. Si la debilitas, quizá todavía te escuche.'),900);
}})();
(()=>{const base=registrarNombre;registrarNombre=function(k,br,nombre){base(k,br,nombre);
 if(k!=='aurelio'||SIM()||window.DEMO||M.errantes.aurelioHueco!==1)return;
 M.errantes.aurelioHueco=2;titulo('caballero');guardarMeta();
 setTimeout(()=>nota('Sir Aurelio','«Un faro. Claro. Siempre fue un faro.»','var(--gold)'),1800);
}})();

/* ---- the daily nightmare can draw Lazo for someone who has no Ecos yet: Lazo without Ecos
   has dead cards, so two spirits are lent for that night only (nothing is saved). ---- */
(()=>{const base=iniciarNoche;iniciarNoche=function(k,opt){const r=base.apply(this,arguments);
 if(!SIM()&&k==='lazo'&&!G.eco&&G.modo&&G.modo!=='historia'){
  const L=conSemilla('prestados',()=>shuffle(['lobo','monje','farol','cuervo']));
  G.eco={k:L[0],v:0,br:false,prestado:1};G.eco2={k:L[1],v:0,br:false,prestado:1};
  setTimeout(()=>aviso(`Esta noche te acompañan dos Ecos prestados: ${ECOS[L[0]].n} y ${ECOS[L[1]].n}.`),1400)}
 return r}})();

/* ---- event portraits: every encounter shows someone (or something) of the Umbral, reusing the art
   that exists; the statue is your own hero turned to stone, the puddle shows who you were before
   the Don, the two shadows come as a pair, the hurt creature in the doorway is the zone's own ---- */
const EV_RETRATO={confesionario:'devoto',pescador:'naufrago',coro:'ahogado',sombra:'sombra',gemelas:'sombra',vasos:'mercader',mercado:'mercader',
 reflejo:()=>({k:'ari',c:'reflejo'}),estatua:()=>({k:sprJug(),c:'estatua'}),
 portal:ev=>{const k=Object.keys(E).find(x=>E[x].n&&ev.t.includes(E[x].n));return k?{k:E[k].spr||k,c:'herida'}:null}};
function retratoEvento(ev){
 const r=EV_RETRATO[ev.id];if(!r)return null;const o=typeof r==='function'?r(ev):{k:r};
 if(!o||!tieneArte(o.k))return null;if(ev.id==='gemelas')o.dos=1;return o}
(()=>{const base=PANT.evento;PANT.evento=a=>{const ev=G.ev;
 if(ev&&!ev.spr){const r=retratoEvento(ev);if(r){ev.spr=r.k;ev.sprC=r.c||'';ev.dos=r.dos||0}}
 base(a);const pj=a.querySelector('.ev-pj .spr');if(!pj||!ev)return;
 if(ev.sprC)pj.classList.add(ev.sprC);
 if(ev.dos){const b=pj.cloneNode();b.classList.add('flip');b.style.animationDelay='-.37s';pj.after(b)}
}})();

/* ---- safety net: an enemy whose own sprite is not drawn yet (it can still be summoned, e.g. the
   Abadesa's altar boys) borrows a fitting one, so nobody ever fights an invisible creature ---- */
const SPR_RESERVA={monaguillo:'cantor',penitente:'devoto',caballero:'centinela',gargola:'gaviota'};
(()=>{const base=nuevoEnemigo;nuevoEnemigo=function(){const e=base.apply(this,arguments);
 if(e&&SPR_RESERVA[e.spr]&&!tieneArte(e.spr))e.spr=SPR_RESERVA[e.spr];return e}})();

/* ---- v6 achievements: every mode and new system has goals of its own ---- */
Object.assign(LOGROS,{
 travesia:{n:'Rumbo propio',d:'Gana una Travesía.',r:40},
 diaria:{n:'Pesadilla compartida',d:'Gana la Pesadilla del día.',r:40},
 sinfin3:{n:'La noche no acaba',d:'Llega a la vuelta 3 en la Noche sin fin.',r:60},
 sinfin8:{n:'Ocho campanadas',d:'Vence a 8 Guardianes en una sola Noche sin fin.',r:80},
 quiebre10:{n:'Coraza rota',d:'Quiebra a 10 enemigos en una sola noche.',r:30},
 abadesa:{n:'Voto roto',d:'Vence a la Abadesa de Sal.',r:50},
 errante:{n:'Compañía de paso',d:'Termina la historia de un errante.',r:40},
 archivo1:{n:'Archivero',d:'Completa una colección del Archivo del Faro.',r:50},
 archivo:{n:'Memoria del Faro',d:'Reúne todos los fragmentos del Archivo.',r:120}
});
const revisarErrantes=()=>{if(Object.entries(ERRANTES).some(([k,D])=>(M.errantes[k]||0)>=D.pasos.length))logro('errante')};
(()=>{const base=ganar;ganar=function(){
 const ab=G.pant==='combate'&&(G.enemigos||[]).some(e=>e.k==='abadesa');const r=base.apply(this,arguments);
 if(ab)logro('abadesa');if(G.stats&&(G.stats.quiebres||0)>=10)logro('quiebre10');return r}})();
(()=>{const base=nuevaVuelta;nuevaVuelta=function(){const r=base.apply(this,arguments);if((G.vuelta||0)>=2)logro('sinfin3');return r}})();
(()=>{const base=nuevaCorriente;nuevaCorriente=function(){const r=base.apply(this,arguments);if(G.modo==='sinfin'&&G.guardianes>=8)logro('sinfin8');return r}})();
(()=>{const base=finPartida;finPartida=function(v){if(v&&G.modo==='travesia')logro('travesia');if(v&&G.modo==='diaria')logro('diaria');revisarErrantes();return base.apply(this,arguments)}})();
(()=>{const base=PANT.ruina;PANT.ruina=a=>{base(a);if(G.ruina&&G.ruina.comp)logro('archivo1');if(ARCHIVO_ORDEN.every(k=>M.archivo[k]))logro('archivo')}})();

/* ---- Bitácora: the last nights played, with the seed to try one again; and a result to share ---- */
const ICO_NODO={combate:'⚔️',elite:'💀',descanso:'🕯️',evento:'❓',tienda:'🛒',guardian:'👑',jefe:'🔔',alba:'☀️',historia:'✨',cofre:'📦',ruina:'🏛️',errante:'🚶'};
(()=>{const base=finPartida;finPartida=function(v){
 const ya=G.pant==='derrota'||G.pant==='victoria';
 const asesino=!v&&G.pant==='combate'?(G.enemigos||[]).filter(e=>e.hp>0).map(e=>(E[e.k]||{}).n||e.k)[0]||'':'';
 const r=base.apply(this,arguments);
 if(!ya&&!SIM()&&!window.DEMO&&G.don){
  if(!Array.isArray(M.bitacora))M.bitacora=[];
  M.bitacora.unshift({f:Date.now(),m:G.modo||'historia',d:G.don,v:v?1:0,p:Math.min(G.paso+1,G.mapa.length),l:G.mapa.length,
   s:G.modo==='travesia'?G.semilla||'':'',g:G.grieta||0,gu:G.guardianes||0,vu:G.vuelta||0,e:asesino,c:(G.elegidos||[]).filter(Boolean).join(','),
   dn:G.stats.dano||0,nm:G.stats.nombrados||0,pt:G.puntos||0});
  M.bitacora.length=Math.min(M.bitacora.length,25);guardarMeta()}
 return r}})();
function textoResultado(){
 const v=G.pant==='victoria',m=G.modo||'historia',D=DONES[G.don],paso=Math.min(G.paso+1,G.mapa.length);
 const cab=m==='diaria'?`UMBRAL · Pesadilla del ${hoyStr().split('-').reverse().join('/')}`:m==='travesia'?`UMBRAL · Travesía · semilla ${G.semilla}`:m==='sinfin'?'UMBRAL · Noche sin fin':'UMBRAL · Historia';
 const res=m==='sinfin'?`${G.guardianes} Guardianes · vuelta ${(G.vuelta||0)+1}`:v?`☀️ Despiertas (${G.mapa.length}/${G.mapa.length})`:`🌑 Te pierdes en el paso ${paso}/${G.mapa.length}`;
 const camino=(G.elegidos||[]).filter(Boolean).map(t=>ICO_NODO[t]||'▫️').join('')+(v?'':'✖️');
 return [cab,`${D.n}${G.grieta?' · Grieta '+G.grieta:''} — ${res}`,camino,
  `Daño ${G.stats.dano} · Golpe máx. ${G.stats.maxGolpe} · Nombradas ${G.stats.nombrados}${m==='diaria'?` · ${G.puntos||0} puntos`:''}`].join('\n');
}
function avisoBueno(t){const el=$('#toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(aviso.t);aviso.t=setTimeout(()=>el.classList.remove('on'),2400);SND.play('moneda')}
function copiarTexto(t){
 /* the game runs inside itch's iframe: execCommand works there with a click, the async clipboard may not */
 const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';
 document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}ta.remove();
 if(ok)return Promise.resolve(true);
 return navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(()=>true,()=>false):Promise.resolve(false)}
function compartirResultado(){
 const t=textoResultado();
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({text:t}).catch(()=>{});return}
 copiarTexto(t).then(ok=>{if(ok)return avisoBueno('Resultado copiado. Pégalo donde quieras.');
  const ov=document.createElement('div');ov.className='copiar-ov';ov.innerHTML=`<div class="vbox"><p>Copia tu resultado:</p><textarea readonly rows="5">${esc(t)}</textarea><button class="btn" id="cpX">Cerrar</button></div>`;
  document.body.appendChild(ov);const ta=ov.querySelector('textarea');ta.focus();ta.select();ov.querySelector('#cpX').onclick=()=>ov.remove()})}
(()=>{const base=PANT.victoria;PANT.victoria=PANT.derrota=a=>{base(a);
 const re=a.querySelector('#re');if(!re||!G.don||!G.mapa||!G.stats)return;
 const b=document.createElement('button');b.className='btn ghost';b.id='compartir';b.textContent='Copiar resultado';b.onclick=compartirResultado;re.after(b)}})();
(()=>{const base=PANT.estado;PANT.estado=a=>{base(a);
 const L=(M.bitacora||[]).slice(0,10),sec=[...a.querySelectorAll('.ventana .v-sec')].find(x=>x.textContent.startsWith('LOGROS'));if(!sec)return;
 const h=document.createElement('div');h.className='bita-wrap';
 const fecha=f=>{const d=new Date(f);return `${d.getDate()}/${d.getMonth()+1}`};
 h.innerHTML=`<div class="v-sec">ÚLTIMAS NOCHES${L.length?'':' <small>(aún ninguna)</small>'}</div><div class="bita">${L.map((x,i)=>{const D=DONES[x.d]||{n:x.d,c:'#ccc'};
  const res=x.m==='sinfin'?`${x.gu} Guardianes · vuelta ${x.vu+1}`:x.v?'Despiertas':`Paso ${x.p}/${x.l}${x.e?` · ${esc(x.e)}`:''}`;
  return `<div class="bt ${x.v||x.m==='sinfin'?'ok':'ko'}"><span class="bt-r">${x.m==='sinfin'?'∞':x.v?'✓':'✗'}</span><b style="color:${D.c}">${D.n}</b><span class="bt-m">${(MODOS[x.m]||{n:x.m}).n}${x.g?` · G${x.g}`:''}</span><span class="bt-res">${res}</span><span class="bt-c" aria-hidden="true">${x.c.split(',').filter(Boolean).map(t=>ICO_NODO[t]||'·').join('')}</span><small>${fecha(x.f)}</small>${x.s?`<button class="chip" data-sem="${i}" title="Juega otra vez esta misma noche">Repetir · ${esc(x.s)}</button>`:''}</div>`}).join('')}</div>`;
 sec.before(h);
 h.querySelectorAll('[data-sem]').forEach(b=>b.onclick=()=>{const x=L[+b.dataset.sem];M.opt.modo='travesia';M.opt.semilla=x.s;if(donLibre(x.d))G.donSel=x.d;guardarMeta();G.pant='partir';transicion(render)});
}})();

/* ---- each Don starts with its own life: the ones who fight alone a little more, the walls and the ones who never fight alone a little less (bots: docs/novedades.md) ---- */
const PV_DON={penumbra:8,brasa:8,bastion:-4,lazo:-4};
(()=>{const base=iniciarNoche;iniciarNoche=function(k){const r=base.apply(this,arguments);const d=PV_DON[k]||0;if(d&&P){P.max+=d;P.hp=Math.max(1,Math.min(P.max,P.hp+d))}return r}})();
(()=>{const base=PANT.partir;PANT.partir=a=>{base(a);
 a.querySelectorAll('.don[data-k]').forEach(b=>{const k=b.dataset.k;if(b.classList.contains('bloq')||b.querySelector('.pv-don'))return;
  const s=document.createElement('span');s.className='pv-don';s.textContent=`♥ ${70+(PV_DON[k]||0)} PV`;const nm=b.querySelector('.nm');if(nm)nm.after(s)})}})();

/* ---- daily streak: one more reason to come back tomorrow ---- */
const fechaStr=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function rachaDiaria(){const R=M.racha||{};if(!R.ult)return 0;return R.ult===hoyStr()||R.ult===fechaStr(new Date(Date.now()-864e5))?R.n||0:0}
Object.assign(LOGROS,{racha3:{n:'Tres noches seguidas',d:'Juega la Pesadilla del día tres días seguidos.',r:30},racha7:{n:'Semana de pesadillas',d:'Juega la Pesadilla del día siete días seguidos.',r:80}});
(()=>{const base=finPartida;finPartida=function(v){const ya=G.pant==='derrota'||G.pant==='victoria';
 if(!ya&&!SIM()&&!window.DEMO&&G.modo==='diaria'){const hoy=hoyStr(),ayer=fechaStr(new Date(Date.now()-864e5)),R=M.racha||{};
  if(R.ult!==hoy){const n=R.ult===ayer?(R.n||0)+1:1;M.racha={ult:hoy,n,max:Math.max(R.max||0,n)};guardarMeta()}
  if(M.racha.n>=3)logro('racha3');if(M.racha.n>=7)logro('racha7')}
 return base.apply(this,arguments)}})();
(()=>{const base=PANT.partir;PANT.partir=a=>{base(a);if((M.opt.modo||'historia')!=='diaria')return;
 const n=rachaDiaria(),h=a.querySelector('.p-modos .hint');if(!h)return;
 const s=document.createElement('p');s.className='hint racha';s.innerHTML=n?`Racha: <b>${n} día${n===1?'':'s'} seguido${n===1?'':'s'}</b>${M.racha&&M.racha.ult===hoyStr()?' (hoy ya cuenta)':' · juega hoy para no perderla'}`:'Juega hoy y empieza una racha de pesadillas.';h.after(s)}})();
(()=>{const base=PANT.victoria;PANT.victoria=PANT.derrota=a=>{base(a);if(G.modo!=='diaria')return;const f=a.querySelector('.fin-modo');const n=rachaDiaria();
 if(f&&n){const s=document.createElement('small');s.textContent=`Racha de pesadillas: ${n} día${n===1?'':'s'} seguido${n===1?'':'s'}`;f.appendChild(s)}}})();
