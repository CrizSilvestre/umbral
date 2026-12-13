"use strict";
/* ============ runas ============ */
function runas(lineas,luego){
 if(SIM())return luego();
 const R={lineas,luego,prev:G.pant==='runas'&&G.runas?G.runas.prev:G.pant,anim:true};
 G.runas=R;G.pant='runas';render();R.anim=false;
 const box=$('#rbox'),btn=$('#rnext'),vivo=()=>G.runas===R&&box===$('#rbox');
 (async()=>{for(const l of lineas){if(!vivo())return;const div=document.createElement('div');div.className='rl';box.appendChild(div);
  const plain=l.replace(/<[^>]+>/g,'');for(let k=1;k<=plain.length;k++){if(!vivo())return;div.textContent=plain.slice(0,k);await sleep(12)}div.innerHTML=l;await sleep(200)}if(vivo()){btn.hidden=false;btn.focus()}})();
}
/* si algo redibuja a mitad de la animación, se muestra el texto completo y el botón */
PANT.runas=a=>{const R=G.runas;if(!R){G.pant='mapa';return render()}
 a.innerHTML=`<div class="scr center"><div class="runa" style="width:100%"><div id="rbox">${R.anim?'':R.lineas.map(l=>`<div class="rl">${l}</div>`).join('')}</div><div class="row" style="margin-top:16px"><button class="btn" id="rnext" ${R.anim?'hidden':''}>Continuar</button></div></div></div>`;
 $('#rnext').onclick=()=>{if(G.runas!==R)return;G.runas=null;G.pant=R.prev;R.luego()};
};

/* ============ piezas ============ */
const KW=[['Sombra','Tu sombra golpea al final de tu turno con daño igual a tu Sombra más 1, y pierde 1 punto cada turno.'],['Reserva','Sombra guardada: vuelve con +50 % al empezar tu próximo turno.'],['Quemadura','Pierde esos PV al empezar su turno; luego baja 1.'],['Vulnerable','Recibe 50 % más de daño.'],['Débil','Inflige 25 % menos de daño.'],['Espinas','Quien te golpea recibe ese daño.'],['bloqueo','Absorbe daño hasta tu próximo turno.'],['Se agota','Solo se juega una vez por combate.'],['Poder','Efecto permanente hasta el final del combate.'],['Mandato','Cambia lo que hace tu sombra este turno.'],['Fuerza','Suma daño a cada golpe.'],['energía','Lo que cuestan las cartas; se recarga cada turno.'],['Eco','Tus compañeros: el activo actúa solo al final de tu turno.'],['Relevo','Cambia tu Eco activo por el de reserva (tecla R).'],['Nombrar','Devuelve su nombre a una criatura débil: se une a ti como Eco.'],['Arte final','El golpe definitivo de tu Don despierto.']];
function kwHTML(k){const d=C[k];if(d.story)return '';const txt=d.d+(d.t==='pow'?' Poder':'')+(d.n.startsWith('Mandato')?' Mandato':'')+(d.ult?' Arte final':'');const L=KW.filter(([w])=>new RegExp(w,'i').test(txt));return L.length?`<span class="kw">${L.map(([w,x])=>`<b>${w[0].toUpperCase()+w.slice(1)}:</b> ${x}`).join('<br>')}</span>`:''}
function descCarta(k,up){return C[k].d.replace(/\{(\d+)\}/g,(_,n)=>up?`<b class="upn">${Math.ceil(n*1.4)}</b>`:n)}
function cartaHTML(k,{up=false,extra='',attrs='',tag='button'}={}){const d=C[k];const tipo=d.story?'NOMBRE':d.ult?'ARTE FINAL':d.av?TIPO[d.t]+' ✦':TIPO[d.t];
 const met=typeof metalDe==='function'?metalDe(k):'base';
 const dc=descCarta(k,up),dl=dc.replace(/<[^>]+>/g,'').length,lg=dl>104?' larga2':dl>78?' larga':'';
 return `<${tag} class="card t-${d.t}${d.rar?' r'+d.rar:''}${d.ult?' ult':''}${d.story?' story':''}${up?' up':''} m-${met} ${extra}" style="--c:${colorDe(k)}" data-k="${k}" data-m="${d.arte||''}" ${attrs}><span class="cost">${d.t==='cur'?'–':d.c}</span><span class="cn">${d.n}${up?'+':''}</span><span class="art"><i class="a-${k}"></i></span><span class="tipo">${tipo}</span><span class="cd${lg}">${dc}</span>${met!=='base'?`<span class="sello s-${met}"></span>`:''}${kwHTML(k)}</${tag}>`}
function barra(u){return `<div class="bar hp"><i style="width:${Math.max(0,u.hp/u.max*100)}%"></i><span>${Math.max(0,u.hp)}/${u.max}</span></div>`}
const NST={burn:'Quemadura',str:'Fuerza',weak:'Débil',vul:'Vulnerable',thorns:'Espinas',aturdido:'Aturdido'};
const DST={burn:'Pierde PV al empezar su turno; se apaga 1 cada vez.',str:'Suma daño a cada golpe.',weak:'Inflige 25 % menos.',vul:'Recibe 50 % más.',thorns:'Devuelve daño a quien le golpea.',aturdido:'Pierde su próxima acción.'};
function estados(u,esJ){const s=[];for(const[k,v]of Object.entries(u.st))if(v)s.push(`<span class="st ${k}" title="${DST[k]||''}">${NST[k]||k}${k==='aturdido'?'':' '+v}</span>`);if(u.block)s.unshift(`<span class="st blk" title="Bloqueo: absorbe daño hasta tu próximo turno">⛨ ${u.block}</span>`);
 if(esJ){if(P.reserva)s.push(`<span class="st shade" title="Vuelve con +50 % al empezar tu turno">Reserva ${P.reserva}</span>`);for(const k in P.pow)s.push(`<span class="st shade" title="${C[k]?C[k].d.replace(/[{}]/g,''):''}">${C[k]?C[k].n:k}</span>`);
  if(G.despertar){const d=DESPERTARES[G.don].find(x=>x.k===G.despertar);if(d)s.push(`<span class="st desp" title="${d.d}">✦ ${d.n}</span>`)}}
 return `<div class="sts">${s.join('')}</div>`}
