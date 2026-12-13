"use strict";
/* ============ afinidades ============ */
/* ciclo: la Sal espanta a la Sombra, la Sombra se traga la Brasa, la Brasa funde el Hierro, el Hierro parte la Marea, la Marea disuelve la Sal */
const AFI={sal:{n:'Sal',c:'#e8e2cf'},sombra:{n:'Sombra',c:'#a99bff'},brasa:{n:'Brasa',c:'#f08a3a'},hierro:{n:'Hierro',c:'#9fb4c8'},marea:{n:'Marea',c:'#4d9be6'}};
const VENCE={sal:'sombra',sombra:'brasa',brasa:'hierro',hierro:'marea',marea:'sal'};
const LEMA={sal:'La sal espanta a las sombras.',sombra:'La sombra se traga la llama.',brasa:'El fuego funde el hierro.',hierro:'El hierro parte las olas.',marea:'El agua disuelve la sal.'};
const efic=(a,d)=>!a||!d?1:VENCE[a]===d?1.5:VENCE[d]===a?.75:1;
const afIcon=a=>a?`<i class="af ic-af_${a}" title="Afinidad: ${AFI[a].n}. ${LEMA[a]}"></i>`:'';

/* ============ el Don y la Tara ============ */
const DONES={
 penumbra:{n:'Penumbra',af:'sombra',c:'var(--shade)',star:1,spr:'jugador',q:'«Tu sombra ya no te sigue: te acompaña.»',d:'Acumulas Sombra (empiezas cada combate con 1). Tu sombra es un aliado: actúa al final de cada turno. Puedes guardarla, multiplicarla, consumirla o darle órdenes.',ini:['pasoumbrio','filo','manto']},
 brasa:{n:'Brasa',af:'brasa',c:'var(--ember)',spr:'jug_brasa',q:'«Algo en tu pecho no deja de arder.»',d:'Aplicas Quemadura: daño que el enemigo sufre al empezar su turno y que se va apagando.',ini:['chispa','ceniza','brasas']},
 bastion:{n:'Bastión',af:'hierro',c:'var(--iron)',spr:'jug_bastion',q:'«El golpe que no te mata te endurece.»',d:'Bloqueo enorme, Espinas que devuelven el daño y golpes hechos con tu propia defensa.',ini:['muro','represalia']},
 lazo:{n:'Lazo',af:null,c:'#f04f78',spr:'jug_lazo',q:'«Ya no peleas sin compañía.»',d:'Tus golpes toman la afinidad de tu Eco activo. Das órdenes a tus Ecos y haces Relevo para cambiar de afinidad a mitad del combate.',ini:['lazo','ahora'],bloq:'lazo'}
};
const TARAS={
 juramento:{n:'Juramento corto',d:'No puedes jugar más de 4 cartas por turno.'},
 mirada:{n:'Mirada ajena',d:'Los enemigos empiezan cada combate con 1 de Fuerza.'},
 fragil:{n:'Corazón frágil',d:'Tienes 12 PV máximos menos, pero robas 1 carta más cada turno.'}
};
const RANGOS=[{n:'Marcado',es:0},{n:'Templado',es:14},{n:'Forjado',es:50}];
/* el Despertar: al llegar a Forjado eliges uno; cada uno trae un pasivo y un Arte final */
const DESPERTARES={
 penumbra:[{k:'corona',n:'Corona de sombras',d:'Tu Sombra no se desvanece, y cada golpe de tu sombra aplica 1 de Débil.',arte:'nocheeterna'},{k:'legion',n:'Legión',d:'Al empezar tu turno ganas 1 de Sombra, y tu sombra golpea también a un segundo enemigo.',arte:'milsombras'},{k:'eclipse',n:'Eclipse interior',d:'Cada punto de Sombra que consumes te cura 1 PV (hasta 6 por turno).',arte:'agujero'}],
 brasa:[{k:'solnegro',n:'Sol negro',d:'La Quemadura que aplicas ya no se apaga.',arte:'supernova'},{k:'fenix',n:'Fénix',d:'Una vez por combate, al caer a 0 PV, renaces con el 30 % de tus PV.',arte:'alafenix'},{k:'hoguera',n:'Hoguera',d:'Toda Quemadura que aplicas es 1 mayor. Cuando muere un enemigo en llamas, su Quemadura salta a otro.',arte:'incendio'}],
 bastion:[{k:'fortaleza',n:'Fortaleza viva',d:'Tu bloqueo ya no se pierde entre turnos (hasta 40).',arte:'murallafin'},{k:'erizo',n:'Erizo',d:'Empiezas cada combate con 3 de Espinas, y cada golpe que recibes te da 1 más.',arte:'milpuas'},{k:'yunque',n:'Yunque',d:'Cada vez que ganas bloqueo, ganas 1 más.',arte:'yunque'}],
 lazo:[{k:'alma',n:'Alma gemela',d:'Tu Eco activo actúa dos veces al final de tu turno.',arte:'resonancia'},{k:'manada',n:'Manada',d:'Puedes hacer Relevo sin límite, y cada Relevo te da 4 de bloqueo.',arte:'todosjuntos'},{k:'vinculo',n:'Vínculo profundo',d:'El Vínculo de tus Ecos cuenta 2 más.',arte:'llamadafinal'}]
};
/* rango de cada Don entre partidas */
const RANGOS_DON=[{l:'E',xp:0},{l:'D',xp:60},{l:'C',xp:180},{l:'B',xp:360},{l:'A',xp:600},{l:'S',xp:900}];
const VENTAJAS=['','Empiezas con 5 PV máximos más.','Las recompensas te ofrecen 4 cartas.','Aparecen cartas avanzadas en recompensas y en el Mercader.','En el Despertar eliges entre 3.','Empiezas cada noche con una reliquia de tu Don.'];

