"use strict";
/* ============ título ============ */
PANT.titulo=a=>{
 a.style.setProperty('--fondo',`url(${FONDOS_ESC[flag('alba')?'amanecer':'faro']})`);
 const run=window.DEMO?null:leerRun(),nuevo=!flag('prologo'),cap=CAPITULOS[capitulo()];
 a.innerHTML=`<div class="scr titulo"><div class="t-logo"><h1>UMBRAL</h1><p class="t-lema">Cada monstruo fue alguien.</p></div>
  <div class="t-duo"><span class="spr s-${DONES[donLibre(M.historia.ultDon)?M.historia.ultDon:'penumbra'].spr}"></span><span class="spr s-sombra sh"></span><span class="spr s-mecha mecha"></span></div>
  <div class="t-menu">${run?`<button class="btn" id="cont">Continuar la noche · ${DONES[run.G.don]?DONES[run.G.don].n:''} · paso ${run.G.paso+1}/${run.G.mapa.length}</button>`:''}
   <button class="btn ${run?'ghost':''}" id="go">${nuevo?'Empezar la historia':'Entrar al Faro'}</button>
   <button class="btn ghost" id="opc">Opciones</button><button class="btn ghost" id="cred">Créditos</button></div>
  <p class="hint">${nuevo?'Roguelike de cartas con historia · criaturas que se nombran · se guarda solo':`${esc(nombreJ())} · ${cap.n}: ${cap.t} · ${M.partidas} noche${M.partidas===1?'':'s'} · ${especiesNombradas()}/${ESPECIES_ECO.length} especies nombradas`}</p></div>`;
 if(run)$('#cont').onclick=cargarRun;
 $('#go').onclick=()=>{if(nuevo)return escena('prologo',()=>{G.pant='partir';transicion(render)});irFaro()};
 $('#opc').onclick=abrirOpciones;$('#cred').onclick=()=>creditos(()=>{G.pant='titulo';transicion(render)},false);
};