function intencion(e){const m=e.int;if(!m)return '<div class="intent"></div>';if(e.st.aturdido)return '<div class="intent"><span class="it deb">✶ Aturdido</span></div>';const p=[];
 if(m.a){let d=m.a+(e.st.str||0);if(e.st.weak)d=Math.floor(d*.75);if(P.st.vul)d=Math.floor(d*1.5);p.push(`<span class="it atk">⚔ ${d}${m.x?'×'+m.x:''}</span>`)}
 if(m.b)p.push(`<span class="it def">⛨ ${m.b}</span>`);
 if(m.drain&&P.shade)p.push(`<span class="it deb" title="Te roba hasta ${m.drain} de Sombra y la convierte en bloqueo">☾ Roba Sombra</span>`);
 if(m.str||(m.buff&&m.buff.str))p.push(`<span class="it buf">▲ Fuerza</span>`);
 if(m.buff&&m.buff.b)p.push(`<span class="it def">⛨ aliados</span>`);
 if(m.weak||m.vul)p.push(`<span class="it deb">✶ Maldición</span>`);
 if(m.summon)p.push(`<span class="it sum">✚ Convoca</span>`);
 if(m.envolver)p.push(`<span class="it deb" title="Envuelve ${m.envolver>1?'cartas':'una carta'} de tu mazo en un capullo. Rompe el capullo para recuperarla.">❖ Envolver</span>`);
 if(m.tejer)p.push(`<span class="it buf" title="Se cura 4 por cada capullo">✚ Tejer</span>`);
 if(m.resaca)p.push(`<span class="it deb" title="La marea se lleva todo tu bloqueo y la mitad de tus Espinas antes de golpear">≋ Resaca</span>`);
 return `<div class="intent">${p.join('')}<span class="mv">${m.n}</span></div>`}
function intSombra(){if(!P.shade)return '';const d=dmgSombra(),x=P.pow.desdoblar?'×2':'';if(P.sMode==='cubrir')return `<div class="sint">⛨ ${P.shade*2}${x}</div>`;if(P.sMode==='acecho')return `<div class="sint">⚔ ${d}${x} a todos</div>`;return `<div class="sint">⚔ ${d}${x}</div>`}
const sprDe=e=>e.k+(e.br?(evoE(e)?'_be':'_b'):(evoE(e)?'_e':''));
function hud(){const r=RANGOS[P.rango],sig=RANGOS[P.rango+1];
 return `<div class="hud"><span class="rank">${r.n}</span><span class="tag">${esc(nombreJ())} · <b style="color:${DONES[G.don].c}">${DONES[G.don].n}</b> <span class="rl-don">${RANGOS_DON[G.rangoDon||0].l}</span> · Tara: <span title="${TARAS[G.tara].d}" style="cursor:help;text-decoration:underline dotted">${TARAS[G.tara].n}</span></span><span class="rels">${P.rel.map(k=>`<i class="ic ic-r-${k}" title="${REL[k].n}: ${REL[k].d}"></i>`).join('')}</span><span class="grow"></span><span class="tag">Esencia ${P.es}${sig?' / '+sig.es:''}</span><span class="cen" title="Ceniza: moneda de esta noche. Se gasta con el Mercader.">✦ ${P.ceniza}</span><span class="frag" title="Esquirlas: se guardan entre noches para el Santuario">◈ ${M.frag}</span><span class="tag">PV</span>${barra(P)}${G.pant==='combate'?`<span class="orbs" title="Energía: ${P.energy}/${P.maxE}">${Array.from({length:Math.max(P.maxE,P.energy)},(_,i)=>`<span class="orb ${i<P.energy?'':'off'}"></span>`).join('')}</span>`:''}<button class="chip" data-ver="deck" title="Ver tu mazo (tecla D)">Mazo ${P.deck.length}</button><button class="chip" data-op="menu" title="Opciones (Esc)">⚙</button></div>`}
function fondoZona(z){$('#app').style.setProperty('--fondo',`url(${FONDOS[Math.min(3,z)]})`)}
function ambDe(){const s=G.pant;
 if(['titulo','faro','partir','mural','estado','codice','creditos'].includes(s))return 6;if(s==='santuario')return 5;if(s==='escena')return ambEsc();
 if(!G.don||s==='derrota'||s==='victoria')return 3;const z=zonaDe(G.paso);if(z>=3)return 7;if(s==='combate'&&(esGuardian(G.tipoCombate)||G.tipoCombate==='rival'))return 4;return z}
function render(){
 if(SIM())return;
 if(G.pant!=='escena')SND.ambiente(ambDe());
 const a=$('#app');a.classList.toggle('targeting',G.sel!==null||!!G.modoNombrar);a.dataset.pant=G.pant;
 if(render.ult!==G.pant){cambioPantalla(render.ult,G.pant);render.ult=G.pant}
 const f=PANT[G.pant];if(f)f(a);
}
/* al cambiar de pantalla: el tutorial de la anterior se da por leído y los comentarios no tapan los menús */
const MENUS=['titulo','faro','partir','codice','estado','mural','santuario','escena','creditos','victoria','derrota'];
function cambioPantalla(de,a){
 const t=$('#tuto.on');if(t&&t.dataset.pant&&t.dataset.pant!==a){t.classList.remove('on');TUTOQ.shift();setTimeout(mostrarTuto,240)}
 const b=$('#bark.on');if(b&&MENUS.includes(a)&&!(a==='faro'&&de==='escena'))b.classList.remove('on');
}

