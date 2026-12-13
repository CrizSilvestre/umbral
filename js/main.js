"use strict";
/* ============ ratón y teclado ============ */
addEventListener('pointerdown',()=>SND.desbloquear(),true);
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;SND.desbloquear();
 if(b.dataset.op==='menu'){abrirOpciones();return}
 if(b.dataset.ver){verCartas(b.dataset.ver);return}
 if(!b.closest('.hand'))SND.play('click')});
addEventListener('keydown',ev=>{
 SND.desbloquear();
 if(ev.target&&(ev.target.tagName==='INPUT'||ev.target.tagName==='TEXTAREA'))return;
 const k=ev.key;
 if($('#opciones')){if(k==='Escape')cerrarOpciones();return}
 if($('#ver')){if(k==='Escape'||k==='d'||k==='D')$('#ver').remove();return}
 if($('#capitulo')){if(k===' '||k==='Enter'||k==='Escape'){ev.preventDefault();$('#capitulo').click()}return}
 if($('#evo')||$('#cutin')||$('#summon'))return;
 const t=$('#tuto.on');if(t&&k==='Enter'){ev.preventDefault();$('#tutoOk').click();return}
 if(G.pant==='escena'){if(k===' '||k==='Enter'){ev.preventDefault();avanzarEsc()}else if(k==='Escape')saltarEsc();return}
 if(G.pant==='runas'&&(k===' '||k==='Enter')){const b=$('#rnext');if(b&&!b.hidden){ev.preventDefault();b.click()}return}
 if((k==='d'||k==='D')&&G.don&&P.deck.length&&G.mapa&&G.mapa.length){verCartas('deck');return}
 if(G.pant!=='combate'){if(k==='Escape')abrirOpciones();return}
 if(k>='1'&&k<='9')jugar(+k-1);
 else if(k==='e'||k==='E')finTurno();
 else if(k==='n'||k==='N')nombrar();
 else if(k==='r'||k==='R')relevo();
 else if(k==='Escape'){if(G.sel!==null||G.modoNombrar){G.sel=null;G.modoNombrar=false;render()}else abrirOpciones()}
});
const st=document.createElement('style');st.textContent=IMGCSS.join('\n');document.head.appendChild(st);
cargarCartas6().catch(e=>console.warn('cartas6',e));cargarFondos6().catch(e=>console.warn('fondos6',e));cargarArte6().catch(e=>console.warn('arte6',e)).finally(()=>document.body.classList.remove('cargando6'));setTimeout(()=>document.body.classList.remove('cargando6'),3000);
nuevaPartida('titulo');