/* ============ cartas ============ */
const C={
 golpe:{n:'Golpe',c:1,t:'atk',arte:'hoja',d:'Inflige {6}.',f:(t,v)=>hit(t,v(6))},
 guardia:{n:'Guardia',c:1,t:'skl',arte:'escudo',d:'Gana {5} de bloqueo.',f:(t,v)=>block(v(5))},
 tajo:{n:'Tajo doble',c:1,t:'atk',arte:'tajo2',d:'Inflige {4} dos veces.',f:(t,v)=>{hit(t,v(4));hit(t,v(4))}},
 respiro:{n:'Respiro',c:1,t:'skl',ex:1,arte:'corazon',d:'Recupera {6} PV. Se agota.',f:(t,v)=>heal(v(6))},
 certero:{n:'Golpe certero',c:1,t:'atk',rar:1,arte:'hoja',d:'Inflige {9}.',f:(t,v)=>hit(t,v(9))},
 esquiva:{n:'Esquiva',c:1,t:'skl',rar:1,arte:'ola',d:'Gana {8} de bloqueo.',f:(t,v)=>block(v(8))},
 concentrar:{n:'Concentrarse',c:0,t:'skl',rar:1,ex:1,arte:'estrella',d:'Roba {2} cartas. Se agota.',f:(t,v)=>draw(v(2))},
 barrido:{n:'Barrido',c:1,t:'atk',all:1,rar:1,arte:'ola',d:'Inflige {5} a todos los enemigos.',f:(t,v)=>alive().forEach(e=>hit(e,v(5)))},
 vendaje:{n:'Vendaje',c:0,t:'skl',rar:1,ex:1,arte:'corazon',d:'Recupera {4} PV. Se agota.',f:(t,v)=>heal(v(4))},
 punzada:{n:'Punzada',c:1,t:'atk',rar:1,arte:'garra',d:'Inflige {4} y aplica {2} de Vulnerable.',f:(t,v)=>{hit(t,v(4));status(t,'vul',v(2))}},
 acero:{n:'Lluvia de acero',c:2,t:'atk',all:1,rar:2,arte:'garra',d:'Inflige {5} a todos los enemigos, dos veces.',f:(t,v)=>{for(let i=0;i<2;i++)alive().forEach(e=>hit(e,v(5)))}},
 temple:{n:'Temple',c:0,t:'skl',rar:2,ex:1,arte:'estrella',d:'Gana {2} de energía. Se agota.',f:(t,v)=>{P.energy+=v(2)}},
 /* Penumbra */
 pasoumbrio:{n:'Paso umbrío',c:1,t:'skl',cls:'penumbra',arte:'doble',d:'Gana {6} de bloqueo y {2} de Sombra.',f:(t,v)=>{block(v(6));shade(v(2))}},
 filo:{n:'Filo oscuro',c:1,t:'atk',cls:'penumbra',arte:'hoja',d:'Inflige {8}. Con 3+ de Sombra, inflige {12}.',f:(t,v)=>hit(t,P.shade>=3?v(12):v(8))},
 manto:{n:'Manto',c:0,t:'skl',cls:'penumbra',arte:'luna',d:'Gana {2} de Sombra. Roba 1 carta.',f:(t,v)=>{shade(v(2));draw(1)}},
 alargar:{n:'Sombra larga',c:1,t:'skl',cls:'penumbra',arte:'luna',d:'Gana {3} de Sombra. Si tienes Reserva, gana 2 más.',f:(t,v)=>shade(v(3)+(P.reserva?2:0))},
 tajoreflejo:{n:'Tajo reflejo',c:1,t:'atk',cls:'penumbra',arte:'tajo2',d:'Inflige {3} más tu Sombra.',f:(t,v)=>hit(t,v(3)+P.shade)},
 abrazo:{n:'Abrazo umbrío',c:1,t:'skl',cls:'penumbra',arte:'mano',d:'Gana bloqueo igual a {2}× tu Sombra, sin gastarla.',f:(t,v)=>block(v(2)*P.shade)},
 eclipse:{n:'Eclipse',c:2,t:'atk',cls:'penumbra',arte:'luna',d:'Consume tu Sombra: inflige {3} por cada punto.',f:(t,v)=>{const s=consumir(P.shade);hit(t,v(3)*s)}},
 hambre:{n:'Hambre umbría',c:2,t:'atk',cls:'penumbra',arte:'garra',d:'Consume 4 de Sombra: inflige {24}. Si no puedes, inflige {8}.',f:(t,v)=>{if(P.shade>=4){consumir(4);hit(t,v(24))}else hit(t,v(8))}},
 eclipsetotal:{n:'Eclipse total',c:3,t:'atk',all:1,ex:1,cls:'penumbra',arte:'espiral',d:'Consume tu Sombra: inflige {4} por punto a TODOS. Se agota.',f:(t,v)=>{const s=consumir(P.shade);alive().forEach(e=>hit(e,v(4)*s))}},
 doblefondo:{n:'Doble fondo',c:1,t:'skl',ex:1,cls:'penumbra',arte:'doble',d:'Duplica tu Sombra y gana {1} más. Se agota.',f:(t,v)=>shade(P.shade+v(1))},
 sumergir:{n:'Sumergir',c:1,t:'skl',cls:'penumbra',arte:'espiral',d:'Gana {6} de bloqueo. Guarda tu Sombra en Reserva: vuelve con +50 % el próximo turno.',f:(t,v)=>{block(v(6));if(P.shade){P.reserva+=P.shade;P.shade=0;FX.push({k:'reserva'})}}},
 conjunto:{n:'Golpe conjunto',c:1,t:'atk',cls:'penumbra',arte:'doble',d:'Inflige {5}. Tu sombra ataca ya al mismo objetivo, sin gastarse.',f:(t,v)=>{hit(t,v(5));if(P.shade&&t.hp>0){FX.push({k:'tajoSombra',id:idDe(t)});hit(t,dmgSombra(),NEUTRO,'sombra')}}},
 acecho:{n:'Mandato: Acecha',c:1,t:'skl',cls:'penumbra',arte:'ojo',d:'Este turno tu sombra golpea a TODOS los enemigos. +{1} Sombra.',f:(t,v)=>{P.sMode='acecho';shade(v(1))}},
 cubrir:{n:'Mandato: Cubre',c:0,t:'skl',cls:'penumbra',arte:'escudo',d:'Este turno tu sombra no ataca: te da bloqueo igual al doble de tu Sombra. +{1} Sombra.',f:(t,v)=>{P.sMode='cubrir';shade(v(1))}},
 silueta:{n:'Silueta fija',c:1,t:'pow',cls:'penumbra',arte:'mano',d:'Poder: tu Sombra deja de desvanecerse.',f:()=>{P.pow.silueta=1}},
 noche:{n:'Noche cerrada',c:2,t:'pow',cls:'penumbra',arte:'luna',d:'Poder: al empezar cada turno, gana {2} de Sombra.',f:(t,v)=>{P.pow.noche=(P.pow.noche||0)+v(2)}},
 desdoblar:{n:'Desdoblarse',c:2,t:'pow',cls:'penumbra',arte:'doble',d:'Poder: tu sombra actúa dos veces al final de cada turno.',f:()=>{P.pow.desdoblar=1}},
 /* Brasa */
 chispa:{n:'Chispa',c:0,t:'atk',cls:'brasa',arte:'llama',d:'Inflige {2} y aplica {2} de Quemadura.',f:(t,v)=>{hit(t,v(2));status(t,'burn',v(2))}},
 llamarada:{n:'Llamarada',c:2,t:'atk',all:1,cls:'brasa',arte:'llamas',d:'Inflige {8} a todos los enemigos.',f:(t,v)=>alive().forEach(e=>hit(e,v(8)))},
 ceniza:{n:'Velo de ceniza',c:1,t:'skl',cls:'brasa',arte:'ola',d:'Gana {6} de bloqueo. Todos los enemigos: {2} de Quemadura.',f:(t,v)=>{block(v(6));alive().forEach(e=>status(e,'burn',v(2)))}},
 avivar:{n:'Avivar',c:1,t:'skl',tg:1,cls:'brasa',arte:'llama',d:'Duplica la Quemadura del objetivo.',f:t=>status(t,'burn',t.st.burn||0)},
 horno:{n:'Horno interior',c:1,t:'pow',cls:'brasa',arte:'llamas',d:'Poder: la Quemadura deja de apagarse.',f:()=>{P.pow.horno=1}},
 brasas:{n:'Brasas',c:1,t:'atk',cls:'brasa',arte:'garra',d:'Inflige {5}. Si el objetivo arde, inflige {5} otra vez.',f:(t,v)=>{const ard=t.st.burn;hit(t,v(5));if(ard)hit(t,v(5))}},
 detonar:{n:'Detonar',c:2,t:'atk',cls:'brasa',arte:'estrella',d:'Inflige {2}× la Quemadura del objetivo.',f:(t,v)=>hit(t,v(2)*(t.st.burn||0))},
 fogata:{n:'Fogata',c:1,t:'skl',cls:'brasa',arte:'llama',d:'Gana {8} de bloqueo. Todos los enemigos: {1} de Quemadura.',f:(t,v)=>{block(v(8));alive().forEach(e=>status(e,'burn',v(1)))}},
 /* Bastión */
 muro:{n:'Muro',c:1,t:'skl',cls:'bastion',arte:'muro',d:'Gana {9} de bloqueo.',f:(t,v)=>block(v(9))},
 represalia:{n:'Represalia',c:1,t:'atk',cls:'bastion',arte:'espinas',d:'Inflige {5}. Gana {1} de Espinas.',f:(t,v)=>{hit(t,v(5));status(P,'thorns',v(1))}},
 embestida:{n:'Embestida',c:1,t:'atk',cls:'bastion',arte:'escudo',d:'Inflige daño igual a tu bloqueo. Pierdes la mitad de tu bloqueo.',f:t=>{hit(t,P.block);P.block=Math.floor(P.block/2)}},
 aguante:{n:'Aguante',c:2,t:'skl',cls:'bastion',arte:'muro',d:'Gana {14} de bloqueo. Roba 1 carta.',f:(t,v)=>{block(v(14));draw(1)}},
 baluarte:{n:'Baluarte',c:2,t:'pow',cls:'bastion',arte:'escudo',d:'Poder: tu bloqueo ya no se pierde entre turnos.',f:()=>{P.pow.baluarte=1}},
 espolon:{n:'Espolón',c:0,t:'atk',cls:'bastion',arte:'espinas',d:'Inflige {3}. Gana {3} de bloqueo.',f:(t,v)=>{hit(t,v(3));block(v(3))}},
 fortaleza:{n:'Fortaleza',c:2,t:'skl',cls:'bastion',arte:'muro',d:'Gana {10} de bloqueo y {2} de Espinas.',f:(t,v)=>{block(v(10));status(P,'thorns',v(2))}},
 /* avanzadas (rango B del Don) */
 nocturno:{n:'Nocturno',c:1,t:'atk',cls:'penumbra',av:1,arte:'luna',d:'Inflige {5}. Gana tanta Sombra como daño no bloqueado (máx. 5).',f:(t,v)=>shade(Math.min(5,hit(t,v(5))))},
 alumbral:{n:'Paso al umbral',c:0,t:'skl',cls:'penumbra',av:1,ex:1,arte:'espiral',d:'Gana {3} de Sombra y 1 de energía. Se agota.',f:(t,v)=>{shade(v(3));P.energy++}},
 sombrafiel:{n:'Sombra fiel',c:2,t:'pow',cls:'penumbra',av:1,arte:'doble',d:'Poder: cada vez que juegas un ataque, ganas 1 de Sombra.',f:()=>{P.pow.sombrafiel=1}},
 cenizas:{n:'Lluvia de cenizas',c:1,t:'skl',cls:'brasa',av:1,arte:'llamas',d:'Todos los enemigos: {3} de Quemadura.',f:(t,v)=>alive().forEach(e=>status(e,'burn',v(3)))},
 forja:{n:'Forja',c:1,t:'atk',cls:'brasa',av:1,arte:'llama',d:'Inflige {8}. Si el objetivo ardía, ganas 1 de energía.',f:(t,v)=>{const a=t.st.burn;hit(t,v(8));if(a)P.energy++}},
 pira:{n:'Pira',c:2,t:'pow',cls:'brasa',av:1,arte:'llamas',d:'Poder: al empezar tu turno, todos los enemigos sufren {1} de Quemadura.',f:(t,v)=>{P.pow.pira=(P.pow.pira||0)+v(1)}},
 ariete:{n:'Ariete',c:2,t:'atk',cls:'bastion',av:1,arte:'escudo',d:'Inflige tu bloqueo más {6}. Conservas el bloqueo.',f:(t,v)=>hit(t,P.block+v(6))},
 atrincherar:{n:'Atrincherarse',c:1,t:'skl',cls:'bastion',av:1,ex:1,arte:'muro',d:'Duplica tu bloqueo. Se agota.',f:()=>block(P.block)},
 contra:{n:'Contragolpe',c:1,t:'skl',cls:'bastion',av:1,arte:'espinas',d:'Gana {6} de bloqueo y {1} de Espinas.',f:(t,v)=>{block(v(6));status(P,'thorns',v(1))}},
 /* Lazo */
 lazo:{n:'Lazo',c:1,t:'atk',cls:'lazo',arte:'lazo',d:'Inflige {6}. La próxima acción de tu Eco inflige {3} más.',f:(t,v)=>{hit(t,v(6));P.ecoNext=(P.ecoNext||0)+v(3)}},
 ahora:{n:'¡Ahora!',c:1,t:'skl',cls:'lazo',arte:'estrella',d:'Tu Eco activo actúa ahora.',f:()=>ecoActua(G.eco,true)},
 relevorapido:{n:'Relevo rápido',c:0,t:'skl',cls:'lazo',arte:'doble',d:'Haz Relevo aunque ya lo hayas hecho. Roba 1 carta.',f:()=>{relevo(true);draw(1)}},
 confianza:{n:'Confianza',c:1,t:'skl',cls:'lazo',arte:'mano',d:'Gana {6} de bloqueo. Tus Ecos infligen {2} más durante el combate.',f:(t,v)=>{block(v(6));P.ecoBonus+=v(2)}},
 pareja:{n:'Golpe en pareja',c:1,t:'atk',cls:'lazo',arte:'doble',d:'Inflige {5}. Tu Eco activo golpea al mismo objetivo por {5}.',f:(t,v)=>{hit(t,v(5));if(G.eco&&t.hp>0)ecoGolpe(G.eco,t,v(5))}},
 cuidar:{n:'Cuidar',c:1,t:'skl',cls:'lazo',arte:'escudo',d:'Gana {8} de bloqueo. Si hiciste Relevo este turno, roba 1 carta.',f:(t,v)=>{block(v(8));if(P.relevoT)draw(1)}},
 llamada:{n:'Llamada',c:1,t:'skl',cls:'lazo',arte:'ola',d:'Tu Eco de reserva actúa ahora, sin entrar. Roba 1 carta.',f:()=>{if(G.eco2)ecoActua(G.eco2,true);draw(1)}},
 sincronia:{n:'Sincronía',c:2,t:'pow',cls:'lazo',arte:'espiral',d:'Poder: tu Eco activo también actúa al empezar tu turno.',f:()=>{P.pow.sincronia=1}},
 nudo:{n:'Nudo corredizo',c:1,t:'skl',tg:1,cls:'lazo',arte:'cadena',d:'Aplica {2} de Vulnerable y 1 de Débil.',f:(t,v)=>{status(t,'vul',v(2));status(t,'weak',1)}},
 nombrever:{n:'Nombre verdadero',c:0,t:'skl',cls:'lazo',arte:'ojo',d:'Este turno, Nombrar no cuesta energía. Roba 1 carta.',f:()=>{P.nombrar0=1;draw(1)}},
 lazodoble:{n:'Lazo doble',c:2,t:'atk',cls:'lazo',arte:'tajo2',d:'Inflige {7} dos veces. Si ya nombraste a alguien en este combate, {10} dos veces.',f:(t,v)=>{const n=G.nombCombate?v(10):v(7);hit(t,n);hit(t,n)}},
 manada:{n:'Manada',c:2,t:'atk',all:1,cls:'lazo',arte:'garra',d:'Inflige {5} a todos, más 2 por cada criatura nombrada en esta noche (hasta +20).',f:(t,v)=>{const n=v(5)+Math.min(20,2*G.nombradosRun.length);alive().forEach(e=>hit(e,n))}},
 instinto:{n:'Instinto',c:1,t:'pow',cls:'lazo',arte:'ojo',d:'Poder: la primera vez que haces Relevo cada turno, ganas 1 de energía.',f:()=>{P.pow.instinto=1}},
 grito:{n:'Grito de guerra',c:1,t:'skl',cls:'lazo',av:1,arte:'estrella',d:'Tus Ecos infligen {3} más durante el combate. Roba 1 carta.',f:(t,v)=>{P.ecoBonus+=v(3);draw(1)}},
 resonar:{n:'Resonar',c:2,t:'skl',cls:'lazo',av:1,arte:'espiral',d:'Tus dos Ecos actúan ahora.',f:()=>{ecoActua(G.eco,true);if(G.eco2)ecoActua(G.eco2,true)}},
 fe:{n:'Fe ciega',c:0,t:'skl',cls:'lazo',av:1,ex:1,arte:'luna',d:'Gana 2 de energía y tu Eco activo actúa ahora. Se agota.',f:()=>{P.energy+=2;ecoActua(G.eco,true)}},
 /* Artes finales (llegan con el Despertar) */
 nocheeterna:{n:'Noche eterna',c:3,t:'atk',cls:'penumbra',ult:1,ex:1,arte:'luna',d:'Gana {8} de Sombra. Tu sombra ataca 3 veces ahora. Se agota.',f:(t,v)=>{shade(v(8));for(let i=0;i<3;i++){const o=objetivoSombra();if(!o)break;FX.push({k:'tajoSombra',id:idDe(o)});hit(o,dmgSombra(),NEUTRO,'sombra')}}},
 milsombras:{n:'Mil sombras',c:3,t:'atk',all:1,cls:'penumbra',ult:1,ex:1,arte:'espiral',d:'Inflige {2} veces tu Sombra a TODOS los enemigos, sin gastarla. Se agota.',f:(t,v)=>{const n=P.shade*v(2);alive().forEach(e=>hit(e,n))}},
 agujero:{n:'Agujero negro',c:2,t:'atk',cls:'penumbra',ult:1,ex:1,arte:'espiral',d:'Consume toda tu Sombra: inflige {6} por punto. Se agota.',f:(t,v)=>{const s=consumir(P.shade);hit(t,v(6)*s)}},
 supernova:{n:'Supernova',c:3,t:'atk',all:1,cls:'brasa',ult:1,ex:1,arte:'estrella',d:'Inflige {18} a TODOS y duplica su Quemadura. Se agota.',f:(t,v)=>alive().forEach(e=>{hit(e,v(18));if(e.hp>0&&e.st.burn)status(e,'burn',e.st.burn)})},
 alafenix:{n:'Ala de fénix',c:2,t:'atk',cls:'brasa',ult:1,ex:1,arte:'llamas',d:'Inflige {14}. Recupera tantos PV como Quemadura tengan los enemigos. Se agota.',f:(t,v)=>{hit(t,v(14));heal(alive().reduce((s,e)=>s+(e.st.burn||0),0))}},
 incendio:{n:'Incendio',c:2,t:'skl',cls:'brasa',ult:1,ex:1,arte:'llamas',d:'Todos los enemigos: {7} de Quemadura. Se agota.',f:(t,v)=>alive().forEach(e=>status(e,'burn',v(7)))},
 murallafin:{n:'Muralla del fin',c:3,t:'atk',all:1,cls:'bastion',ult:1,ex:1,arte:'muro',d:'Gana {25} de bloqueo. Inflige tu bloqueo a TODOS. Se agota.',f:(t,v)=>{block(v(25));const b=P.block;alive().forEach(e=>hit(e,b))}},
 milpuas:{n:'Mil púas',c:2,t:'atk',cls:'bastion',ult:1,ex:1,arte:'espinas',d:'Gana {5} de Espinas. Inflige tus Espinas por 3. Se agota.',f:(t,v)=>{status(P,'thorns',v(5));hit(t,(P.st.thorns||0)*3)}},
 yunque:{n:'Golpe del yunque',c:2,t:'atk',cls:'bastion',ult:1,ex:1,arte:'escudo',d:'Inflige {22}. El objetivo pierde su próxima acción. Se agota.',f:(t,v)=>{hit(t,v(22));if(t.hp>0)t.st.aturdido=1}},
 resonancia:{n:'Resonancia',c:3,t:'skl',cls:'lazo',ult:1,ex:1,arte:'espiral',d:'Tus dos Ecos actúan dos veces ahora. Se agota.',f:()=>{for(let i=0;i<2;i++){ecoActua(G.eco,true);if(G.eco2)ecoActua(G.eco2,true)}}},
 todosjuntos:{n:'¡Todos juntos!',c:3,t:'atk',all:1,cls:'lazo',ult:1,ex:1,arte:'garra',d:'Inflige {6} a TODOS, más 3 por cada criatura nombrada esta noche. Se agota.',f:(t,v)=>{const n=v(6)+3*G.nombradosRun.length;alive().forEach(e=>hit(e,n))}},
 llamadafinal:{n:'Llamada final',c:2,t:'atk',cls:'lazo',ult:1,ex:1,arte:'ola',d:'Cada criatura que nombraste esta noche golpea por {6} a un enemigo al azar (hasta 10). Se agota.',f:(t,v)=>{for(const k of G.nombradosRun.slice(0,10)){const o=alive();if(!o.length)break;const e=pick(o);FX.push({k:'ecoAtk',id:idDe(e)});hit(e,v(6)+P.ecoBonus,NEUTRO,ECOS[k]?ECOS[k].af:null)}}},
 /* cartas de la historia */
 nombrelia:{n:'Lía',c:0,t:'skl',tg:1,story:1,ex:1,arte:'lazo',d:'Dile su nombre.',f:t=>historiaNombre(t,'lia')},
 nombrealba:{n:'Alba',c:0,t:'skl',tg:1,story:1,ex:1,arte:'estrella',d:'Dile su nombre.',f:t=>historiaNombre(t,'alba')},
 /* maldición */
 lastre:{n:'Lastre',c:9,t:'cur',arte:'cadena',d:'No se puede jugar. Solo ocupa sitio en tu mano.',f:()=>{}}
};
const TIPO={atk:'ATAQUE',skl:'TÉCNICA',pow:'PODER',cur:'MALDICIÓN'};
const colorDe=k=>C[k].t==='cur'?'#d0473c':C[k].story?'#fbff86':C[k].ult?'var(--r4)':C[k].cls?DONES[C[k].cls].c:C[k].rar===2?'var(--r2)':C[k].rar?'var(--r1)':'var(--gold)';
const RAMPCLS={penumbra:'glowV',brasa:'ember',bastion:'iron',lazo:'rosa'};
for(const[k,d]of Object.entries(C)){const R=d.t==='cur'?'blood':d.story?'lantern':d.ult?'gold':d.cls?RAMPCLS[d.cls]:d.rar===2?'iris':'steel';IMGCSS.push(`.a-${k}{background-image:url(${hornear(28,13,1,g=>MOTIVO[d.arte](g,R)).toDataURL()})}`)}
const mk=(k,up)=>({k,id:++uid,up:!!up});

