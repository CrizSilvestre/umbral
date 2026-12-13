"use strict";
/* ============ v6 · new content: 21 cards, 12 relics, 10 events ============
 Everything hooks in by wrapping existing functions, so the base rules stay as they were.
 Loaded after modos.js and before cartas6.js / main.js. */

/* ---------- cards ---------- */
Object.assign(C,{
 /* Penumbra: feeding on the kill, harvesting and releasing the Reserve */
 devorar:{n:'Devorar',c:1,t:'atk',cls:'penumbra',arte:'garra',d:'Inflige {7}. Si lo matas, gana {3} de Sombra y roba 1 carta.',f:(t,v)=>{hit(t,v(7));if(t.hp<=0){shade(v(3));draw(1)}}},
 cosecha:{n:'Cosecha de sombras',c:2,t:'atk',all:1,cls:'penumbra',arte:'luna',d:'Inflige {6} a todos los enemigos. Gana 1 de Sombra por cada enemigo golpeado.',f:(t,v)=>{let n=0;alive().forEach(e=>{hit(e,v(6));n++});shade(n)}},
 mareanegra:{n:'Marea negra',c:1,t:'skl',cls:'penumbra',arte:'ola',d:'Gana {5} de bloqueo. Tu Reserva vuelve ya, con +50 %.',f:(t,v)=>{block(v(5));if(P.reserva){const r=Math.ceil(P.reserva*1.5);P.reserva=0;shade(r)}}},
 milmanos:{n:'Mil manos',c:2,t:'atk',cls:'penumbra',arte:'mano',d:'Inflige {2} una vez por cada punto de Sombra (máx. 10), sin gastarla.',f:(t,v)=>{const n=Math.min(10,P.shade);for(let i=0;i<n&&t.hp>0;i++)hit(t,v(2))}},
 /* Brasa: spreading the fire, defence from burning and paying with your own skin */
 contagio:{n:'Contagio',c:1,t:'skl',tg:1,cls:'brasa',arte:'llamas',d:'Los demás enemigos ganan la mitad de la Quemadura del objetivo (+{1}).',f:(t,v)=>{const q=Math.floor((t.st.burn||0)/2)+v(1);alive().filter(e=>e!==t).forEach(e=>status(e,'burn',q))}},
 chispazo:{n:'Chispazo',c:0,t:'atk',all:1,cls:'brasa',arte:'estrella',d:'Inflige {2} tres veces a enemigos al azar. Cada golpe aplica 1 de Quemadura.',f:(t,v)=>{for(let i=0;i<3;i++){const al=alive();if(!al.length)break;const e=pick(al);hit(e,v(2));if(e.hp>0)status(e,'burn',1)}}},
 inmolacion:{n:'Inmolación',c:2,t:'atk',cls:'brasa',arte:'llama',d:'Pierdes 4 PV. Inflige {16} y aplica {4} de Quemadura.',f:(t,v)=>{directo(P,4);if(P.hp<=0)return;hit(t,v(16));if(t.hp>0)status(t,'burn',v(4))}},
 rescoldo:{n:'Rescoldo',c:1,t:'pow',cls:'brasa',arte:'llamas',d:'Poder: al empezar tu turno, ganas bloqueo igual a la Quemadura de todos los enemigos (máx. {10}).',f:(t,v)=>{P.pow.rescoldo=Math.max(P.pow.rescoldo||0,v(10))}},
 /* Bastion: block that lasts, thorns that grow and the vigil */
 escudofaro:{n:'Escudo de faro',c:1,t:'skl',cls:'bastion',arte:'escudo',d:'Gana {6} de bloqueo ahora y {6} al empezar tu próximo turno.',f:(t,v)=>{block(v(6));P.bloqNext=(P.bloqNext||0)+v(6)}},
 erizarse:{n:'Erizarse',c:1,t:'skl',ex:1,cls:'bastion',arte:'espinas',d:'Gana {1} de Espinas y después duplícalas. Se agota.',f:(t,v)=>{status(P,'thorns',v(1));status(P,'thorns',P.st.thorns||0)}},
 rompeolas:{n:'Rompeolas',c:1,t:'atk',cls:'bastion',arte:'muro',d:'Inflige {6}. Con 10+ de bloqueo, inflige {6} más.',f:(t,v)=>{const b=P.block>=10;hit(t,v(6));if(b)hit(t,v(6))}},
 vigilia:{n:'Vigilia',c:2,t:'pow',cls:'bastion',arte:'campana',d:'Poder: al final de tu turno, todos los enemigos sufren un tercio de tu bloqueo.',f:()=>{P.pow.vigilia=(P.pow.vigilia||0)+1}},
 /* Lazo: names that hurt, choreography and promises */
 porsunombre:{n:'Por su nombre',c:1,t:'atk',cls:'lazo',arte:'ojo',d:'Inflige {6}. Si ya nombraste a uno de su especie, inflige {12}.',f:(t,v)=>{const k=typeof especie==='function'?especie(t):t.k;hit(t,(M.codice.nom[k]||(G.nombradosRun||[]).includes(k))?v(12):v(6))}},
 coreografia:{n:'Coreografía',c:2,t:'atk',cls:'lazo',arte:'lazo',d:'Inflige {5}. Tu Eco activo golpea dos veces al mismo objetivo por {4}.',f:(t,v)=>{hit(t,v(5));for(let i=0;i<2;i++)if(G.eco&&t.hp>0)ecoGolpe(G.eco,t,v(4))}},
 promesa:{n:'Promesa',c:1,t:'pow',cls:'lazo',arte:'mano',d:'Poder: cada vez que haces Relevo, robas 1 carta.',f:()=>{P.pow.promesa=(P.pow.promesa||0)+1}},
 recordar:{n:'Recordar',c:1,t:'skl',ex:1,cls:'lazo',arte:'corazon',d:'Recupera 3 PV por cada criatura nombrada esta noche (máx. {15}). Se agota.',f:(t,v)=>heal(Math.min(v(15),3*(G.nombradosRun||[]).length))},
 /* Neutral (unlocked in the Wish) */
 pasoatras:{n:'Paso atrás',c:1,t:'skl',rar:1,arte:'ola',d:'Gana {5} de bloqueo. Roba 1 carta.',f:(t,v)=>{block(v(5));draw(1)}},
 desarme:{n:'Desarme',c:1,t:'atk',rar:1,arte:'hoja',d:'Inflige {7} y aplica 1 de Débil.',f:(t,v)=>{hit(t,v(7));if(t.hp>0)status(t,'weak',1)}},
 ultimoaliento:{n:'Último aliento',c:0,t:'atk',rar:2,ex:1,arte:'corazon',d:'Inflige {1} por cada 3 PV que te faltan. Se agota.',f:(t,v)=>hit(t,v(1)*Math.floor((P.max-P.hp)/3))},
 salbendita:{n:'Sal bendita',c:1,t:'skl',rar:2,arte:'estrella',d:'Gana {4} de bloqueo y quítate Débil y Vulnerable.',f:(t,v)=>{block(v(4));delete P.st.weak;delete P.st.vul}},
 plegaria:{n:'Plegaria',c:2,t:'skl',rar:2,ex:1,arte:'campana',d:'Templa las demás cartas de tu mano hasta el final del combate. Se agota.',f:()=>{P.mano.forEach(c=>{if(!c.up&&C[c.k].t!=='cur')c.tup=1})}}
});
for(const k of['devorar','cosecha','mareanegra','milmanos','contagio','chispazo','inmolacion','rescoldo','escudofaro','erizarse','rompeolas','vigilia','porsunombre','coreografia','promesa','recordar','pasoatras','desarme','ultimoaliento','salbendita','plegaria']){
 const d=C[k],R=d.cls?RAMPCLS[d.cls]:d.rar===2?'iris':'steel';
 const dib=MOTIVO[d.arte]||MOTIVO.estrella;
 IMGCSS.push(`.a-${k}{background-image:url(${hornear(28,13,1,g=>dib(g,R)).toDataURL()})}`);
}
GPOOL[1].push({t:'carta',k:'pasoatras'},{t:'carta',k:'desarme'});
GPOOL[2].push({t:'carta',k:'ultimoaliento'},{t:'carta',k:'salbendita'},{t:'carta',k:'plegaria'});