/* ============ antes de dormir: Don, equipo y reliquia ============ */
PANT.partir=a=>{
 a.style.setProperty('--fondo',`url(${FONDOS_ESC.faro})`);
 const sel=G.donSel&&donLibre(G.donSel)?G.donSel:(M.historia.ultDon&&donLibre(M.historia.ultDon)?M.historia.ultDon:'penumbra');G.donSel=sel;
 const own=Object.keys(ECOS).filter(k=>M.ecos[k]!=null),eq=(M.eq.ecos||[]).filter(k=>M.ecos[k]!=null);
 const rels=Object.keys(REL).filter(k=>M.rel[k]);const run=leerRun(),primera=!flag('noche1');
 a.innerHTML=`<div class="hud"><span class="rank">Antes de dormir</span><span class="tag">${primera?'Elige tu Don: es tu poder en el Umbral':'Elige tu Don y quién te acompaña'}</span><span class="grow"></span><button class="btn ghost" id="vol">Volver</button></div>
 <div class="scr partir"><section class="p-dones">${Object.entries(DONES).map(([k,d])=>{const libre=donLibre(k),r=rangoDon(k),s=RANGOS_DON[r+1];return `<button class="don ${k===sel?'on':''} ${libre?'':'bloq'}" data-k="${k}" style="--c:${d.c}" ${libre?'':'disabled'}>${d.star&&primera?'<span class="star">★ Recomendado</span>':''}
   <span class="duo"><span class="spr s-${d.spr}"></span>${k==='penumbra'?'<span class="spr s-sombra sh"></span>':''}</span>
   <span class="nm">${libre?d.n:'???'} ${libre&&!primera?`<span class="rl-don" title="Rango del Don">${RANGOS_DON[r].l}</span>`:''}</span>
   ${libre?`<span class="q">${d.q}</span><span>${d.d}</span>${d.af?`<span class="hint" style="text-align:left">${afIcon(d.af)} Tus golpes son de ${AFI[d.af].n}.</span>`:''}${primera?'':`<span class="pbar"><i style="width:${s?Math.min(100,(xpDon(k)-RANGOS_DON[r].xp)/(s.xp-RANGOS_DON[r].xp)*100):100}%;background:${d.c}"></i></span><span class="hint" style="text-align:left">${s?`${xpDon(k)}/${s.xp} XP · rango ${s.l}: ${VENTAJAS[r+1]}`:'Rango máximo.'}</span>`}`:`<span class="q">Bloqueado</span><span>Lo desbloquea la historia.</span>`}</button>`}).join('')}</section>
 <section class="p-equipo">
  <h3>Ecos que te acompañan · ${eq.length}/2</h3>
  <div class="slots">${[0,1].map(i=>{const k=eq[i];return `<div class="slot">${k?`<div class="spr s-${sprEcoK(k)}${flipEco(k)?' flip':''}"></div><span><b>${i?'Reserva':'Activo'} · ${nombreEco(k,M.ecos[k])}</b>${afIcon(ECOS[k].af)} ${ECOS[k].d(M.ecos[k],M.ecos[k]>=3)}</span>`:`<span>${i?'Reserva vacía.':'Ningún Eco.'}</span>`}</div>`}).join('')}</div>
  <div class="grid chico">${own.map(k=>`<div class="item ${ECOS[k].r==='c'?'cria':'r'+ECOS[k].r} ${eq.includes(k)?'eq':''}" title="${nombreEco(k,M.ecos[k])} (${AFI[ECOS[k].af].n}): ${ECOS[k].d(M.ecos[k],M.ecos[k]>=3)}"><button data-eco="${k}" aria-label="${ECOS[k].n}"><div class="spr s-${sprEcoK(k)}${flipEco(k)?' flip':''}"></div></button><span>${afIcon(ECOS[k].af)}${nombreEco(k,M.ecos[k])}</span><span class="vs">${estrellas(M.ecos[k])}</span></div>`).join('')}</div>
  ${own.length?'':'<p class="hint">Todavía no tienes Ecos. Debilita a una criatura y <b>nómbrala</b> (✧): se vendrá contigo.</p>'}
  ${rels.length?`<h3>Reliquia</h3><div class="relpick">${rels.map(k=>`<button class="relbtn ${M.eq.rel===k?'on':''}" data-rel="${k}"><i class="ic ic-r-${k}"></i><span><b>${REL[k].n}</b><small>${REL[k].d}</small></span></button>`).join('')}</div>`:''}
  ${M.grieta?`<div class="grietas"><span class="px" style="color:var(--gold)">Grieta</span>${Array.from({length:M.grieta+1},(_,i)=>`<button class="chip ${i===Math.min(M.opt.grieta||0,M.grieta)?'on':''}" data-g="${i}">${i}</button>`).join('')}<span class="hint" style="text-align:left">${Array.from({length:Math.min(M.opt.grieta||0,M.grieta)+1},(_,i)=>i?GRIETAS[i]:'').filter(Boolean).join(' ')||GRIETAS[0]}${M.opt.grieta?` Esquirlas +${20*Math.min(M.opt.grieta,M.grieta)} %.`:''}</span></div>`:''}
  ${run?'<p class="hint aviso-run">Tienes una noche a medias: si empiezas otra, se perderá.</p>':''}
  <button class="btn partir" id="go">Cerrar los ojos</button>
 </section></div>`;
 a.querySelectorAll('.don[data-k]').forEach(b=>b.onclick=()=>{G.donSel=b.dataset.k;render()});
 a.querySelectorAll('[data-eco]').forEach(b=>b.onclick=()=>toggleEquipo(b.dataset.eco));
 a.querySelectorAll('[data-rel]').forEach(b=>b.onclick=()=>{M.eq.rel=M.eq.rel===b.dataset.rel?null:b.dataset.rel;guardarMeta();render()});
 a.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{M.opt.grieta=+b.dataset.g;guardarMeta();render()});
 $('#go').onclick=()=>{const k=G.donSel;borrarRun();estadoNuevo('mapa');iniciarNoche(k)};
 $('#vol').onclick=()=>{if(primera){G.pant='titulo';return transicion(render)}G.pant='faro';transicion(render)};
};