/* ============ reliquias, ecos y gacha ============ */
const REL={
 linterna:{n:'Linterna apagada',cls:'penumbra',d:'Empiezas cada combate con 3 de Sombra.'},
 espejo:{n:'Espejo negro',cls:'penumbra',d:'La primera vez que consumes Sombra cada turno, recuperas la mitad.'},
 colmillo:{n:'Colmillo de penumbra',cls:'penumbra',d:'Cada golpe de tu sombra inflige +3.'},
 yesca:{n:'Yesca eterna',cls:'brasa',d:'Toda Quemadura que aplicas es 1 mayor.'},
 brasero:{n:'Brasero portátil',cls:'brasa',d:'Al empezar tu turno, aplica 2 de Quemadura a un enemigo al azar.'},
 escudo:{n:'Escudo abollado',cls:'bastion',d:'Empiezas cada combate con 10 de bloqueo.'},
 erizo:{n:'Erizo de hierro',cls:'bastion',d:'Empiezas cada combate con 3 de Espinas.'},
 brujula:{n:'Brújula sin norte',rar:2,d:'Robas 2 cartas extra en el primer turno de cada combate.'},
 cantimplora:{n:'Cantimplora vieja',rar:2,d:'Al ganar un combate, recuperas 5 PV.'},
 piedra:{n:'Piedra de afilar',rar:2,d:'El primer ataque de cada combate inflige el doble.'},
 campanilla:{n:'Campanilla rota',rar:2,d:'Al empezar cada combate, todos los enemigos sufren 1 de Vulnerable.'},
 silbato:{n:'Silbato de hueso',cls:'lazo',d:'Al empezar cada combate, tu Eco activo actúa.'},
 collar:{n:'Collar de cuerda',cls:'lazo',d:'Cada Relevo te da 3 de bloqueo.'},
 pulsera:{n:'Pulsera roja',esp:1,d:'Regalo de Lía. Tus Ecos infligen 2 más.'},
 farolillo:{n:'Farolillo del Faro',esp:1,d:'Regalo de Ofelia: un trocito de la luz del Faro. Las hogueras te curan 8 PV más.'}
};
for(const k of Object.keys(REL))IMGCSS.push(`.ic-r-${k}{background-image:url(${hornear(16,16,1,ICONOS[k]).toDataURL()})}`);
const ECOS={
 lobo:{n:'Lobo de bruma',evo:'Lobo de luna',r:3,af:'sombra',d:(v,E)=>`Al final de tu turno, muerde por ${5+v+(E?2:0)} al enemigo con menos PV${E?' y le aplica 1 de Vulnerable':''}.`},
 monje:{n:'Monje de sal',evo:'Abad de sal',r:3,af:'sal',d:(v,E)=>`Cada 2 turnos, te cura ${4+v+(E?3:0)} PV.`},
 farol:{n:'Niña del farol',evo:'La farolera',r:3,af:'brasa',d:(v,E)=>`Al final de tu turno, te da ${2+v+(E?2:0)} de bloqueo y 1 de Sombra (con otros Dones, 2 de bloqueo más).`},
 cuervo:{n:'Cuervo de hollín',evo:'Cuervo de tres ojos',r:3,af:'sombra',d:(v,E)=>`Cada ${E?2:3} turnos, al empezar robas ${1+(v>=3?1:0)} carta${v>=3?'s':''} y ganas 1 de energía.`},
 sirena:{n:'Sirena de ceniza',evo:'Sirena del fondo',r:4,af:'marea',d:(v,E)=>`Al final de tu turno, inflige ${3+v} a todos los enemigos y ${E?2:1} de Quemadura.`},
 guardian:{n:'Guardián sin nombre',evo:'Guardián con nombre',r:4,af:'hierro',d:(v,E)=>`Al final de tu turno, te da ${4+v+(E?2:0)} de bloqueo. Una vez por combate te salva de un golpe mortal, aunque esté en reserva.`},
 /* criaturas a las que devolviste el nombre */
 rastrero:{n:'Rastrero',evo:'Rastrero de cal',r:'c',af:'sal',d:(v,E)=>`Al final de tu turno, te da ${3+v+(E?1:0)} de bloqueo.${E?' Empiezas cada combate con 2 de Espinas.':''}`},
 larva:{n:'Larva de ceniza',evo:'Crisálida de brasa',r:'c',af:'brasa',d:(v,E)=>`Al final de tu turno, muerde por ${2+v} al enemigo con más PV y le aplica ${E?2:1} de Quemadura.`},
 polilla:{n:'Polilla de ceniza',evo:'Polilla farolera',r:'c',af:'brasa',d:(v,E)=>`Al final de tu turno, inflige ${2+Math.floor(v/2)} y 1 de Débil a ${E?'todos los enemigos':'un enemigo al azar'}.`},
 ojo:{n:'Ojo errante',evo:'Ojo que no duerme',r:'c',af:'sombra',d:(v,E)=>`Al empezar tu turno, aplica ${E?2:1} de Vulnerable al enemigo con más PV; al final, le inflige ${2+v}.`},
 perro:{n:'Perro de humo',evo:'Lebrel de humo',r:'c',af:'sombra',d:(v,E)=>`Al final de tu turno, muerde ${E?3:2} veces por ${2+Math.floor(v/2)} al enemigo con menos PV.`},
 devoto:{n:'Devoto sin rostro',evo:'Devoto con rostro',r:'c',af:'sombra',d:(v,E)=>`Cada 2 turnos, te cura ${3+v+(E?1:0)} PV${E?' y te quita Débil y Vulnerable':''}.`},
 ahogado:{n:'Ahogado',evo:'Ahogado que respira',r:'c',af:'marea',d:(v,E)=>`Al final de tu turno, golpea por ${2+v} al enemigo con más PV, ${E?2:1} más fuerte cada vez durante el combate.`},
 cantor:{n:'Cantor de sal',evo:'Coro de sal',r:'c',af:'sal',d:(v,E)=>`Cada ${E?2:3} turnos, al empezar te da 1 de Fuerza y ${2+v} de bloqueo.`},
 hilandera:{n:'Hilandera',evo:'Hilandera de plata',r:'c',af:'sal',elite:1,d:(v,E)=>`Al final de tu turno, inflige ${2+Math.floor(v/2)+(E?1:0)} a todos los enemigos y 1 de Débil al más fuerte.`},
 centinela:{n:'Centinela hueco',evo:'Centinela despierto',r:'c',af:'hierro',elite:1,d:(v,E)=>`Al final de tu turno, te da ${2+v+(E?1:0)} de bloqueo. Cada ${E?2:3} turnos, martillea por ${10+v} al enemigo con más PV.`},
 relojero:{n:'Relojero hueco',evo:'Relojero exacto',r:'c',af:'hierro',elite:1,d:(v,E)=>`Cada 3 turnos, «¡La hora!»: ${(E?16:12)+2*v} al enemigo con más PV${E?', y 1 de energía extra el turno siguiente':''}.`},
 naufrago:{n:'Náufrago',evo:'Capitán náufrago',r:'c',af:'marea',d:(v,E)=>`Al final de tu turno, golpea por ${5+v} al enemigo con más PV${E?' y le aplica 1 de Débil':''}.`},
 gaviota:{n:'Gaviota de hueso',evo:'Gaviota de nácar',r:'c',af:'sal',d:(v,E)=>`Cada 2 turnos, al empezar robas 1 carta y ganas ${1+v+(E?3:0)} de bloqueo.`},
 muneca:{n:'Muñeca de trapo',evo:'Muñeca que sonríe',r:'c',af:'sombra',d:(v,E)=>`Al final de tu turno, te da ${2+Math.floor(v/2)} de bloqueo. La primera vez en cada combate que bajas del 35 % de PV, te cura ${(E?12:8)+2*v}.`},
 /* the Wanderer who joins you */
 aurelio:{n:'Sir Aurelio',evo:'Sir Aurelio, el Farol',r:3,af:'hierro',flip:1,d:(v,E)=>`Al final de tu turno, te da ${3+v} de bloqueo. Cada ${E?2:3} turnos, carga con su farol: ${8+v} al enemigo con más PV y 1 de Débil.`}
};
const nombreEco=(k,v)=>v>=3?ECOS[k].evo:ECOS[k].n;
const sprEco=(k,v,br)=>k+(br?(v>=3?'_be':'_b'):(v>=3?'_e':''));
const colEco=k=>!ECOS[k]||ECOS[k].r==='c'?'var(--cria)':ECOS[k].r===4?'var(--r4)':'var(--r3)';
/* species that are not Ecos (the Farero) also march in the true ending's parade: they face right like the named creatures */
const flipEco=k=>!ECOS[k]||ECOS[k].r==='c'||!!ECOS[k].flip;
const RAREZA={1:{n:'Común',c:'var(--r1)',p:60},2:{n:'Raro',c:'var(--r2)',p:28},3:{n:'Épico',c:'var(--r3)',p:10},4:{n:'Legendario',c:'var(--r4)',p:2}};
const GPOOL={
 1:['certero','esquiva','concentrar','barrido','vendaje','punzada'].map(k=>({t:'carta',k})),
 2:[...['brujula','cantimplora','piedra','campanilla'].map(k=>({t:'rel',k})),...['acero','temple'].map(k=>({t:'carta',k}))],
 3:['lobo','monje','farol','cuervo'].map(k=>({t:'eco',k})),
 4:['sirena','guardian'].map(k=>({t:'eco',k}))
};
const COSTO=16,PITY_E=10,PITY_L=60;
const META_KEY='umbral.meta.v1';
const META0=()=>({frag:160,tiradas:0,sinEpico:0,sinLeg:0,ecos:{},rel:{},cartas:{},eq:{ecos:[],rel:null},partidas:0,victorias:0,opt:{son:true,vel:1,vol:.8,texto:1,grieta:0},grieta:0,logros:{},total:{muertos:0,nombrados:0,brillos:0,eficaz:0,guardianes:0,artes:0,noches:0},
 historia:{nombre:'',f:{},vistas:{},ult:null,charla:{}},codice:{vis:{},nom:{},nombres:{}},brillo:{},dones:{},titulos:{marcado:1},titulo:'marcado',encargos:{dia:'',lista:[]},rec:{sinfin:{},diaria:{},travesia:{}},archivo:{},errantes:{},version:6});