/* ---------- relics ---------- */
Object.assign(REL,{
 capucha:{n:'Capucha raída',cls:'penumbra',d:'Al empezar tu turno sin Sombra, ganas 2.'},
 dagaroja:{n:'Daga roja',cls:'penumbra',d:'Con 5 o más de Sombra, tus ataques infligen +2.'},
 fuelle:{n:'Fuelle de herrero',cls:'brasa',d:'Al empezar cada combate, todos los enemigos sufren 3 de Quemadura.'},
 urna:{n:'Urna de ceniza',cls:'brasa',d:'Cuando un enemigo muere ardiendo, recuperas 3 PV.'},
 ancla:{n:'Ancla oxidada',cls:'bastion',d:'Conservas hasta 6 de bloqueo entre turnos.'},
 yelmo:{n:'Yelmo de buzo',cls:'bastion',d:'La primera vez en cada combate que bajas de la mitad de tus PV, ganas 12 de bloqueo.'},
 cascabel:{n:'Cascabel de plata',cls:'lazo',d:'Cada 3 turnos, tu Eco de reserva actúa al empezar tu turno.'},
 cuaderno:{n:'Cuaderno de nombres',cls:'lazo',d:'La primera vez que nombras en cada combate, ganas 1 de energía y robas 1 carta.'},
 reloj:{n:'Reloj sin agujas',rar:2,d:'Cada 4.º turno de un combate, ganas 1 de energía.'},
 vela:{n:'Cabo de vela',rar:2,d:'Al empezar cada combate, robas 1 carta y ganas 4 de bloqueo.'},
 diente:{n:'Diente de oro',rar:2,d:'Ganas un 20 % más de Ceniza.'},
 caracola:{n:'Caracola rota',rar:2,d:'Con un tercio de tus PV o menos, empiezas cada turno con 1 de energía extra.'}
});
Object.assign(ICONOS,{
 capucha:g=>{g.poly([[8,1],[14,9],[13,15],[3,15],[2,9]],'cloak');g.e(8,10,3.2,3.6,'void');g.p(7,10,'glowV',3);g.p(9,10,'glowV',3)},
 dagaroja:g=>{g.l(3,13,11,5,'blood',3);g.l(4,13,12,5,'blood',2);g.l(12,4,13,3,'blood',3);g.l(2,10,6,14,'iron',2);g.l(2,14,4,12,'bronze',2)},
 fuelle:g=>{g.poly([[2,5],[10,3],[10,13],[2,11]],'ochre');g.l(10,7,14,8,'iron',2);g.l(10,9,14,8,'iron',1);g.p(15,6,'ember',3);g.p(15,10,'ember',2);g.l(3,8,9,8,'bronze',1)},
 urna:g=>{g.e(8,10,5,5,'ash');g.r(6,3,4,3,'ash');g.l(5,2,11,2,'iron',2);g.e(8,10,2.2,2.2,'ember');g.p(8,9,'lantern',3)},
 ancla:g=>{g.l(8,2,8,13,'iron',2);g.e(8,3,1.8,1.8,'iron');g.l(4,6,12,6,'iron',2);g.l(3,11,8,14,'iron',2);g.l(13,11,8,14,'iron',2);g.p(3,10,'iron',3);g.p(13,10,'iron',3);g.p(9,8,'ochre',2)},
 yelmo:g=>{g.e(8,8,6,6.5,'bronze');g.e(8,8,3.4,3.4,'drown');g.p(7,7,'salt',3);g.r(3,13,10,2,'bronze');g.p(2,8,'bronze',3);g.p(14,8,'bronze',3)},
 cascabel:g=>{g.e(8,9,5,5,'steel');g.l(4,9,12,9,'void',0);g.e(8,11.5,1.3,1.3,'void');g.r(7,2,2,3,'steel');g.p(6,7,'salt',3)},
 cuaderno:g=>{g.r(3,2,10,13,'ochre');g.l(4,3,4,14,'blood',2);g.l(6,5,11,5,'salt',2);g.l(6,8,11,8,'salt',1);g.l(6,11,10,11,'salt',1)},
 reloj:g=>{g.e(8,9,6,6,'bronze');g.e(8,9,4.4,4.4,'salt');g.p(8,9,'void',0);g.r(7,1,2,2,'bronze');g.p(8,5,'iron',1);g.p(12,9,'iron',1);g.p(8,13,'iron',1);g.p(4,9,'iron',1)},
 vela:g=>{g.r(6,7,4,8,'salt');g.l(5,14,10,14,'ochre',1);g.e(8,4.5,1.6,2.6,'ember');g.p(8,4,'lantern',3);g.p(9,8,'salt',3)},
 diente:g=>{g.poly([[4,3],[12,3],[12,9],[10,14],[8,10],[6,14],[4,9]],'gold');g.p(6,5,'lantern',3);g.p(7,4,'lantern',2)},
 caracola:g=>{g.e(8,9,6,5.5,'flesh');g.e(9,9,3.3,3,'salt');g.e(10,9,1.4,1.4,'flesh');g.l(3,13,7,8,'void',0);g.p(5,6,'salt',3)}
});
for(const k of['capucha','dagaroja','fuelle','urna','ancla','yelmo','cascabel','cuaderno','reloj','vela','diente','caracola'])IMGCSS.push(`.ic-r-${k}{background-image:url(${hornear(16,16,1,ICONOS[k]).toDataURL()})}`);
GPOOL[2].push({t:'rel',k:'reloj'},{t:'rel',k:'vela'});