/* ============ Códice ============ */
PANT.codice=a=>{
 fondoZona(0);
 const est=k=>M.codice.nom[k]>0?'nom':M.codice.vis[k]>0?'vis':'no';
 const sel=G.codSel&&ORDEN_CODICE.includes(G.codSel)?G.codSel:(ORDEN_CODICE.find(x=>est(x)==='nom')||ORDEN_CODICE.find(x=>est(x)==='vis')||ORDEN_CODICE[0]);
 const k=sel,s=est(k),c=CRIA[k],e=E[k],eco=ECOS[k];
 const vistas=ORDEN_CODICE.filter(x=>est(x)!=='no').length,pct=Math.round((ORDEN_CODICE.filter(x=>est(x)==='nom'||(CRIA[x].no&&est(x)==='vis')).length)/ORDEN_CODICE.length*100);
 const variantes=s==='nom'&&eco?[[k,'Normal'],M.ecos[k]>=3?[k+'_e',eco.evo]:null,M.brillo[k]?[k+(M.ecos[k]>=3?'_be':'_b'),'Brillante']:null].filter(Boolean):[[sprCria(k),'']];
 a.innerHTML=`<div class="hud"><span class="rank">Códice del Umbral</span><span class="tag">Vistas ${vistas}/${ORDEN_CODICE.length} · Nombradas ${especiesNombradas()}/${ESPECIES_ECO.length} · Completado ${pct} %</span><span class="grow"></span><button class="btn ghost" id="vol">Volver</button></div>
 <div class="scr codice"><section class="cod-lista">${ORDEN_CODICE.map((x,i)=>{const st=est(x);return `<button class="cod ${st} ${x===sel?'on':''} ${CRIA[x].jefe?'jefe':''}" data-c="${x}" title="${st==='no'?'???':E[x].n}"><span class="num">${String(i+1).padStart(2,'0')}</span><span class="spr s-${sprCria(x)}${st==='no'?' sil':''}${M.brillo[x]?'':''}"></span><span class="cn">${st==='no'?'???':E[x].n}</span>${st==='nom'&&!CRIA[x].no?'<b class="ok">✧</b>':''}</button>`}).join('')}</section>
 <section class="cod-ficha">${s==='no'?`<div class="f-cab"><span class="spr s-${sprCria(k)} sil grande"></span><div><h2>???</h2><p class="hint" style="text-align:left">Aún no te has cruzado con esta criatura.</p></div></div>`:`
  <div class="f-cab"><div class="f-vars">${variantes.map(([sp,n])=>`<figure><span class="spr s-${sp} grande"></span>${n?`<figcaption>${n}</figcaption>`:''}</figure>`).join('')}</div>
   <div><h2>${afIcon(e.af)} ${e.n}</h2><p class="f-af">Afinidad: <b style="color:${AFI[e.af].c}">${AFI[e.af].n}</b> · gana a ${AFI[VENCE[e.af]].n}, pierde con ${AFI[Object.keys(VENCE).find(x=>VENCE[x]===e.af)].n}</p><p class="hint" style="text-align:left">Vista ${M.codice.vis[k]||0} ${M.codice.vis[k]===1?'vez':'veces'}${M.codice.nom[k]?` · nombrada ${M.codice.nom[k]} ${M.codice.nom[k]===1?'vez':'veces'}`:''}${e.boss?' · Guardián':e.elite?' · Élite':''}</p></div></div>
  <div class="f-lore">${s==='nom'||c.no?c.lore:'<i>Nómbrala para saber quién fue.</i>'}</div>
  ${s==='nom'&&(M.codice.nombres[k]||[]).length?`<div class="f-nom"><h4>Nombres que devolviste</h4>${M.codice.nombres[k].map(n=>`<span>«${esc(n)}»</span>`).join('')}</div>`:''}
  ${eco&&s==='nom'?`<div class="f-eco"><h4>Como Eco · Vínculo ${estrellas(M.ecos[k]||0)}</h4><p>${eco.d(M.ecos[k]||0,(M.ecos[k]||0)>=3)}</p><p class="hint" style="text-align:left">${(M.ecos[k]||0)>=3?`Ha evolucionado: <b>${eco.evo}</b>.`:`Evoluciona a <b>${eco.evo}</b> con Vínculo ★4.`}${M.brillo[k]?' ✧ Tienes su versión brillante.':''}</p></div>`:''}
  ${eco&&s!=='nom'?`<p class="hint" style="text-align:left">Debilítala hasta el ${Math.round(umbralNombre({def:e})*100)} % de sus PV y pulsa ✧ Nombrar.</p>`:''}`}
  <div class="afin"><h4>Afinidades</h4><div class="ciclo">${Object.keys(VENCE).map(x=>`<span>${afIcon(x)}<b style="color:${AFI[x].c}">${AFI[x].n}</b> → ${afIcon(VENCE[x])}</span>`).join('')}</div><p class="hint" style="text-align:left">Golpe eficaz: ×1,5 · golpe resistido: ×0,75. ${Object.values(LEMA).join(' ')}</p></div>
 </section></div>`;
 a.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{G.codSel=b.dataset.c;render();const f=$('.cod-ficha');if(f&&innerWidth<=900)f.scrollIntoView({behavior:'smooth',block:'start'})});
 $('#vol').onclick=()=>{G.pant=G.volver||'faro';transicion(render)};
};