let M=META0();
function cargarMeta(){try{const s=localStorage.getItem(META_KEY);if(s){const d=META0();M=Object.assign(d,JSON.parse(s));const z=META0();
 for(const k of['opt','total','historia','codice','encargos','rec'])M[k]=Object.assign(z[k],M[k]||{});M.archivo=M.archivo||{};M.errantes=M.errantes||{};
 for(const k of['f','vistas','charla'])M.historia[k]=M.historia[k]||{};for(const k of['vis','nom','nombres'])M.codice[k]=M.codice[k]||{};
 M.logros=M.logros||{};M.brillo=M.brillo||{};M.dones=M.dones||{};M.titulos=Object.assign({marcado:1},M.titulos||{});
 M.eq=M.eq||{};if(!Array.isArray(M.eq.ecos))M.eq.ecos=M.eq.eco?[M.eq.eco]:[];delete M.eq.eco;M.eq.ecos=M.eq.ecos.filter(k=>ECOS[k]&&M.ecos[k]!=null).slice(0,2);
 M.version=6}}catch(e){console.warn('meta',e)}}
function guardarMeta(){if(SIM()||window.DEMO)return;try{localStorage.setItem(META_KEY,JSON.stringify(M))}catch(e){}}
cargarMeta();
function darFrag(n){if(SIM()||!n)return;n=Math.round(n*(1+.2*(G.grieta||0)));M.frag+=n;G.fragRun=(G.fragRun||0)+n;guardarMeta()}
function tirada(){
 M.tiradas++;M.sinEpico++;M.sinLeg++;
 let r;
 if(M.sinLeg>=PITY_L)r=4;
 else{const x=Math.random()*100;r=x<2?4:x<12?3:x<40?2:1;if(r<3&&M.sinEpico>=PITY_E)r=Math.random()<2/12?4:3}
 if(r===4){M.sinLeg=0;M.sinEpico=0}else if(r===3)M.sinEpico=0;
 const it={...pick(GPOOL[r]),r};
 if(it.t==='eco'){if(M.ecos[it.k]==null){M.ecos[it.k]=0;it.nuevo=1}else if(M.ecos[it.k]<5){M.ecos[it.k]++;it.vinc=M.ecos[it.k]}else{M.frag+=10;it.conv=10}}
 else{const bag=it.t==='rel'?M.rel:M.cartas;if(bag[it.k]){M.frag+=3;it.conv=3}else{bag[it.k]=1;it.nuevo=1}}
 return it;
}