/* ============ modo demostración para capturas: index.html#demo=… ============ */
function metaDemo(){
 M=META0();
 Object.assign(M,{frag:420,tiradas:23,sinEpico:3,sinLeg:23,partidas:14,victorias:3,grieta:2,rel:{brujula:1,piedra:1,pulsera:1},cartas:{certero:1,barrido:1,acero:1,concentrar:1},
  ecos:{lobo:2,sirena:0,farol:0,rastrero:3,perro:1,ojo:0,cantor:1,larva:0,polilla:2,ahogado:0,centinela:0,naufrago:0},brillo:{perro:1},
  eq:{ecos:['rastrero','lobo'],rel:'piedra'},dones:{penumbra:420,brasa:130,bastion:40,lazo:0},titulos:{marcado:1,nombrador:1,lazo:1,forjado:1,nacar:1},titulo:'nombrador',
  logros:{primera:1,m_penumbra:1,sombra15:1,golpe40:1,nombre1:1,lia:1,brillo:1,evo:1},opt:{son:true,vel:1,vol:.8,texto:1,grieta:2}});
 M.total=Object.assign(M.total,{muertos:212,nombrados:16,brillos:1,eficaz:60,guardianes:5,artes:2,noches:14});
 M.historia.nombre='Ari';M.historia.ultDon='penumbra';
 for(const f of['prologo','noche1','dorian1','reina1','dorian2','lia','tejedora1'])M.historia.f[f]=1;
 for(const v of['faro1','dorian1','reina_pre','reina1','dorian2_pre','dorian2_post','tejedora_pre','lia','prologo'])M.historia.vistas[v]=1;
 for(const c of['m1','m_af','o1','o_mural'])M.historia.charla[c]=1;
 const vis={rastrero:30,larva:22,polilla:18,ojo:15,perro:20,devoto:6,ahogado:12,cantor:9,hilandera:3,centinela:4,relojero:2,hilo:5,badajo:0,reina:4,tejedora:2,campana:1,capullo:3};
 const nom={rastrero:4,perro:2,ojo:1,cantor:2,larva:1,polilla:3,ahogado:1,centinela:1};
 M.codice.vis=vis;M.codice.nom=nom;M.codice.nombres={rastrero:['Tomasa','Ciro','Marisol'],perro:['Canelo','Chispa'],ojo:['Herminia'],cantor:['Fefita','Rosendo'],larva:['Yeyo'],polilla:['Clarita','Fermín','Dulce'],ahogado:['Julián'],centinela:['Tobías']};
 M.encargos={dia:hoyStr(),lista:[{id:'nombra',prog:1},{id:'eficaz',prog:8,ok:1},{id:'relevo',prog:2}]};
}
function portada(){
 const d=document.createElement('div');d.className='portada';d.style.setProperty('--fondo',`url(${FONDOS[2]})`);
 d.innerHTML=`<h1>UMBRAL</h1><p class="p-lema">Cada monstruo fue alguien. Recuerda su nombre.</p>
  <span class="p-aura"></span><span class="spr s-polilla_b p-moth"></span>
  <span class="spr s-sombra p-som"></span><span class="spr s-jugador p-jug"></span><span class="spr s-mecha p-mecha"></span>
  <span class="spr s-rastrero_e p-cria"></span><span class="p-nom">«Tomasa»</span>
  <span class="p-tag">ROGUELIKE DE CARTAS · HISTORIA · CRIATURAS QUE SE NOMBRAN</span>`;
 document.body.appendChild(d);
}
function demoNoche(don,ecos){window.SIM=true;estadoNuevo('mapa');iniciarNoche(don,{tara:'mirada',eco:ecos[0],v:M.ecos[ecos[0]]||0,eco2:ecos[1],v2:M.ecos[ecos[1]]||0,rel:{penumbra:'linterna',brasa:'yesca',bastion:'escudo',lazo:'silbato'}[don],rangoDon:3});G.rangoDon=rangoDon(don)}
function demoCombate(q){
 const C5={
  combate:{don:'penumbra',ecos:['rastrero','lobo'],paso:6,tipo:'combate',grupo:['ahogado','cantor','perro'],mano:['eclipse','pasoumbrio','filo','sumergir','acecho','golpe']},
  arte:{don:'penumbra',ecos:['rastrero','lobo'],paso:7,tipo:'combate',grupo:['ahogado','devoto'],mano:['nocheeterna','pasoumbrio','filo','manto','golpe']},
  nombrar:{don:'penumbra',ecos:['rastrero','lobo'],paso:6,tipo:'combate',grupo:['ahogado','perro'],mano:['pasoumbrio','filo','golpe','guardia']},
  jefe:{don:'brasa',ecos:['polilla','farol'],paso:4,tipo:'guardian',grupo:['reina','polilla'],mano:['llamarada','chispa','avivar','brasas','ceniza','detonar']},
  tejedora:{don:'lazo',ecos:['lobo','sirena'],paso:9,tipo:'guardian',grupo:['tejedora','capullo'],mano:['nombrelia','lazo','pareja','ahora','cuidar']},
  alba:{don:'bastion',ecos:['centinela','rastrero'],paso:18,tipo:'alba',grupo:['alba','muneca'],mano:['nombrealba','murallafin','muro','embestida','fortaleza']},
  elite:{don:'lazo',ecos:['ahogado','perro'],paso:16,tipo:'elite',grupo:['farero','naufrago'],mano:['lazodoble','relevorapido','nudo','confianza','golpe']}
 }[q];
 if(!C5)return false;
 if(q==='alba'||q==='elite')for(const f of['campana1','fondo1','nico','farero'])M.historia.f[f]=1;
 demoNoche(C5.don,C5.ecos);
 if(C5.paso>=15){plantillaZona(3,null).forEach(p=>{G.mapa.push(p);G.zmap.push(3)})}
 G.paso=C5.paso;G.elegidos=G.mapa.slice(0,C5.paso).map(p=>p[0]);
 P.deck.push(...['desdoblar','eclipse','sumergir','acecho','hambre','alargar'].map(k=>mk(k)));
 empezarCombate(C5.tipo,C5.grupo);
 G.enemigos.forEach(e=>{e.brillante=0;e.spr=E[e.k].spr||e.k;e.n=E[e.k].n});
 const[a,b,c]=G.enemigos;
 if(q==='combate'){a.hp=11;a.st.str=1;b.block=9;c.brillante=1;c.spr='perro_b';c.n+=' ✧';P.shade=5;P.block=6}
 if(q==='arte'){a.hp=30;b.hp=20;P.shade=6;G.despertar='legion';P.maxE=4;P.energy=4}
 if(q==='nombrar'){a.hp=10;P.shade=3}
 if(q==='jefe'){a.fase=2;a.spr='reina2';a.hp=46;a.st.str=2;a.st.burn=6;a.int={n:'Llamarada',a:15};b.st.burn=3;G.despertar='hoguera'}
 if(q==='tejedora'){a.fase=2;a.spr='tejedoraG2';a.hp=30;a.int={n:'Tejer nombres',tejer:1,a:6,x:2};b.carta=mk('lazodoble');b.n='Capullo · Lazo doble';G.cartaLia=1}
 if(q==='alba'){a.fase=3;a.spr='alba3';a.af='sal';a.hp=52;a.int={n:'Lágrimas',a:7,x:2,weak:1};G.cartaAlba=1;G.despertar='fortaleza';P.block=24;P.st.thorns=3;P.maxE=4}
 if(q==='elite'){a.hp=26;a.int={n:'Tormenta',a:5,x:3};P.relevoT=0}
 P.mano=C5.mano.map(k=>mk(k,k==='filo'));P.hp=Math.round(P.max*.68);P.energy=Math.min(3,P.maxE);if(q==='arte'||q==='alba')P.energy=P.maxE;P.es=q==='combate'?18:42;P.rango=q==='combate'?1:2;
 window.SIM=false;G.pant='combate';render();
 if(q==='arte')setTimeout(()=>cutin('nocheeterna',null,true),120);
 if(q==='nombrar')setTimeout(()=>{P.energy=3;nombrar(G.enemigos[0])},300);
 return true;
}
function demo(q){
 window.DEMO=1;document.body.classList.add('demo');metaDemo();
 if(['titulo','faro','partir','codice','estado','mural','santuario'].includes(q)){if(q==='codice')G.codSel='rastrero';G.volver='faro';G.pant=q;return render()}
 if(q==='portada')return portada();
 if(q==='invocacion'){G.pant='santuario';render();return animInvocacion([{t:'eco',k:'sirena',r:4,nuevo:1},{t:'carta',k:'barrido',r:1,conv:3},{t:'rel',k:'campanilla',r:2,nuevo:1},{t:'carta',k:'vendaje',r:1,nuevo:1},{t:'eco',k:'cuervo',r:3,nuevo:1},{t:'carta',k:'punzada',r:1,nuevo:1},{t:'carta',k:'temple',r:2,nuevo:1},{t:'carta',k:'esquiva',r:1,nuevo:1},{t:'eco',k:'lobo',r:3,vinc:2},{t:'carta',k:'certero',r:1,conv:3}],true)}
 if(q==='escena'||q==='escena2'){G.pant='faro';escena(q==='escena'?'dorian2_post':'lia');const n=q==='escena'?5:2;for(let i=0;i<n;i++){if(ESC&&ESC.escribiendo)ESC.completar();avanzarEsc()}if(ESC&&ESC.escribiendo)ESC.completar();return}
 if(q==='nombre'){M.historia.nombre='';G.pant='titulo';escena('prologo');const c=$('#capitulo');if(c)c.remove();
  const i=ESC.pasos.findIndex(p=>p&&p.nombre);for(let j=0;j<i;j++){const p=ESC.pasos[j];if(p&&p.bg)ESC.bg=p.bg}pintarEsc();
  ESC.i=i-2;avanzarEsc();if(ESC.escribiendo)ESC.completar();avanzarEsc();return}
 if(q==='capitulo'){G.pant='faro';render();return tarjetaCapitulo(2,()=>{})}
 if(q==='creditos'){for(const f of['campana1','farero','alba','final1'])M.historia.f[f]=1;return creditos(()=>{},true)}
 if(q==='evo'){G.pant='faro';render();return evolucionFX('rastrero',()=>{})}
 if(demoCombate(q))return;
 demoNoche('penumbra',['rastrero','lobo']);P.rel.push('colmillo');
 P.deck.push(...['desdoblar','eclipse','sumergir','acecho','hambre','alargar'].map(k=>mk(k)));
 if(q==='mapa'){G.paso=6;G.elegidos=G.mapa.slice(0,6).map(p=>p[0]);P.hp=51;P.es=18;P.rango=1;window.SIM=false;G.pant='mapa';return render()}
 if(q==='tienda'){G.paso=8;G.elegidos=G.mapa.slice(0,8).map(p=>p[0]);G.elegidos[8]='tienda';G.dentro='tienda';P.ceniza=164;P.hp=44;P.es=34;P.rango=1;G.tienda={cartas:[{k:'desdoblar',p:76},{k:'hambre',p:74,v:1},{k:'nocturno',p:78},{k:'barrido',p:49}],rels:[{k:'colmillo',p:141},{k:'cantimplora',p:118}],quitar:60,quitado:false,vial:30,vialUsado:false};window.SIM=false;G.pant='tienda';return render()}
 if(q==='fin'){G.paso=14;P.es=48;P.rango=2;G.grieta=2;G.nuevaGrieta=true;G.fragRun=182;G.guardianes=3;G.nombradosRun=['rastrero','perro','cantor','ojo','rastrero'];G.stats={dano:2643,recibido:312,cartas:237,turnos:71,maxGolpe:58,maxSombra:16,muertos:31,nombrados:5,eficaz:44,relevos:9};G.xpRun={xp:156,antes:2,despues:3};window.SIM=false;G.finInfo={};G.pant='victoria';return render()}
 if(q==='recompensa'){G.paso=2;G.tipoCombate='elite';G.recompensa={es:10,frag:20,cz:34,opciones:['desdoblar','hambre','sumergir','nocturno'],reliquias:['colmillo','espejo','brujula'],relTomada:null,cura:0,nuevos:['perro']};P.rel=['linterna'];window.SIM=false;G.pant='recompensa';return render()}
 if(q==='despertar'){G.paso=7;P.rango=2;P.maxE=4;G.despOps={ops:DESPERTARES.penumbra.slice(),seguir:()=>{}};window.SIM=false;G.pant='despertar';return render()}
 if(q==='bajar'){G.paso=15;window.SIM=false;G.pant='bajar';return render()}
 window.SIM=false;G.pant='mapa';render();
}
if(location.hash.startsWith('#demo=')){const q=location.hash.slice(6);let ok=false;const go=()=>{if(ok)return;ok=true;demo(q)};if(typeof ART6!=='undefined'&&!ART6.listo){const t=setInterval(()=>{if(ART6.listo){clearInterval(t);go()}},50);setTimeout(go,2500)}else go()}