/* ============ ventana de Estado ============ */
PANT.estado=a=>{
 a.style.setProperty('--fondo',`url(${FONDOS_ESC.faro})`);
 const cap=CAPITULOS[capitulo()];
 a.innerHTML=`<div class="scr center estado-scr"><div class="ventana">
  <div class="v-tit">[ ESTADO ]</div>
  <div class="v-grid"><span>Nombre</span><b>${esc(nombreJ())}</b><span>Título</span><b class="v-titulo">«${(TITULOS[M.titulo]||TITULOS.marcado).n}»</b><span>Historia</span><b>${cap.n} · ${cap.t}</b><span>Noches</span><b>${M.partidas} <small>(${M.victorias} con victoria)</small></b><span>Nombradas</span><b>${M.total.nombrados} <small>· especies ${especiesNombradas()}/${ESPECIES_ECO.length} · brillantes ${Object.keys(M.brillo).length}</small></b><span>Mural</span><b class="v-mural">${LETRAS.map(x=>x.ok()?x.l:'·').join(' ')}</b></div>
  <div class="v-sec">DONES</div>
  <div class="v-dones">${Object.entries(DONES).map(([k,d])=>{const libre=donLibre(k),r=rangoDon(k),s=RANGOS_DON[r+1];return `<div class="v-don ${libre?'':'bloq'}"><b style="color:${libre?d.c:'var(--dim)'}">${libre?d.n:'???'}</b><span class="rl-don">${libre?RANGOS_DON[r].l:'–'}</span><span class="pbar"><i style="width:${libre&&s?Math.min(100,(xpDon(k)-RANGOS_DON[r].xp)/(s.xp-RANGOS_DON[r].xp)*100):libre?100:0}%;background:${d.c}"></i></span><small>${libre?(s?`${xpDon(k)}/${s.xp} · ${s.l}: ${VENTAJAS[r+1]}`:'Rango S: '+VENTAJAS[5]):'Lo desbloquea la historia.'}</small></div>`}).join('')}</div>
  <div class="v-sec">TÍTULOS <small>(toca uno para llevarlo)</small></div>
  <div class="v-tits">${Object.entries(TITULOS).map(([t,x])=>`<button class="chip ${M.titulo===t?'on':''}" data-t="${t}" ${M.titulos[t]?'':'disabled'} title="${x.d}">${M.titulos[t]?x.n:'???'}</button>`).join('')}</div>
  <div class="v-sec">LOGROS · ${Object.keys(M.logros).filter(k=>LOGROS[k]).length}/${Object.keys(LOGROS).length}</div>
  <div class="logs">${Object.entries(LOGROS).map(([k,l])=>`<div class="lg ${M.logros[k]?'ok':''}"><b>${l.n}</b><span>${l.d}</span><em class="frag">${M.logros[k]?'✓':'+'+l.r+' ◈'}</em></div>`).join('')}</div>
 </div><div class="row"><button class="btn ghost" id="vol">Volver</button></div></div>`;
 a.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{M.titulo=b.dataset.t;guardarMeta();render()});
 $('#vol').onclick=()=>{G.pant=G.volver||'faro';transicion(render)};
};