/* ============ enemigos ============ */
const E={
 rastrero:{n:'Rastrero',af:'sal',hp:[25,29],moves:[{n:'Mordida',a:7},{n:'Ácido',a:5,weak:1},{n:'Caparazón',b:7,a:4}]},
 polilla:{n:'Polilla de ceniza',af:'brasa',hp:[15,18],mini:1,moves:[{n:'Polvo',a:3,weak:1},{n:'Aleteo',a:4,x:2}]},
 devoto:{n:'Devoto sin rostro',af:'sombra',hp:[30,34],moves:[{n:'Beber sombra',drain:3,b:6,a:4},{n:'Plegaria',a:10},{n:'Azote',a:5,x:2}]},
 relojero:{n:'Relojero hueco',af:'hierro',hp:[76,76],elite:1,ia:'reloj',moves:[{n:'Tic',a:6,x:2},{n:'Tac',b:14,str:1},{n:'¡La hora!',a:22}]},
 larva:{n:'Larva de ceniza',af:'brasa',hp:[14,17],mini:1,moves:[{n:'Mordiscos',a:3,x:2},{n:'Arder',str:2},{n:'Mordiscos',a:4,x:2}]},
 ojo:{n:'Ojo errante',af:'sombra',hp:[21,24],moves:[{n:'Mirada',vul:2},{n:'Rayo',a:12},{n:'Parpadeo',a:6,b:6}]},
 perro:{n:'Perro de humo',af:'sombra',hp:[19,22],moves:[{n:'Dentelladas',a:3,x:3},{n:'Acecho',b:6,str:1},{n:'Dentelladas',a:3,x:3}]},
 ahogado:{n:'Ahogado',af:'marea',hp:[33,37],crece:1,moves:[{n:'Zarpazo',a:8},{n:'Abrazo frío',a:5,b:8},{n:'Arrastre',a:5,x:2}]},
 cantor:{n:'Cantor de sal',af:'sal',hp:[22,25],ia:'cantor',moves:[{n:'Himno',buff:{str:2}},{n:'Coro de sal',buff:{b:9}},{n:'Grito',a:7,weak:1}]},
 centinela:{n:'Centinela hueco',af:'hierro',hp:[62,62],elite:1,espinas:2,moves:[{n:'Muralla',b:12,a:7},{n:'Martillo',a:17},{n:'Templar',str:2,b:8}]},
 hilandera:{n:'Hilandera',af:'sal',hp:[70,70],elite:1,ia:'hilandera',moves:[{n:'Enredar',a:8,weak:2},{n:'Picadura',a:6,x:2,vul:1},{n:'Tejer',summon:'hilo',b:10}]},
 hilo:{n:'Capullo de hilo',af:'sal',hp:[11,13],mini:1,moves:[{n:'Hebra',a:4,weak:1},{n:'Hebra',a:5}]},
 badajo:{n:'Badajo',af:'hierro',hp:[14,16],mini:1,moves:[{n:'Golpe sordo',a:6},{n:'Eco',a:3,x:2}]},
 campana:{n:'La Campana Ahogada',af:'hierro',hp:[195,195],boss:1,ia:'campana',titulo:'El corazón del Campanario'},
 reina:{n:'Reina Farola',af:'brasa',hp:[92,92],boss:1,guard:1,ia:'reina',titulo:'Guardiana de la Orilla gris'},
 tejedora:{n:'La Tejedora',af:'sal',hp:[120,120],boss:1,guard:1,ia:'tejedora',spr:'tejedoraG',titulo:'Guardiana de la Ciudad anegada'},
 capullo:{n:'Capullo',af:'sal',hp:[10,12],mini:1,ia:'capullo',moves:[{n:'Apretar',b:4}]},
 dorian:{n:'Dorian Vasco',af:'hierro',hp:[80,80],elite:1,rival:1,ia:'dorian',moves:[{n:'Cadenazo',a:10,weak:1},{n:'Tirón',a:5,x:2},{n:'¡A por él!',buff:{str:2},b:8},{n:'Látigo de hierro',a:15}]},
 perroC:{n:'Perro encadenado',af:'sombra',hp:[26,28],base:'perro',spr:'perroC',moves:[{n:'Dentelladas',a:4,x:3},{n:'Tirar de la cadena',b:6,str:1}]},
 naufrago:{n:'Náufrago',af:'marea',hp:[38,42],moves:[{n:'Remo',a:10},{n:'Ola negra',a:6,weak:1},{n:'Aferrarse',b:10,a:5}]},
 gaviota:{n:'Gaviota de hueso',af:'sal',hp:[17,20],mini:1,moves:[{n:'Picotazo',a:4,x:2},{n:'Graznido',vul:1,a:4}]},
 muneca:{n:'Muñeca de trapo',af:'sombra',hp:[29,32],moves:[{n:'Arropar',buff:{b:8}},{n:'Pellizco',a:8},{n:'Nana',weak:1,a:5}]},
 farero:{n:'El Farero',af:'marea',hp:[118,118],elite:1,ia:'farero',moves:[{n:'Linterna',a:9,vul:1},{n:'Ancla',a:21},{n:'¡Tripulación!',summon:'naufrago',b:12},{n:'Tormenta',a:5,x:3}]},
 alba:{n:'Alba',af:'marea',hp:[340,340],boss:1,ia:'alba',titulo:'La Durmiente'}
};
const POOL=[
 [[['rastrero'],['ojo'],['larva','larva'],['perro'],['polilla','polilla']],[['rastrero','larva'],['ojo','perro'],['perro','larva'],['rastrero','ojo'],['polilla','rastrero'],['polilla','larva','larva']]],
 [[['ahogado','larva'],['cantor','rastrero'],['perro','perro'],['ojo','ahogado'],['devoto','polilla']],[['ahogado','cantor'],['perro','ojo','larva'],['cantor','rastrero','perro'],['ahogado','perro'],['devoto','perro'],['devoto','cantor']]],
 [[['ahogado','cantor','larva'],['ahogado','ahogado'],['cantor','perro','ojo'],['devoto','ahogado'],['devoto','devoto']],[['ahogado','cantor','devoto'],['ahogado','ahogado','polilla'],['cantor','cantor','ojo']]],
 [[['naufrago'],['gaviota','gaviota'],['muneca','gaviota'],['naufrago','gaviota']],[['naufrago','muneca'],['naufrago','naufrago'],['muneca','muneca','gaviota']]]
];
const ELITES=[['centinela'],['hilandera','relojero'],['centinela','relojero'],['farero']];
const GUARDIANES=['reina','tejedora','campana','alba'];
const NODO={combate:'Combate',elite:'Élite',descanso:'Hoguera',evento:'Misterio',tienda:'Mercader',guardian:'Guardián',jefe:'La Campana',alba:'Alba',historia:'Historia',cofre:'Cofre',ruina:'Ruina',errante:'Errante'};
const zonaDe=p=>G&&G.zmap&&G.zmap.length?G.zmap[Math.max(0,Math.min(p,G.zmap.length-1))]:p<5?0:p<10?1:2;