/* ============ mapa ============ */
PANT.mapa=a=>{const z=zonaDe(G.paso);fondoZona(Math.min(3,z));
 const vu=G.vu&&G.vu[G.paso]||0,pasosV=G.mapa.map((_,i)=>i).filter(i=>(G.vu?G.vu[i]||0:0)===vu);
 const zonas=[...new Set(pasosV.map(i=>G.zmap[i]))],al=alcanzables(),eI=G.elegI||[];
 const nombreNodo=(t,zi)=>t==='guardian'?E[typeof guardianDe==='function'?guardianDe(zi,vu):GUARDIANES[Math.min(3,zi)]].n:t==='historia'?'¡Historia!':NODO[t]||t;
 const fila=(n,k)=>n===1?2:n===2?(k?3:1):k+1;
 a.innerHTML=hud()+`<div class="scr center mapa6"><p class="sub px" style="color:var(--gold)">${G.modo==='sinfin'?`Noche sin fin · vuelta ${vu+1}`:'El camino de esta noche'}${G.corrientes&&G.corrientes.length?` <span class="corr">${G.corrientes.map(c=>`<b title="${CORRIENTES[c].d}">${CORRIENTES[c].n}</b>`).join('')}</span>`:''}</p><div class="map6">${zonas.map(zi=>{
  const idx=pasosV.filter(i=>G.zmap[i]===zi);const cur=idx.includes(G.paso),pas=idx[idx.length-1]<G.paso;
  return `<section class="zona6 ${cur?'cur':''} ${pas?'pasada':''}" style="--zf:url(${FONDOS[Math.min(3,zi)]})"><header>${ZONAS[Math.min(3,zi)]||''}</header><div class="cols6" style="--n:${idx.length}">${idx.map(i=>`<div class="col6">${G.mapa[i].map((t,k)=>{
   const est=i<G.paso?(eI[i]===k?'elegido':'pasado'):i===G.paso?(eI[i]===k&&G.dentro?'dentro':al.includes(k)&&!G.dentro?'alcanzable':'bloq'):'futuro';
   const nm=nombreNodo(t,zi),activo=i===G.paso&&(est==='alcanzable'||est==='dentro');
   return `<button class="nodo6 t-${t} ${est}" style="grid-row:${fila(G.mapa[i].length,k)}" data-p="${i}" data-k="${k}" ${activo?`data-i="${k}"`:'disabled'} title="${nm}"><i class="ic ic-${t==='guardian'||t==='alba'?'jefe':t}"></i><span>${nm}</span></button>`}).join('')}</div>`).join('')}</div><svg class="enl6" aria-hidden="true"></svg></section>`}).join('')}</div>
 <p class="hint">Mazo: ${P.deck.length} cartas${G.eco?` · Ecos: ${[G.eco,G.eco2].filter(Boolean).map(e=>nombreEco(e.k,vEco(e))).join(' y ')}`:''}${G.despertar?' · Don despierto':''}${G.grieta?` · Grieta ${G.grieta}`:''}${G.semilla&&G.modo==='travesia'?` · semilla ${esc(G.semilla)}`:''} · se guarda en cada paso</p></div>`;
 a.querySelectorAll('.nodo6[data-i]').forEach(b=>b.onclick=()=>elegirNodo(+b.dataset.i));
 requestAnimationFrame(()=>lineasMapa(a));
};
function lineasMapa(a){
 const eI=G.elegI||[],al=alcanzables();
 a.querySelectorAll('.zona6').forEach(sec=>{
  const svg=sec.querySelector('.enl6');if(!svg)return;const R=sec.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);
  const pos={};sec.querySelectorAll('.nodo6').forEach(b=>{const r=b.querySelector('.ic').getBoundingClientRect();pos[b.dataset.p+'-'+b.dataset.k]=[r.left+r.width/2-R.left,r.top+r.height/2-R.top]});
  let html='';
  for(const key in pos){const[i,k]=key.split('-').map(Number);const L=G.enl&&G.enl[i]&&G.enl[i][k];if(!L)continue;
   for(const j of L){const q=pos[(i+1)+'-'+j];if(!q)continue;const p=pos[key];
    const tom=eI[i]===k&&eI[i+1]===j&&i+1<=G.paso,sig=i===G.paso-1&&eI[i]===k&&al.includes(j),fut=i>=G.paso;
    html+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" class="${tom?'tom':sig?'sig':fut?'fut':'vie'}"/>`}}
  svg.innerHTML=html;
 });
}
addEventListener('resize',()=>{if(G&&G.pant==='mapa')lineasMapa($('#app'))});

/* ============ combate ============ */
function ecoHTML(e,id){if(!e||!ECOS[e.k])return '';const D=ECOS[e.k],E2=evoE(e);
 return `<div class="unit u-eco r${D.r}${id==='eco2'?' res':''}${flipEco(e.k)?' flip':''}${e.br?' br':''}" id="${id}" title="${nombreEco(e.k,vEco(e))} (${AFI[D.af].n}): ${D.d(vEco(e),E2)}${id==='eco2'?' · En reserva: haz Relevo para que pelee.':''}"><div class="spr s-${sprDe(e)}"></div><span class="nm">${afIcon(D.af)}${nombreEco(e.k,vEco(e))}${e.br?' ✧':''}</span></div>`}
PANT.combate=a=>{
 fondoZona(zonaDe(G.paso));
 const now=performance.now(),vis=G.enemigos.filter(e=>e.hp>0||now-(e.tMuerte||0)<(e.nombrado?1400:800));
 const afJ=afJugador(),hayNom=alive().some(puedeNombrar);
 const sombra=G.don==='penumbra'?`<div class="sombra" id="sh" style="opacity:${P.shade?Math.min(1,.45+P.shade*.08):.14}">${intSombra()}<div class="spr s-sombra"></div></div>`:'';
 const relevoB=G.eco2?`<button class="chip relevo" id="relevo" ${(P.relevoT&&G.despertar!=='manada')||G.ocupado?'disabled':''} title="Cambia tu Eco activo (tecla R). Gratis una vez por turno.">⇄ Relevo</button>`:'';
 a.innerHTML=hud()+`<div class="scr"><div class="stage"><canvas class="luz"></canvas><canvas class="brillo"></canvas><div class="niebla"></div><div class="motas"></div>
  <div class="lado"><div class="ecos">${ecoHTML(G.eco2,'eco2')}${ecoHTML(G.eco,'eco')}${relevoB}</div><div class="unit u-pl" id="pl">${sombra}<div class="spr s-${sprJug()}"></div><span class="nm">${afIcon(afJ)}${esc(nombreJ())}</span>${barra(P)}${estados(P,1)}</div></div>
  <div class="foes">${vis.map(e=>{const m=efic(afJ,e.af),nom=e.hp>0&&puedeNombrar(e);return `<div class="unit u-foe foe ${e.def.boss?'boss':e.def.elite?'elite':e.def.mini?'mini':''} ${e.hp<=0?(e.nombrado?'dead named':'dead'):''} ${nom?'nombrable':''} ${e.brillante?'br':''}" id="en-${e.uid}" data-u="${e.uid}">${intencion(e)}<div class="spr s-${e.spr}"></div>${nom?'<span class="nomk" title="Está débil: puedes Nombrarla">✧</span>':''}<span class="nm">${afIcon(e.af)}${e.n}${e.def.boss?` · Fase ${e.fase}`:''}${m>1?'<b class="ef up" title="Tus golpes son eficaces: ×1,5">▲</b>':m<1?'<b class="ef down" title="Resiste tus golpes: ×0,75">▼</b>':''}</span>${barra(e)}${estados(e)}</div>`}).join('')}</div></div>
  <div class="handrow"><button class="pile" data-ver="pila" title="Ver el mazo de robo">Mazo<br><b>${P.pila.length}</b></button><div class="hand">${P.mano.map((c,i)=>{const d=C[c.k];const off=d.c>P.energy||(G.tara==='juramento'&&P.jugadas>=4);return cartaHTML(c.k,{up:c.up||!!c.tup,extra:(off?'off ':'')+(G.sel===i?'sel ':'')+(c.nuevo?'nuevo':''),attrs:`data-i="${i}" style="--c:${colorDe(c.k)};--d:${i*55}ms"`}).replace(/<\/button>$/,`<span class="kb">${i+1}</span></button>`)}).join('')}</div><button class="pile" data-ver="desc" title="Ver el descarte${P.agot.length?` (y ${P.agot.length} agotadas)`:''}">Descarte<br><b>${P.desc.length}</b></button>
  <div class="acciones"><button class="btn nombrar ${G.modoNombrar?'on':''} ${hayNom?'listo':''}" id="nombrar" ${!hayNom||P.energy<costeNombrar()||G.ocupado?'disabled':''} title="Nombrar (tecla N): devuelve su nombre a una criatura muy débil. Cuesta ${costeNombrar()} de energía.">✧ Nombrar</button><button class="btn end" id="fin" ${G.ocupado?'disabled':''}>Fin de turno</button></div></div></div>`;
 P.mano.forEach(c=>c.nuevo=0);
 a.querySelectorAll('.hand .card').forEach(b=>b.onclick=()=>jugar(+b.dataset.i));
 a.querySelectorAll('.foe').forEach(f=>f.onclick=()=>{const e=G.enemigos.find(x=>x.uid===+f.dataset.u);if(!e||e.hp<=0)return;if(G.modoNombrar)nombrar(e);else if(G.sel!==null)jugar(G.sel,e)});
 $('#fin').onclick=finTurno;$('#nombrar').onclick=()=>nombrar();const rb=$('#relevo');if(rb)rb.onclick=()=>relevo();
 const h=a.querySelector('.hand'),c0=h.querySelector('.card'),n=P.mano.length;
 if(c0&&n>1){const cw=c0.offsetWidth;h.style.setProperty('--m',Math.max(-cw*.64,Math.min(8,(h.clientWidth-8-n*cw)/(n-1)))+'px')}
 if(hayNom&&!G.ocupado){tuto('nombrar');bark('nombrable')}
 if(P.hp>0&&P.hp<=P.max*.3)bark('vida');
};

/* ============ recompensa ============ */
PANT.recompensa=a=>{const r=G.recompensa;
 a.innerHTML=hud()+`<div class="scr center"><div class="runa"><div class="rl"><b>[ ${esGuardian(G.tipoCombate)?'Guardián vencido':'Combate superado'}. ]</b></div><div class="rl">Absorbes <b>${r.es}</b> de Esencia · <span class="cen">+${r.cz||0} ✦</span> · <span class="frag">+${r.frag} ◈</span>${r.cura?` · <span style="color:var(--ok)">+${r.cura} PV</span>`:''}</div>${r.nuevos&&r.nuevos.length?`<div class="rl nuevos">${r.nuevos.map(k=>`<span class="spr s-${k}${M.brillo[k]?'_b':''}${flipEco(k)?' flip':''}"></span>`).join('')}<span>Nuevo${r.nuevos.length>1?'s':''} Eco${r.nuevos.length>1?'s':''}: <b>${r.nuevos.map(k=>ECOS[k].n).join(', ')}</b></span></div>`:''}</div>
 ${r.reliquias&&r.reliquias.length?`<p class="sub">${esGuardian(G.tipoCombate)?'El guardián deja un objeto':'La élite deja un objeto'}. Elige uno:</p><div class="relpick">${r.reliquias.map(k=>`<button class="relbtn ${r.relTomada===k?'on':''}" data-r="${k}" ${r.relTomada?'disabled':''}><i class="ic ic-r-${k}"></i><span><b>${REL[k].n}</b><small>${REL[k].d}</small></span></button>`).join('')}</div>`:''}
 <p class="sub">Elige una carta para tu mazo</p><div class="pickrow">${r.opciones.map(k=>cartaHTML(k)).join('')}</div><div class="row"><button class="btn ghost" id="skip">Seguir sin carta</button></div></div>`;
 a.querySelectorAll('.relbtn').forEach(b=>b.onclick=()=>recompensaReliquia(b.dataset.r));
 a.querySelectorAll('.pickrow .card').forEach(b=>b.onclick=()=>recompensaCarta(b.dataset.k));$('#skip').onclick=()=>recompensaCarta(null);
};
PANT.descanso=a=>{fondoZona(zonaDe(G.paso));
 a.innerHTML=hud()+`<div class="scr center"><div class="runa"><div class="rl">Una hoguera que nadie encendió. El Umbral se calla un momento.</div>${G.eco?`<div class="rl hoguera-ecos">${[G.eco,G.eco2].filter(Boolean).map(e=>`<span class="spr s-${sprDe(e)}${flipEco(e.k)?' flip':''}"></span>`).join('')}<span>${[G.eco,G.eco2].filter(Boolean).map(e=>nombreEco(e.k,vEco(e))).join(' y ')} se acurruca${G.eco2?'n':''} junto al fuego.</span></div>`:''}</div><div class="row"><button class="btn" id="cur">Descansar (+${curaHoguera()} PV)</button><button class="btn" id="tem">Templar (mejorar una carta)</button><button class="btn ghost" id="olv">Meditar (olvidar una carta)</button></div></div>`;
 $('#cur').onclick=descansar;$('#tem').onclick=()=>{G.pant='templar';render()};$('#olv').onclick=()=>{G.pant='olvidar';render()};
};
PANT.templar=PANT.olvidar=a=>{const t=G.pant==='templar';
 a.innerHTML=hud()+`<div class="scr center"><p class="sub">${t?'Elige la carta que vas a templar (sus números suben un 40 %)':G.elegidos[G.paso]==='tienda'?`Elige la carta que vas a olvidar (✦ ${G.tienda.quitar})`:'Elige la carta que vas a olvidar'}</p><div class="deckgrid">${P.deck.map((c,i)=>(t&&(c.up||C[c.k].t==='cur'||C[c.k].ult))?'':cartaHTML(c.k,{up:c.up,attrs:`data-i="${i}"`})).join('')}</div><div class="row"><button class="btn ghost" id="vol">Volver</button></div></div>`;
 a.querySelectorAll('.deckgrid .card').forEach(b=>b.onclick=()=>t?templar(+b.dataset.i):olvidar(+b.dataset.i));
 $('#vol').onclick=()=>{G.pant=G.elegidos[G.paso]||'descanso';render()};
};
PANT.evento=a=>{const ev=G.ev;
 a.innerHTML=hud()+`<div class="scr center"><div class="runa"><div class="rl">${ev.t}</div></div><div class="row">${ev.op.map((o,i)=>`<button class="btn ${i?'ghost':''}" data-o="${i}" ${o.dis?'disabled':''}>${o.t}</button>`).join('')}</div></div>`;
 a.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(G.ev!==ev)return;ev.op[+b.dataset.o].f()});
};
PANT.tienda=a=>{const T=G.tienda;fondoZona(zonaDe(G.paso));
 a.innerHTML=hud()+`<div class="scr center tienda"><div class="merc"><div class="spr s-mercader"></div></div><div class="runa"><div class="rl">Un mercader sin cara extiende una manta en el suelo. Solo acepta <b>Ceniza</b>. Tienes <span class="cen">✦ ${P.ceniza}</span>.</div></div>
 <div class="pickrow">${T.cartas.map((o,i)=>`<div class="oferta ${o.v?'vend':''}">${cartaHTML(o.k,{attrs:`data-c="${i}" ${o.v||P.ceniza<o.p?'disabled':''}`})}<span class="precio ${!o.v&&P.ceniza<o.p?'caro':''}">${o.v?'Vendida':'✦ '+o.p}</span></div>`).join('')}</div>
 <div class="relpick">${T.rels.map((o,i)=>`<button class="relbtn ${o.v?'on':''}" data-r="${i}" ${o.v||P.ceniza<o.p?'disabled':''}><i class="ic ic-r-${o.k}"></i><span><b>${REL[o.k].n}</b><small>${REL[o.k].d}</small><em class="precio ${!o.v&&P.ceniza<o.p?'caro':''}">${o.v?'Comprada':'✦ '+o.p}</em></span></button>`).join('')}
  <button class="relbtn ${T.quitado?'on':''}" id="tq" ${T.quitado||P.ceniza<T.quitar?'disabled':''}><i class="ic ic-evento"></i><span><b>Olvido</b><small>Quita una carta de tu mazo.</small><em class="precio ${!T.quitado&&P.ceniza<T.quitar?'caro':''}">${T.quitado?'Hecho':'✦ '+T.quitar}</em></span></button>
  <button class="relbtn ${T.vialUsado?'on':''}" id="tv" ${T.vialUsado||P.ceniza<T.vial||P.hp>=P.max?'disabled':''}><i class="ic ic-descanso"></i><span><b>Vial tibio</b><small>Recupera 15 PV.</small><em class="precio ${!T.vialUsado&&P.ceniza<T.vial?'caro':''}">${T.vialUsado?'Bebido':'✦ '+T.vial}</em></span></button></div>
 <div class="row"><button class="btn" id="salir">Seguir el camino</button></div></div>`;
 a.querySelectorAll('.oferta .card').forEach(b=>b.onclick=()=>comprarCarta(+b.dataset.c));
 a.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>comprarRel(+b.dataset.r));
 $('#tq').onclick=()=>{if(!T.quitado&&P.ceniza>=T.quitar){G.pant='olvidar';render()}};$('#tv').onclick=comprarVial;$('#salir').onclick=avanzar;
};