/* ---------- hooks ---------- */
// Plegaria upgrades until the end of the fight (c.tup, read by vfn in combate.js)
(()=>{
 const base=inicioTurno;
 inicioTurno=function(){
  const ini=G.turno===0,prevB=P.block||0;
  if(ini){P.bloqNext=0;P.yelmo=0;P.cuaderno=0;for(const c of P.deck)delete c.tup}
  base.apply(this,arguments);
  if(G.pant!=='combate')return;
  let cambio=false;
  if(tiene('ancla')&&!ini&&!P.pow.baluarte&&G.despertar!=='fortaleza'&&prevB>0){P.block+=Math.min(6,prevB);cambio=true}
  if(P.bloqNext){block(P.bloqNext);P.bloqNext=0;cambio=true}
  if(P.pow.rescoldo){const q=alive().reduce((s,e)=>s+(e.st.burn||0),0);if(q){block(Math.min(P.pow.rescoldo,q));cambio=true}}
  if(tiene('capucha')&&P.shade===0){shade(2);cambio=true}
  if(G.turno===1){
   if(tiene('fuelle')){alive().forEach(e=>status(e,'burn',3));cambio=true}
   if(tiene('vela')){draw(1);block(4);cambio=true}
  }
  if(tiene('cascabel')&&G.eco2&&G.turno%3===0&&alive().length){ecoActua(G.eco2,true);cambio=true}
  if(tiene('reloj')&&G.turno%4===0){P.energy++;FX.push({k:'texto',id:'pl',t:'+1 energía'});cambio=true}
  if(tiene('caracola')&&P.hp<=P.max/3){P.energy++;cambio=true}
  if(cambio&&!SIM()){render();reproducir()}
 };
})();
(()=>{const base=accionSombra;accionSombra=async function(){
 await base.apply(this,arguments);
 if(P.pow.vigilia&&alive().length&&P.block>=3){
  const n=Math.floor(P.block/3)*P.pow.vigilia;
  for(const e of alive()){FX.push({k:'tajoSombra',id:idDe(e)});hit(e,n,NEUTRO,null)}
  chequearFases();render();reproducir();if(!SIM())await sleep(420);
 }
}})();
(()=>{const base=relevo;relevo=function(gratis){const r=base.apply(this,arguments);if(r&&P.pow.promesa&&G.pant==='combate'){draw(P.pow.promesa);if(!gratis){render();reproducir()}}return r}})();
(()=>{const base=matar;matar=function(t){const ard=!!(t&&t.st&&t.st.burn);base.apply(this,arguments);if(ard&&tiene('urna')&&P.hp>0)heal(3)}})();
(()=>{const base=hit;hit=function(t,b,de,af){if((de===undefined||de===P)&&t&&t!==P&&tiene('dagaroja')&&P.shade>=5)b+=2;return base.apply(this,[t,b,de===undefined?P:de,af])}})();
(()=>{const base=salvar;salvar=function(){base.apply(this,arguments);if(G.pant==='combate'&&tiene('yelmo')&&!P.yelmo&&P.hp>0&&P.hp<=P.max/2){P.yelmo=1;block(12);FX.push({k:'texto',id:'pl',t:'Yelmo de buzo'})}}})();
(()=>{const base=registrarNombre;registrarNombre=function(k,br,n){const r=base.apply(this,arguments);if(G&&G.pant==='combate'&&tiene('cuaderno')&&!P.cuaderno){P.cuaderno=1;P.energy++;draw(1)}return r}})();
(()=>{const base=ganarCeniza;ganarCeniza=function(n){if(tiene('diente')&&n>0)n=Math.round(n*1.2);return base.call(this,n)}})();