/* ============ el Códice: quién fue cada criatura ============ */
const CRIA={
 rastrero:{lore:'Gente que se quedó dormida esperando: en una sala de espera, en una parada de guagua, en una fila que no avanzaba. Esperaron tanto que la sal les creció en la espalda como un caparazón.',nombres:['Tomasa','Benito','Rufina','Ciro','Marisol','Evaristo','Leocadia','Pancho']},
 larva:{lore:'Niños que se durmieron con la luz encendida para no tener miedo. La luz se les quedó dentro, y ahora muerden para que nadie se la apague.',nombres:['Tito','Lupe','Yeyo','Chuchi','Bebo','Mimí','Toñito','Nena']},
 polilla:{lore:'Quienes no podían dejar de mirar algo que brillaba: una pantalla, una vela, un escaparate. Aquí siguen dando vueltas alrededor de cualquier luz.',nombres:['Celia','Ramón','Clarita','Fermín','Dulce','Adelita','Nando']},
 ojo:{lore:'Vigilantes nocturnos, porteros, madres que no dormían hasta que el último volvía a casa. Pasaron tantas noches en vela que de ellos solo quedó la mirada.',nombres:['Don Eusebio','Herminia','Cosme','Petronila','Marcial','Altagracia']},
 perro:{lore:'No todos fueron personas. Algunos eran perros que esperaban en la puerta a alguien que no volvió. Salieron a buscarlo y se perdieron por el camino.',nombres:['Canelo','Bobi','Chispa','Lucero','Pelusa','Tobi','Manchas']},
 devoto:{lore:'Rezaban tanto por los demás que se olvidaron de pedir nada para sí. Perdieron la cara, pero no la costumbre de cuidar.',nombres:['Sor Inés','Fray Lino','Doña Mercedes','Anselmo','Caridad','Remedios']},
 ahogado:{lore:'Pescadores y bañistas que el mar no devolvió. Todavía buscan la orilla, y abrazan lo primero que encuentran.',nombres:['Julián','Cholo','Bartolo','Yolanda','Wilfredo','Amparo']},
 cantor:{lore:'Coristas de iglesia, cantantes de colmado, una niña que cantaba en la ducha. La sal les selló la boca, pero la canción se escapa por las grietas.',nombres:['Fefita','Rosendo','Calixto','Mireya','Toño','Nereida']},
 naufrago:{lore:'La tripulación del barco que salió a buscar al farero. Siguen remando hacia un faro que hace años que no alumbra.',nombres:['Lalo','Ángel','Ulises','Pin','Rosa la timonel','Cundo']},
 gaviota:{lore:'Las gaviotas que seguían a los barcos del puerto. Cuando el último se hundió, siguieron dando vueltas sobre el agua hasta quedarse en los huesos.',nombres:['Blanquita','Pico','Nube','Espuma','Chillona']},
 muneca:{lore:'Los juguetes de una niña que se durmió hace mucho. Alguien los quiso tanto que no quisieron irse del sueño.',nombres:['Rosaura','Pepa','Señorita Botón','Trapito','Marieta']},
 hilandera:{lore:'Costureras que cosían de noche para pagar el alquiler. Sus hilos atrapan a quien pasa, como si quisieran remendarlo.',nombres:['Doña Clotilde','Eulalia','Teresita','Visitación']},
 centinela:{lore:'Guardias, soldados, padres que se quedaron en la puerta para que nada malo entrara. El primero de todos se llamaba Tobías, y alguien en el Faro todavía lo espera.',nombres:['Capitán Ruiz','Sargento Gil','Don Augusto','Fabián'],primero:'Tobías'},
 relojero:{lore:'Los que vivían pendientes de la hora: el que siempre llegaba tarde y la que nunca llegaba tarde. Se volvieron reloj para no perder ni un segundo más.',nombres:['Maese Ignacio','Severino','Clemente','Doña Puntual']},
 farero:{noEco:1,lore:'Tomás, el farero. Salió al mar en plena tormenta; dijo que iba a buscar un barco perdido. No volvió. Su hija lo esperó despierta hasta que se quedó dormida.',nombres:['Tomás']},
 hilo:{no:1,lore:'Hebras sueltas de la Hilandera. No recuerdan nada porque nunca fueron nadie.'},
 capullo:{no:1,lore:'Capullos de la Tejedora. Dentro guardan lo que te quita: una carta, un recuerdo, un nombre.'},
 badajo:{no:1,lore:'Los badajos sueltos de la Campana. Golpean por costumbre.'},
 reina:{no:1,jefe:1,lore:'Reina Farola. La vieja lámpara del faro se quedó encendida dentro del sueño, y todas las polillas del Umbral son sus hijas.'},
 tejedora:{no:1,jefe:1,lore:'Lía Vasco se durmió tejiendo una bufanda para su hermano. Ahora teje el Umbral entero para que nadie más se pierda… o para que nadie salga.'},
 campana:{no:1,jefe:1,lore:'La campana del barco del farero. Cada vez que suena, llama a alguien para hacerle compañía a la niña que duerme.'},
 alba:{no:1,jefe:1,lore:'Alba, la hija del farero. Lleva tanto tiempo dormida que el Umbral entero es su sueño.'}
};
const ORDEN_CODICE=['rastrero','larva','polilla','ojo','perro','devoto','ahogado','cantor','naufrago','gaviota','muneca','hilandera','centinela','relojero','farero','hilo','capullo','badajo','reina','tejedora','campana','alba'];
const ESPECIES_ECO=ORDEN_CODICE.filter(k=>CRIA[k]&&!CRIA[k].no&&!CRIA[k].noEco);
function nombreDe(k){const c=CRIA[k];if(!c||!c.nombres)return '';if(c.primero&&!(M.codice.nom[k]>0))return c.primero;return pick(c.nombres)}
const sprCria=k=>E[k]?(E[k].spr||k):k;