/* ============ Despertar del Don (manga) ============ */
PANT.despertar=a=>{const D=G.despOps;if(!D){G.pant='mapa';return render()}
 a.innerHTML=`<div class="scr center despertar" style="--c:${DONES[G.don].c}"><div class="sistema"><b>[ TU DON DESPIERTA ]</b><span>Has llegado al rango <b>Forjado</b>. ${esc(nombreJ())}, elige en qué te conviertes: dura el resto de la noche.</span></div>
 <div class="desps">${D.ops.map(d=>`<div class="desp" data-d="${d.k}" tabindex="0"><span class="dn">${d.n}</span><span class="dd">${d.d}</span><span class="da">Arte final</span>${cartaHTML(d.arte,{tag:'div'})}<button class="btn" data-d2="${d.k}">Despertar así</button></div>`).join('')}</div></div>`;
 a.querySelectorAll('[data-d2]').forEach(b=>b.onclick=()=>elegirDespertar(b.dataset.d2));
};
/* ============ bajo la Campana ============ */
PANT.bajar=a=>{fondoZona(2);
 a.innerHTML=hud()+`<div class="scr center bajar-scr" style="--fb:url(${FONDOS[3]})"><div class="runa"><div class="rl"><b>[ La Campana calla. ]</b></div><div class="rl">Bajo ella, su cadena se hunde en una oscuridad que huele a mar y a cuarto cerrado.</div><div class="rl">${flag('nico')?'Nico sigue ahí abajo.':'En algún sitio de ahí abajo está Nico.'}</div></div><div class="row"><button class="btn" id="bajar">Descender al Fondo</button><button class="btn ghost" id="desp">Despertar (terminar la noche con victoria)</button></div></div>`;
 $('#bajar').onclick=bajarAlFondo;$('#desp').onclick=()=>finPartida(true);
};