/* ---------- events ---------- */
const relAzar=()=>{const L=relDisponibles();return L.length?pick(L):null};
Object.assign(EVENTOS,{
 confesionario:()=>({tit:'Confesionario',t:'Un confesionario medio hundido. Desde la rejilla alguien susurra: «Cuéntame algo que no le hayas dicho a nadie».',op:[
  {t:'Confesar (olvidas una carta y recuperas 10 PV)',f:()=>{heal(10);FX.length=0;G.pant='olvidar';render()}},
  {t:'Escuchar su secreto (un recuerdo para el Archivo)',f:()=>{if(typeof visitarRuina==='function')visitarRuina();else avanzar()}},
  {t:'Correr la cortina y seguir',f:avanzar}]}),
 cofrehundido:()=>({tit:'Marea baja',t:'La marea se retira y deja a la vista un cofre envuelto en cadenas. Algo dentro golpea la tapa, despacio, como un corazón.',op:[
  {t:'Romper las cadenas (−7 PV, reliquia al azar)',dis:!relDisponibles().length||P.hp<=7,f:()=>{directo(P,7);FX.length=0;const k=relAzar();if(k){P.rel.push(k);runas([`Dentro hay <b>${REL[k].n}</b>, todavía caliente.`,REL[k].d],avanzar)}else avanzar()}},
  {t:'Dejárselo al mar (+3 Esencia)',f:()=>{P.es+=3;chequearRango(avanzar)}}]}),
 pescador:()=>({tit:'El pescador sin cara',t:'Un pescador sin cara remienda una red con hilo negro. «Por un poco de tu carne te enseño a coser tus golpes».',op:[
  {t:'Aceptar (−4 PV máx.; templas una carta)',dis:P.max<=20||!P.deck.some(c=>!c.up&&C[c.k].t!=='cur'),f:()=>{P.max-=4;P.hp=Math.min(P.hp,P.max);G.pant='templar';render()}},
  {t:'Comprarle pescado seco (25 Ceniza: +14 PV)',dis:P.ceniza<25,f:()=>{P.ceniza-=25;heal(14);FX.length=0;SND.play('moneda');runas(['Sabe a sal y a domingo.'],avanzar)}},
  {t:'Seguir de largo',f:avanzar}]}),
 tiza:()=>({tit:'Dibujos de tiza',t:'Una niña dibuja con tiza un faro en la pared, sin levantar la vista. «Me falta la luz. ¿Me prestas la tuya?»',op:[
  {t:'Prestarle tu luz (−10 PV; una carta de tu Don, templada)',dis:P.hp<=10,f:()=>{directo(P,10);FX.length=0;const L=poolCartas().filter(k=>C[k].cls);const k=pick(L.length?L:['golpe']);P.deck.push(mk(k,true));runas(['El faro de tiza se enciende un segundo. La niña sonríe sin mirarte.',`Recibes <b>${C[k].n}+</b>.`],avanzar)}},
  {t:'Dibujarle una ventana (+6 PV)',f:()=>{heal(6);FX.length=0;runas(['Dibujas una ventana torcida. «Así entra el sol», dice ella.'],avanzar)}}]}),
 trono:()=>({tit:'El trono vacío',t:'Un trono de sal, demasiado grande para cualquiera. En el asiento descansa una corona de algas secas. Huele a algo que nadie recuerda.',op:[
  {t:'Probarte la corona (+70 Ceniza y +20 ◈, pero cargas un Lastre)',f:()=>{ganarCeniza(70);darFrag(20);P.deck.push(mk('lastre'));setFlag('trono');runas(['La corona te queda grande. Alguien, muy lejos, levanta la cabeza.','<b>+70 ✦ · +20 ◈</b> · y un <b>Lastre</b> en tu mazo.'],avanzar)}},
  {t:'Arrodillarte (+6 PV máx.)',f:()=>{P.max+=6;heal(6);FX.length=0;runas(['El trono no dice nada. Pero el frío se va un poco.'],avanzar)}},
  {t:'Romper la corona',f:()=>{setFlag('trono');runas(['Las algas se deshacen en polvo. Por un momento juras oír a alguien reír.'],avanzar)}}]}),
 campanero:()=>({tit:'El campanero ciego',t:'Un campanero ciego tira de una cuerda que no lleva a ninguna parte. «Cada vez que tiro, alguien olvida algo pesado».',op:[
  {t:'Que tire por ti (quita un Lastre de tu mazo)',dis:!P.deck.some(c=>C[c.k].t==='cur'),f:()=>{const i=P.deck.findIndex(c=>C[c.k].t==='cur');P.deck.splice(i,1);runas(['Suena una campana bajo el agua. Algo deja de pesarte.'],avanzar)}},
  {t:'Tirar tú (olvidas una carta)',f:()=>{G.pant='olvidar';render()}},
  {t:'Robarle la cuerda (+40 Ceniza)',f:()=>{ganarCeniza(40);SND.play('moneda');runas(['El campanero sigue tirando del aire, sin darse cuenta.'],avanzar)}}]}),
 gemelas:()=>({tit:'Dos sombras',t:'Dos sombras idénticas discuten cuál de las dos es la tuya. Las dos tienen tu forma de encoger los hombros.',op:[
  {t:'Elegir la de la izquierda (carta de tu Don al azar)',f:()=>{const L=poolCartas().filter(k=>C[k].cls);const k=pick(L.length?L:['golpe']);P.deck.push(mk(k));runas([`La sombra se te pega a los pies. Recibes <b>${C[k].n}</b>.`],avanzar)}},
  {t:'Elegir la de la derecha (templa una carta al azar)',dis:!P.deck.some(c=>!c.up&&C[c.k].t!=='cur'),f:()=>{const c=pick(P.deck.filter(c=>!c.up&&C[c.k].t!=='cur'));c.up=true;runas([`La sombra entra en <b>${C[c.k].n}</b> y la vuelve <b>${C[c.k].n}+</b>.`],avanzar)}},
  {t:'No elegir ninguna (+15 PV)',f:()=>{heal(15);FX.length=0;runas(['Las dos se quedan discutiendo. Tú te vas más ligero.'],avanzar)}}]}),
 mercado:()=>({tit:'Mercado de recuerdos',t:'Un mercado en un muelle sin barcos. Un puesto vende «el olor de tu casa» en un frasco. Otro compra recuerdos al peso.',op:[
  {t:'Comprar el frasco (40 Ceniza: +7 PV máx.)',dis:P.ceniza<40,f:()=>{P.ceniza-=40;P.max+=7;heal(7);FX.length=0;SND.play('moneda');runas(['Pan tostado y lluvia en la ventana. <b>+7 PV máx.</b>'],avanzar)}},
  {t:'Vender un recuerdo (olvidas una carta al azar, +65 Ceniza)',dis:P.deck.length<=6,f:()=>{const L=P.deck.filter(c=>!['golpe','guardia'].includes(c.k)&&!C[c.k].story);const c=pick(L.length?L:P.deck);P.deck.splice(P.deck.indexOf(c),1);ganarCeniza(65);SND.play('moneda');runas([`Ya no recuerdas <b>${C[c.k].n}</b>. Te pagan bien por ella.`],avanzar)}},
  {t:'Solo mirar',f:avanzar}]}),
 coro:()=>({tit:'Coro de ahogados',t:'Bajo el agua, un coro de ahogados canta una canción de cuna. La conoces. No sabes de dónde.',op:[
  {t:'Cantar con ellos (recuperas la mitad de tus PV y cargas un Lastre)',f:()=>{heal(Math.ceil(P.max/2));FX.length=0;P.deck.push(mk('lastre'));runas(['Tu voz se mezcla con las suyas. Uno de ellos te sigue un rato.'],avanzar)}},
  {t:'Taparte los oídos (+2 Esencia)',f:()=>{P.es+=2;chequearRango(avanzar)}}]}),
 farito:()=>({tit:'Faro de juguete',t:'Un faro de juguete, del tamaño de tu mano, sigue girando en mitad del barro. Su luz apunta siempre hacia el mismo sitio.',op:[
  {t:'Seguir su luz (+25 ◈)',f:()=>{darFrag(25);runas(['La luz te lleva hasta una moneda azul hundida en el barro. <b>+25 ◈</b>'],avanzar)}},
  {t:'Llevártelo (+10 PV y +20 Ceniza)',f:()=>{heal(10);FX.length=0;ganarCeniza(20);runas(['Gira en tu bolsillo, haciéndote cosquillas.'],avanzar)}}]})
});
// the empty throne only shows up from zone III onward (and never twice in the same night)
(()=>{const base=crearEvento;crearEvento=function(id){const ev=base.apply(this,arguments);
 if(ev&&ev.id==='trono'&&(zonaDe(G.paso)<2||G.tronoVisto)){return conSemilla('ev2'+G.paso,()=>{const L=Object.keys(EVENTOS).filter(k=>k!=='trono'&&(!EVENTOS_SOLO_HIST.includes(k)||G.modo==='historia'));const k=pick(L);return{id:k,...EVENTOS[k]()}})}
 if(ev&&ev.id==='trono')G.tronoVisto=1;return ev}})();