/* ============ el mapa de cada noche ============ */
function plantillaZona(zi,pend){
 const P2=(a,n)=>shuffle(a.slice()).slice(0,n);
 if(zi===3)return[['combate'],pend?['historia']:P2(['combate','evento','combate'],2),['elite'],['descanso','tienda'],['alba']];
 const L=[];
 L.push(zi===0?['combate']:P2(['combate','evento'],2));
 L.push(P2(zi===0?['combate','evento','tienda']:['combate','evento','tienda','elite'],2));
 L.push(P2(['elite','combate','evento'],2).sort((a,b)=>(b==='elite')-(a==='elite')));
 L.push(['descanso',pick(['tienda','evento','tienda'])]);
 L.push([zi===2?'jefe':'guardian']);
 if(pend)L[zi===0?2:1]=['historia'];
 return L;
}
/* ============ v6: map with lanes (paths that split and join) ============
 G.mapa[i] = node types of step i (1 to 3 lanes) · G.enl[i][k] = nodes of step i+1 reachable from node k.
 G.elegI[i] = index chosen at step i. */
const NODO_PESO=(zi,i,modo)=>({combate:40,evento:20,elite:zi===0&&i<2?0:(zi===0?9:13),tienda:i<1?0:8,cofre:i<1?0:5,ruina:6,errante:zi===0&&i<1?0:4,descanso:i<2?0:8});
function sorteoPeso(w){const t=Object.values(w).reduce((a,b)=>a+b,0);let x=azar()*t;for(const[k,v]of Object.entries(w)){x-=v;if(x<0)return k}return 'combate'}
function pasosZona(zi,pend,modo){
 const finT=zi>=3?(modo==='historia'?'alba':'guardian'):zi===2?'jefe':'guardian';
 const n=zi>=3?5:6,pasos=[];
 const unico={cofre:0,errante:0,tienda:0,descanso:0};
 for(let i=0;i<n-2;i++){
  const lanes=i===0&&zi===0?2:3,paso=[];
  for(let j=0;j<lanes;j++){
   let t=i===0?(j===1&&zi>0?'evento':'combate'):sorteoPeso(NODO_PESO(zi,i,modo));
   if(unico[t]!=null){if(unico[t]>=(t==='tienda'?2:1))t='combate';unico[t]=(unico[t]||0)+1}
   paso.push(t);
  }
  pasos.push(paso);
 }
 // at least one élite after the first zone, and never two in the same column
 if(zi>0&&!pasos.some(p=>p.includes('elite'))){const p=pasos[2]||pasos[1];p[rnd(p.length)]='elite'}
 for(const p of pasos){const e=p.filter(t=>t==='elite').length;if(e>1)p[p.lastIndexOf('elite')]='combate'}
 pasos.push(zi>=3?['descanso','tienda']:shuffle(['descanso',pick(['tienda','descanso','evento','tienda'])]));
 pasos.push([finT]);
 if(zi>=3&&modo==='historia')pasos[2]=['elite','elite'];
 if(pend)pasos[zi===0?2:1]=['historia'];
 return pasos;
}
/* links between two columns with no crossings: every node goes to its nearest lane and, sometimes, to a neighbour */
function enlazar(a,b){
 if(a===1)return[[...Array(b).keys()]];
 if(b===1)return Array.from({length:a},()=>[0]);
 const pos=(j,n)=>n>1?j/(n-1):.5,res=Array.from({length:a},()=>[]),aristas=[];
 const cruza=(j,k)=>aristas.some(([x,y])=>(x<j&&y>k)||(x>j&&y<k));
 for(let j=0;j<a;j++){const k=Math.round(pos(j,a)*(b-1));res[j].push(k);aristas.push([j,k])}
 for(let k=0;k<b;k++)if(!aristas.some(e=>e[1]===k)){let best=0,bd=9;for(let j=0;j<a;j++){const d=Math.abs(pos(j,a)-pos(k,b));if(d<bd&&!cruza(j,k)){bd=d;best=j}}res[best].push(k);aristas.push([best,k])}
 for(let j=0;j<a;j++){if(azar()<.5){const k0=res[j][0],k=k0+(azar()<.5?-1:1);if(k>=0&&k<b&&!res[j].includes(k)&&!cruza(j,k)){res[j].push(k);aristas.push([j,k])}}}
 return res.map(r=>[...new Set(r)].sort((x,y)=>x-y));
}
function anexarZona(zi,pend,modo){
 const pasos=pasosZona(zi,pend,modo),ini=G.mapa.length;
 pasos.forEach((p,i)=>{if(p[0]==='historia')G.hist[G.mapa.length]=pend;G.mapa.push(p);G.zmap.push(zi)});
 if(ini>0)G.enl[ini-1]=enlazar(G.mapa[ini-1].length,G.mapa[ini].length);
 for(let i=ini;i<G.mapa.length-1;i++)G.enl[i]=enlazar(G.mapa[i].length,G.mapa[i+1].length);
 G.enl[G.mapa.length-1]=[];
}
function generarMapa(hp,modo='historia',zonas=3){
 const g0={mapa:G.mapa,zmap:G.zmap,hist:G.hist,enl:G.enl};
 G.mapa=[];G.zmap=[];G.hist={};G.enl=[];
 for(let zi=0;zi<zonas;zi++)anexarZona(zi,hp?hp(zi):null,modo);
 const r={m:G.mapa,z:G.zmap,h:G.hist,e:G.enl};Object.assign(G,g0);return r;
}
const alcanzables=()=>{const i=G.paso;if(!G.mapa[i])return[];if(i===0||!G.enl||!G.enl[i-1]||G.elegI==null||G.elegI[i-1]==null)return G.mapa[i].map((_,k)=>k);return G.enl[i-1][G.elegI[i-1]]||G.mapa[i].map((_,k)=>k)};