/* ============ opciones ============ */
function cerrarOpciones(){const o=$('#opciones');if(o)o.remove()}
function abrirOpciones(){
 if($('#opciones'))return cerrarOpciones();
 const ov=document.createElement('div');ov.id='opciones';document.body.appendChild(ov);
 const enNoche=()=>G.don&&G.mapa&&G.mapa.length&&!['victoria','derrota','titulo','faro','partir'].includes(G.pant);
 const pinta=()=>{
  ov.innerHTML=`<div class="vbox op-box"><div class="vhead"><span class="rank">Opciones</span><span class="grow"></span><button class="btn ghost" id="opX">Cerrar</button></div>
  <div class="op-fila"><span>Sonido</span><button class="chip ${M.opt.son?'on':''}" data-o="son">${M.opt.son?'Activado':'Apagado'}</button></div>
  <div class="op-fila"><span>Volumen</span><input type="range" min="0" max="1" step=".05" value="${M.opt.vol??.8}" id="opVol" aria-label="Volumen"></div>
  <div class="op-fila"><span>Velocidad de combate</span>${[1,2,3].map(v=>`<button class="chip ${M.opt.vel===v?'on':''}" data-vel="${v}">×${v}</button>`).join('')}</div>
  <div class="op-fila"><span>Velocidad del texto</span>${['Lenta','Normal','Rápida','Al instante'].map((n,i)=>`<button class="chip ${(M.opt.texto??1)===i?'on':''}" data-tx="${i}">${n}</button>`).join('')}</div>
  <div class="op-fila"><span>Pantalla completa</span><button class="chip" data-o="full">${document.fullscreenElement?'Salir':'Entrar'}</button></div>
  <p class="hint op-teclas">Teclas: <b>1-9</b> jugar carta · <b>E</b> fin de turno · <b>N</b> nombrar · <b>R</b> relevo · <b>D</b> ver mazo · <b>Esc</b> opciones. En las escenas: <b>Espacio</b> avanza, <b>Esc</b> salta.</p>
  <div class="op-fila fin">${enNoche()?'<button class="btn ghost" id="opRendir">Rendirse (pierdes esta noche)</button>':''}<button class="btn ghost" id="opTit">Volver al título</button></div>
  ${enNoche()?'<p class="hint">Al volver al título, la noche queda guardada en el último paso del mapa.</p>':''}</div>`;
  ov.querySelector('#opX').onclick=cerrarOpciones;
  ov.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o=b.dataset.o;
   if(o==='son'){M.opt.son=!M.opt.son;guardarMeta();if(!M.opt.son)SND.parar();else{SND.desbloquear();render()}}
   if(o==='full'){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}setTimeout(pinta,200)}
   pinta()});
  ov.querySelector('#opVol').oninput=e=>{M.opt.vol=+e.target.value;SND.volumen();guardarMeta()};
  ov.querySelectorAll('[data-vel]').forEach(b=>b.onclick=()=>{M.opt.vel=+b.dataset.vel;guardarMeta();pinta()});
  ov.querySelectorAll('[data-tx]').forEach(b=>b.onclick=()=>{M.opt.texto=+b.dataset.tx;guardarMeta();pinta()});
  const r=ov.querySelector('#opRendir');if(r)r.onclick=()=>{if(r.dataset.ok){cerrarOpciones();ESC=null;G.ocupado=false;finPartida(false)}else{r.dataset.ok=1;r.textContent='¿Seguro? Pulsa otra vez'}};
  ov.querySelector('#opTit').onclick=()=>{cerrarOpciones();ESC=null;const c=$('#capitulo');if(c)c.remove();G.ocupado=true;transicion(()=>{estadoNuevo('titulo');render()})};
 };
 pinta();ov.onclick=e=>{if(e.target===ov)cerrarOpciones()};
}