/* ============ final de la noche ============ */
PANT.victoria=PANT.derrota=a=>{const v=G.pant==='victoria',I=G.finInfo||{};fondoZona(Math.min(3,zonaDe(G.paso)));
 const tit=I.final==='alba'?'AMANECE':I.final==='normal'?'DESPIERTAS':I.motivo==='campana1'?'LA CAMPANA CALLA':v?'DESPIERTAS':'TE PIERDES';
 const msg=I.final==='alba'?'<b>[ Final: Alba. ]</b> El Umbral recuerda. Gracias por jugar.':I.final==='normal'?'<b>[ Final: Despertar. ]</b> Nico está a salvo. Pero el mural del Faro sigue a oscuras…':I.motivo==='campana1'?'<b>[ Has hecho callar a la Campana. ]</b> Pero alguien ha ocupado tu lugar.':v?'<b>[ Noche superada. ]</b> La Campana deja de sonar. Abres los ojos en tu cama… y la marca sigue ahí.':'<b>[ Noche perdida. ]</b> El Faro te recoge antes de que olvides tu nombre.';
 const X=G.xpRun,don=DONES[G.don];
 const xpH=X?`<div class="rl xpdon"><span>Don <b style="color:${don.c}">${don.n}</b>: +${X.xp} XP · rango <b class="rl-don">${RANGOS_DON[X.despues].l}</b>${X.despues>X.antes?` <span class="sube">¡Sube de rango! ${VENTAJAS[X.despues]}</span>`:''}</span>${(()=>{const s=RANGOS_DON[X.despues+1];if(!s)return '';const b=RANGOS_DON[X.despues].xp;return `<span class="pbar"><i style="width:${Math.min(100,(xpDon(G.don)-b)/(s.xp-b)*100)}%;background:${don.c}"></i></span><small>${xpDon(G.don)}/${s.xp} para el rango ${s.l}</small>`})()}</div>`:'';
 const nom=[...new Set(G.nombradosRun)];
 a.innerHTML=`<div class="scr intro"><h1 style="font-size:clamp(30px,6vw,58px)">${tit}</h1><div class="runa"><div class="rl">${msg}</div><div class="rl">Rango: <b>${RANGOS[P.rango].n}</b> · Paso ${Math.min(G.paso+1,G.mapa.length)}/${G.mapa.length} · Mazo: ${P.deck.length} cartas</div><div class="rl">Esquirlas ganadas: <span class="frag">+${G.fragRun} ◈</span> (total ◈ ${M.frag})${G.grieta?` · Grieta ${G.grieta}`:''}</div>${G.nuevaGrieta?`<div class="rl"><b>[ Se abre la Grieta ${M.grieta}. ]</b> ${GRIETAS[M.grieta]}</div>`:''}${xpH}${nom.length?`<div class="rl nuevos">${nom.slice(0,8).map(k=>`<span class="spr s-${sprCria(k)} flip"></span>`).join('')}<span>Esta noche recordaron su nombre: <b>${G.nombradosRun.length}</b></span></div>`:''}</div>
 <div class="stats">${[['Daño hecho',G.stats.dano],['Daño recibido',G.stats.recibido],['Golpe más fuerte',G.stats.maxGolpe],['Cartas jugadas',G.stats.cartas],['Turnos',G.stats.turnos],['Criaturas vencidas',G.stats.muertos],['Nombradas',G.stats.nombrados],['Golpes eficaces',G.stats.eficaz],...(G.don==='penumbra'?[['Sombra máxima',G.stats.maxSombra]]:[]),...(G.stats.relevos?[['Relevos',G.stats.relevos]]:[])].map(([n,v])=>`<div><small>${n}</small><b>${v}</b></div>`).join('')}</div><div class="row"><button class="btn" id="re">Volver al Faro</button></div></div>`;
 $('#re').onclick=()=>irFaro();
};