/* ============ encargos diarios y títulos ============ */
const ENCARGOS={
 nombra:{n:'Nombra a 2 criaturas',meta:2,r:30},
 eficaz:{n:'Asesta 8 golpes eficaces',meta:8,r:25},
 relevo:{n:'Haz 4 Relevos',meta:4,r:20},
 carta:{n:'Juega 60 cartas',meta:60,r:20},
 golpe25:{n:'Inflige 25 o más de un solo golpe',meta:1,r:20},
 guardian:{n:'Vence a un Guardián',meta:1,r:40},
 elite:{n:'Vence a 2 élites',meta:2,r:30},
 ecoact:{n:'Tus Ecos actúan 15 veces',meta:15,r:20},
 noche:{n:'Termina una noche, ganes o pierdas',meta:1,r:15}
};
const TITULOS={
 marcado:{n:'Marcado',d:'Llevas la marca.'},
 nombrador:{n:'Quien nombra',d:'Nombra a 10 criaturas.'},
 codice:{n:'Memoria del Umbral',d:'Nombra a todas las especies que pueden ser Eco.'},
 nacar:{n:'Ojo de nácar',d:'Nombra a una criatura brillante.'},
 forjado:{n:'Forjado',d:'Despierta tu Don en una noche.'},
 lazo:{n:'Lazo rojo',d:'Libera a Lía.'},
 campanero:{n:'Rompecampanas',d:'Vence a la Campana.'},
 despierto:{n:'Quien despertó',d:'Llega al final de la historia.'},
 alba:{n:'Amanecer',d:'Devuélvele su nombre a Alba.'},
 leyenda:{n:'Leyenda',d:'Lleva un Don al rango S.'},
 insomne:{n:'Insomne',d:'Gana una noche sin descansar en ninguna hoguera.'}
};