/* ============ Santuario de Ecos (gacha) ============ */
const estrellas=v=>'★'.repeat(v+1)+'<span style="opacity:.3">'+'★'.repeat(5-v)+'</span>';
function toggleEquipo(k){const L=M.eq.ecos=(M.eq.ecos||[]).filter(x=>M.ecos[x]!=null);const i=L.indexOf(k);if(i>=0)L.splice(i,1);else{if(L.length>=2)L.shift();L.push(k)}guardarMeta();render()}
PANT.santuario=a=>{
 fondoZona(1);
 const eqR=M.eq.rel&&M.rel[M.eq.rel]?M.eq.rel:null,eq=M.eq.ecos||[];
 const pe=PITY_E-M.sinEpico,pl=PITY_L-M.sinLeg;
 const ecosT=[...GPOOL[4],...GPOOL[3]].map(i=>i.k).concat(ESPECIES_ECO);
 a.innerHTML=`<div class="hud"><span class="rank">Santuario de Ecos</span><span class="tag">Las esquirlas se ganan jugando. Aquí no hay dinero real.</span><span class="grow"></span><span class="frag" style="font-size:16px">◈ ${M.frag}</span><button class="btn ghost" id="vol">Volver</button></div>
 <div class="scr sant"><section style="display:flex;flex-direction:column;gap:10px;min-height:0;overflow:auto">
  <div class="banner"><div><h2>Llamada de los Ecos</h2><div class="hint" style="text-align:left;color:#d6cfbe">Destacados: <b style="color:var(--r4)">Sirena de ceniza</b> y <b style="color:var(--r4)">Guardián sin nombre</b></div></div>
   <div class="dest"><div class="spr s-sirena"></div><div class="spr s-guardian"></div></div>
   <div class="row"><button class="btn" id="t1" ${M.frag<COSTO?'disabled':''}>Invocar ×1 · ◈ ${COSTO}</button><button class="btn" id="t10" ${M.frag<COSTO*10?'disabled':''}>Invocar ×10 · ◈ ${COSTO*10}</button></div></div>
  <div class="pity"><div>Épico o mejor garantizado en <b style="color:var(--r3)">${pe}</b> tirada${pe===1?'':'s'}<div class="pbar"><i style="width:${M.sinEpico/PITY_E*100}%;background:var(--r3)"></i></div></div><div>Legendario garantizado en <b style="color:var(--r4)">${pl}</b> tirada${pl===1?'':'s'}<div class="pbar"><i style="width:${M.sinLeg/PITY_L*100}%;background:var(--r4)"></i></div></div></div>
  <table class="tasas"><tr><td colspan="3" class="hint" style="text-align:left;font-family:inherit">Tasas por tirada (${M.tiradas} hechas en total)</td></tr>${[4,3,2,1].map(r=>`<tr><td style="color:${RAREZA[r].c}">${RAREZA[r].n}</td><td style="color:${RAREZA[r].c}">${RAREZA[r].p} %</td><td>${r===4?'Ecos legendarios: '+GPOOL[4].map(i=>ECOS[i.k].n).join(', '):r===3?'Ecos épicos: '+GPOOL[3].map(i=>ECOS[i.k].n).join(', '):r===2?'Reliquias y cartas raras':'Cartas comunes (se suman a tus recompensas)'}</td></tr>`).join('')}<tr><td colspan="3" class="hint" style="text-align:left;font-family:inherit">Repetidos: un Eco sube su Vínculo (★, hasta 6; con ★4 evoluciona). Cartas y reliquias repetidas se convierten en ◈ 3. Las criaturas no salen aquí: se consiguen nombrándolas.</td></tr></table>
 </section>
 <section class="colec">
  <h3>Equipo para la próxima noche · ${eq.length}/2</h3>
  <div class="slots">${[0,1].map(i=>{const k=eq[i];return `<div class="slot">${k?`<div class="spr s-${sprEcoK(k)}${flipEco(k)?' flip':''}"></div><span><b>${i?'Reserva':'Activo'} · ${nombreEco(k,M.ecos[k])}</b>${ECOS[k].d(M.ecos[k],M.ecos[k]>=3)}</span>`:`<span>${i?'Sin reserva.':'Ningún Eco.'} Toca uno de los tuyos para llevarlo.</span>`}</div>`}).join('')}<div class="slot">${eqR?`<i class="ic ic-r-${eqR}"></i><span><b>${REL[eqR].n}</b>${REL[eqR].d}</span>`:'<span>Ninguna reliquia. Elige una de las tuyas abajo.</span>'}</div></div>
  <h3>Ecos · ${ecosT.filter(k=>M.ecos[k]!=null).length}/${ecosT.length}</h3><div class="grid">${ecosT.map(k=>{const own=M.ecos[k]!=null,D=ECOS[k];return `<div class="item ${D.r==='c'?'cria':'r'+D.r} ${own?'':'no'} ${eq.includes(k)?'eq':''}" title="${own?`${nombreEco(k,M.ecos[k])} (${AFI[D.af].n}): ${D.d(M.ecos[k],M.ecos[k]>=3)}`:D.r==='c'?'Nómbrala en el Umbral para conseguirla':'Aún no responde a tu llamada'}"><button data-eco="${k}" ${own?'':'disabled'} aria-label="${D.n}"><div class="spr s-${own?sprEcoK(k):k}${flipEco(k)?' flip':''}"></div></button><span>${own?afIcon(D.af)+nombreEco(k,M.ecos[k]):'???'}</span>${own?`<span class="vs">${estrellas(M.ecos[k])}</span>`:''}</div>`}).join('')}</div>
  <h3>Reliquias</h3><div class="grid">${Object.keys(REL).filter(k=>!REL[k].cls).map(k=>{const own=!!M.rel[k];return `<div class="item r2 ${own?'':'no'} ${eqR===k?'eq':''}" title="${own?REL[k].d:'Sin descubrir'}"><button data-rel="${k}" ${own?'':'disabled'} aria-label="${REL[k].n}"><i class="ic ic-r-${k}"></i></button><span>${own?REL[k].n:'???'}</span></div>`}).join('')}</div>
  <h3>Cartas desbloqueadas</h3><div class="grid">${[...GPOOL[2],...GPOOL[1]].filter(i=>i.t==='carta').map(({k})=>{const own=!!M.cartas[k];return `<div class="item r${C[k].rar} ${own?'':'no'}" title="${own?C[k].d.replace(/[{}]/g,''):'Sin descubrir'}" style="--c:${colorDe(k)}"><span class="art"><i class="a-${k}"></i></span><span>${own?C[k].n:'???'}</span></div>`}).join('')}</div>
 </section></div>`;
 $('#vol').onclick=()=>{G.pant=G.volver||'faro';transicion(render)};
 $('#t1').onclick=()=>invocarGacha(1);$('#t10').onclick=()=>invocarGacha(10);
 a.querySelectorAll('[data-eco]').forEach(b=>b.onclick=()=>toggleEquipo(b.dataset.eco));
 a.querySelectorAll('[data-rel]').forEach(b=>b.onclick=()=>{M.eq.rel=M.eq.rel===b.dataset.rel?null:b.dataset.rel;guardarMeta();render()});
};
const sprEcoK=k=>k+(M.brillo[k]?(M.ecos[k]>=3?'_be':'_b'):(M.ecos[k]>=3?'_e':''));
function invocarGacha(n){
 const costo=COSTO*n;if(M.frag<costo){aviso('No tienes esquirlas suficientes');return}
 M.frag-=costo;const res=[];for(let i=0;i<n;i++)res.push(tirada());guardarMeta();
 if(GPOOL[3].concat(GPOOL[4]).every(i=>M.ecos[i.k]!=null))setTimeout(()=>logro('coro'),3000);
 G.evoluciones=res.filter(it=>it.t==='eco'&&it.vinc===3).map(it=>it.k);
 animInvocacion(res);
}
function itemHTML(it,i){
 let img,nom,tipo;
 if(it.t==='eco'){img=`<div class="spr s-${it.k}"></div>`;nom=ECOS[it.k].n;tipo='Eco · compañero'}
 else if(it.t==='rel'){img=`<i class="ic ic-r-${it.k}"></i>`;nom=REL[it.k].n;tipo='Reliquia'}
 else{img=`<span class="art" style="--c:${colorDe(it.k)}"><i class="a-${it.k}"></i></span>`;nom=C[it.k].n;tipo='Carta'}
 const bd=it.nuevo?'<span class="bd">NUEVO</span>':it.vinc!=null?`<span class="bd">VÍNCULO ★${it.vinc+1}</span>`:it.conv?`<span class="bd conv">→ ◈ ${it.conv}</span>`:'';
 return `<div class="res r${it.r}" style="animation-delay:${i*.13}s" data-i="${i}"><span class="rr">${RAREZA[it.r].n.toUpperCase()}</span><div class="rimg">${img}</div><span class="rn">${nom}</span><span class="rt">${tipo}</span>${bd}</div>`;
}
function animInvocacion(res,instant){
 const top=Math.max(...res.map(r=>r.r));
 const ov=document.createElement('div');ov.id='summon';
 ov.innerHTML=`<div class="circulo"><i></i><i></i><i></i><b></b></div><div class="pilar"></div><div class="blanco"></div><button class="btn ghost sm-skip">Saltar</button>`;
 document.body.appendChild(ov);
 const timers=[];const T=(ms,fn)=>timers.push(setTimeout(fn,ms));
 const col=r=>css(RAREZA[r].c);
 ov.style.setProperty('--rc',col(2));
 const cxp=innerWidth/2,cyp=innerHeight*.45;
 const iv=setInterval(()=>{const c=getComputedStyle(ov).getPropertyValue('--rc').trim();for(let i=0;i<5;i++){const a=Math.random()*6.28,R=160+Math.random()*140;parts.push({x:cxp+Math.cos(a)*R,y:cyp+Math.sin(a)*R,vx:-Math.cos(a)*R/34,vy:-Math.sin(a)*R/34,l:1,c,s:3,g:0,d:.03})}},40);
 if(top>=3)T(1100,()=>{ov.style.setProperty('--rc',col(3));anim(ov,'temblor')});
 if(top===4)T(1800,()=>{ov.style.setProperty('--rc',col(4));anim(ov,'temblor');chispas(cxp,cyp,col(4),60,8)});
 const tRev=top===4?2500:top===3?1900:1500;SND.play('carga',top);
 T(tRev-600,()=>ov.classList.add('subir'));
 let revelado=false;
 const revelar=()=>{if(revelado)return;revelado=true;timers.forEach(clearTimeout);clearInterval(iv);
  ov.classList.remove('subir');anim(ov,'destello');SND.play('rareza',top);ov.style.setProperty('--rc',col(top));
  const msg=top===4?'<b>[ Un Eco legendario responde a tu llamada. ]</b>':top===3?'<b>[ Algo antiguo te ha oído. ]</b>':'[ El Umbral devuelve lo que encuentra. ]';
  ov.innerHTML=`<div class="blanco"></div><div class="resgrid ${res.length===1?'uno':''}">${res.map(itemHTML).join('')}</div><div class="smsg">${msg}</div><div class="row" style="position:relative;z-index:2"><button class="btn" id="smok">Continuar</button>${M.frag>=COSTO*res.length?`<button class="btn ghost" id="smre">Otra vez ×${res.length} · ◈ ${COSTO*res.length}</button>`:''}</div>`;
  anim(ov,'destello');
  res.forEach((it,i)=>{if(it.r>=3)setTimeout(()=>{const el=ov.querySelector(`.res[data-i="${i}"]`);if(!el)return;const r=el.getBoundingClientRect();chispas(r.left+r.width/2,r.top+r.height/2,col(it.r),it.r===4?50:24,it.r===4?7:4)},i*130+250)});
  ov.querySelector('#smok').onclick=()=>{ov.remove();evolucionesPend(render)};
  const re=ov.querySelector('#smre');if(re)re.onclick=()=>{ov.remove();evolucionesPend(()=>{render();invocarGacha(res.length)})};
 };
 T(instant?0:tRev,revelar);
 ov.querySelector('.sm-skip').onclick=revelar;
}
