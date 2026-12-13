"use strict";
/* ============ historia: banderas, mural, escenas, Faro, comentarios, encargos, títulos y créditos ============ */
const PANT={};
const nombreJ=()=>(M.historia&&M.historia.nombre)||'Ari';
const fmt=(t,v={})=>t.replace(/\{n\}/g,nombreJ()).replace(/\{x\}/g,v.x||'');
const flag=k=>k==='mural'?letrasCompletas():!!(M.historia&&M.historia.f[k]);
function setFlag(k){
 if(SIM()||!M.historia||M.historia.f[k])return;
 M.historia.f[k]=1;
 const antes=LETRAS.filter(x=>x.ok()).length;
 if(k==='lia'){M.rel.pulsera=1;titulo('lazo');logro('lia');nota('Nuevo Don','Lazo · lucha junto a tus Ecos',DONES.lazo.c);nota('Reliquia','Pulsera roja','#f04f78')}
 if(k==='campana1'){titulo('campanero');logro('campana')}
 if(k==='final1'){titulo('despierto');logro('despertar')}
 if(k==='alba'){titulo('alba');logro('alba')}
 if(k==='tobias2'){M.rel.farolillo=1;nota('Reliquia','Farolillo del Faro','#ffd25a')}
 if(['lia','campana1','farero'].includes(k)&&LETRAS.filter(x=>x.ok()).length>antes)nota('El mural del Faro','Una letra se enciende','#fbff86');
 guardarMeta();
}
const capitulo=()=>flag('alba')?5:flag('campana1')?4:flag('tejedora1')?3:flag('reina1')?2:flag('noche1')?1:0;
const especiesNombradas=()=>ESPECIES_ECO.filter(k=>M.codice.nom[k]>0).length;
const LETRAS=[
 {l:'A',ok:()=>especiesNombradas()>=5,d:()=>`Devuelve su nombre a 5 especies distintas (${Math.min(5,especiesNombradas())}/5).`},
 {l:'L',ok:()=>flag('lia'),d:()=>'Libera a quien teje en la ciudad anegada.'},
 {l:'B',ok:()=>flag('campana1'),d:()=>'Haz callar a la Campana.'},
 {l:'A',ok:()=>flag('farero'),d:()=>'Encuentra, en el Fondo, a quien no volvió para la cena.'}
];
const letrasCompletas=()=>LETRAS.every(x=>x.ok());
const xpDon=d=>(M.dones&&M.dones[d])||0;
function rangoDon(d){let r=0;RANGOS_DON.forEach((x,i)=>{if(xpDon(d)>=x.xp)r=i});return r}
const donLibre=k=>!!DONES[k]&&(!DONES[k].bloq||flag(DONES[k].bloq));

/* ============ nombrar: lo que queda para siempre ============ */
function registrarNombre(k,br,nombre){
 bark('nombrar',{x:nombre});
 if(SIM()||window.DEMO)return;
 const c=M.codice,primera=!(c.nom[k]>0),antesA=LETRAS[0].ok();
 c.nom[k]=(c.nom[k]||0)+1;c.vis[k]=Math.max(c.vis[k]||0,1);
 const L=c.nombres[k]=c.nombres[k]||[];if(!L.includes(nombre)){L.unshift(nombre);L.length=Math.min(L.length,8)}
 M.total.nombrados++;logro('nombre1');encargo('nombra');if(M.total.nombrados>=10)titulo('nombrador');
 if(CRIA[k].noEco){if(k==='farero'&&!flag('farero'))G.escenaFarero=1;guardarMeta();return}
 if(k==='centinela'&&primera)setFlag('tobias');
 if(M.ecos[k]==null){M.ecos[k]=0;G.nuevosRun.push(k);M.eq.ecos=(M.eq.ecos||[]).filter(x=>M.ecos[x]!=null);if(M.eq.ecos.length<2)M.eq.ecos.push(k);nota('¡Nuevo Eco!',ECOS[k].n+(br?' ✧ brillante':''),'var(--cria)')}
 else if(M.ecos[k]<5){M.ecos[k]++;if(M.ecos[k]===3)G.evoluciones.push(k);nota('Vínculo',`${nombreEco(k,M.ecos[k])} ★${M.ecos[k]+1}`,'var(--cria)')}
 else{M.frag+=5;nota('Vínculo al máximo',`${ECOS[k].n} · +5 ◈`,'var(--cria)')}
 if(br){M.brillo[k]=1;M.total.brillos++;logro('brillo');titulo('nacar')}
 for(const e of[G.eco,G.eco2])if(e&&e.k===k){e.v=M.ecos[k];if(br)e.br=true}
 if(!G.eco||(!G.eco2&&G.eco.k!==k)){const e={k,v:M.ecos[k],br:!!M.brillo[k]};if(!G.eco)G.eco=e;else G.eco2=e;setTimeout(()=>{bark('nuevo',{x:nombre});tuto('eco')},900)}
 if(!antesA&&LETRAS[0].ok())nota('El mural del Faro','Una letra se enciende','#fbff86');
 if(ESPECIES_ECO.every(x=>M.codice.nom[x]>0)){logro('especies');titulo('codice')}
 guardarMeta();
}
/* las dos cartas de la historia: decir «Lía» o «Alba» */
function historiaNombre(t,q){
 if(!t||t.hp<=0)return;
 const ahora=performance.now();
 FX.push({k:'nombra',id:idDe(t),t:q==='lia'?'Lía':'Alba'});
 t.hp=0;t.nombrado=1;t.tMuerte=ahora;
 for(const e of alive()){if(e.carta){if(P.mano.length<10)P.mano.push(e.carta);else P.desc.push(e.carta);e.carta=null}e.hp=0;e.tMuerte=ahora;FX.push({k:'muere',id:idDe(e)})}
 if(q==='lia')G.liaLibre=1;else G.finalAlba=1;
}

/* ============ motor de escenas ============ */
let ESC=null;
function escena(id,fin){
 const L=Array.isArray(id)?id:GUION[id];
 if(SIM()||!L){fin&&fin();return}
 if(!Array.isArray(id))M.historia.vistas[id]=1;
 const pasos=[];for(const p of L){if(p&&!Array.isArray(p)&&(p.si||p.no)){if(p.si?flag(p.si):!flag(p.no))pasos.push(...p.l)}else pasos.push(p)}
 ESC={pasos,i:-1,fin,bg:ESC&&ESC.bg||null,izq:null,der:null,hablaIzq:true,escribiendo:false};
 if(G.pant!=='escena')G.pantEsc=G.pant;
 G.pant='escena';render();avanzarEsc();
}
function encadenar(ids,fin){const L=ids.filter(Boolean);const sig=()=>{const id=L.shift();if(!id)return fin&&fin();escena(id,sig)};sig()}
function donEsc(){return G.don||M.historia.ultDon||'penumbra'}
function retClase(q,e){if(q==='tu')return `ret-tu-${donEsc()}-${RETRATOS.tu[1].includes(e)?e:'n'}`;const R=RETRATOS[q];if(!R)return '';return `ret-${q}-${R[1].includes(e)?e:R[1][0]}`}
function avanzarEsc(){
 if(!ESC)return;
 if(ESC.escribiendo){ESC.completar();return}
 if(ESC.esperando)return;
 ESC.i++;const p=ESC.pasos[ESC.i];
 if(p===undefined)return terminarEsc();
 if(Array.isArray(p))return lineaEsc(p);
 if(p.bg){ESC.bg=p.bg;pintarEsc();return avanzarEsc()}
 if(p.f){setFlag(p.f);return avanzarEsc()}
 if(p.snd){SND.play(p.snd);return avanzarEsc()}
 if(p.fx){const el=$('#escena');if(el)anim(el,'blanco');ESC.esperando=1;return setTimeout(()=>{if(ESC){ESC.esperando=0;avanzarEsc()}},700)}
 if(p.cap!=null){M.historia.ult=p.cap;return tarjetaCapitulo(p.cap,avanzarEsc)}
 if(p.nombre)return pedirNombre();
 avanzarEsc();
}
function terminarEsc(){if(!ESC)return;const f=ESC.fin;ESC=null;G.pant=G.pantEsc||'faro';guardarMeta();const c=$('#capitulo');if(c)c.remove();if(f)f();else render()}
function saltarEsc(){if(!ESC)return;for(let i=ESC.i+1;i<ESC.pasos.length;i++){const p=ESC.pasos[i];if(p&&p.f)setFlag(p.f);if(p&&p.cap!=null)M.historia.ult=p.cap}if(!M.historia.nombre)M.historia.nombre='Ari';ESC.escribiendo=false;ESC.i=ESC.pasos.length;terminarEsc()}
function pintarEsc(){const el=$('#escena');if(!el||!ESC)return;const bg=FONDOS_ESC[ESC.bg];el.style.setProperty('--bgE',bg?`url(${bg})`:'none');SND.ambiente(ambEsc())}
function ambEsc(){const b=ESC&&ESC.bg;return b==='faro'||b==='amanecer'?6:b==='fondo'?7:b==='orilla'?0:b==='ciudad'?1:b==='campanario'?2:3}
function lineaEsc([q,e,t,alias]){
 const el=$('#escena');if(!el)return;
 const caja=el.querySelector('.esc-caja'),nom=el.querySelector('.esc-nom'),tx=el.querySelector('.esc-txt');
 caja.classList.remove('pide');el.querySelector('.esc-sig').hidden=true;
 const izq=el.querySelector('.esc-ret.izq'),der=el.querySelector('.esc-ret.der');
 if(q==='tu'){ESC.der=e;der.querySelector('i').className=retClase('tu',e);der.classList.add('ve')}
 else if(q){if(ESC.izq!==q)anim(izq,'entraRet');ESC.izq=q;izq.querySelector('i').className=retClase(q,e);izq.classList.add('ve')}
 izq.classList.toggle('habla',!!q&&q!=='tu');der.classList.toggle('habla',q==='tu');
 caja.classList.toggle('narr',!q);
 nom.textContent=q?(alias||(q==='tu'?nombreJ():QUIEN[q])):'';nom.style.color=q==='tu'?DONES[donEsc()].c:COLQ[q]||'';nom.hidden=!q;
 const texto=fmt(t),vel=[34,18,8,0][M.opt.texto??1]??18,pit=VOZ[q]||0;
 let k=0,cancel=false;ESC.escribiendo=true;
 const fin=()=>{cancel=true;tx.textContent=texto;if(ESC){ESC.escribiendo=false;el.querySelector('.esc-sig').hidden=false}};
 ESC.completar=fin;
 if(!vel)return fin();
 (async()=>{while(k<texto.length){if(cancel||!ESC)return;k++;tx.textContent=texto.slice(0,k);if(pit&&k%3===1&&/\w/.test(texto[k-1]))SND.play('voz',pit*(1+Math.random()*.08));await new Promise(r=>setTimeout(r,vel))}if(!cancel)fin()})();
}
function pedirNombre(){
 const el=$('#escena');if(!el)return;const caja=el.querySelector('.esc-caja');caja.classList.add('pide');ESC.esperando=1;
 el.querySelector('.esc-nom').hidden=true;el.querySelector('.esc-sig').hidden=true;
 el.querySelector('.esc-txt').innerHTML=`<label class="pnom">¿Cómo te llamas?<span><input id="nomIn" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Ari" value="${esc(M.historia.nombre||'')}"><button class="btn" id="nomOk">Así me llamo</button></span><small>Puedes dejarlo en blanco para llamarte Ari.</small></label>`;
 const inp=$('#nomIn');setTimeout(()=>inp.focus(),50);
 const ok=()=>{const v=inp.value.replace(/[<>&"'`]/g,'').trim().slice(0,14);M.historia.nombre=v||'Ari';guardarMeta();SND.play('logro');ESC.esperando=0;caja.classList.remove('pide');avanzarEsc()};
 $('#nomOk').onclick=ev=>{ev.stopPropagation();ok()};inp.onkeydown=ev=>{ev.stopPropagation();if(ev.key==='Enter')ok()};inp.onclick=ev=>ev.stopPropagation();
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function tarjetaCapitulo(n,seguir){
 if(SIM())return seguir();
 const c=CAPITULOS[n];SND.play('capitulo');
 const el=document.createElement('div');el.id='capitulo';
 el.innerHTML=`<div class="cap-n">${c.n}</div><div class="cap-t">${c.t}</div><div class="cap-l"></div>`;
 document.body.appendChild(el);
 let hecho=false;const fin=()=>{if(hecho)return;hecho=true;el.classList.add('fuera');setTimeout(()=>{el.remove();seguir()},450)};
 el.onclick=fin;setTimeout(fin,window.DEMO?60000:3200);
}
PANT.escena=a=>{
 a.innerHTML=`<div class="scr escena" id="escena"><div class="esc-bg"></div><div class="esc-ret izq"><i></i></div><div class="esc-ret der"><i></i></div>
  <div class="esc-caja"><div class="esc-nom" hidden></div><div class="esc-txt"></div><span class="esc-sig" hidden>▼</span></div>
  <button class="chip esc-saltar" id="escSaltar" title="Saltar la escena (Esc)">Saltar ⏭</button></div>`;
 const el=$('#escena');
 el.onclick=ev=>{if(ev.target.closest('button,input,label'))return;SND.desbloquear();avanzarEsc()};
 $('#escSaltar').onclick=ev=>{ev.stopPropagation();saltarEsc()};
 pintarEsc();
};

/* ============ comentarios de Mecha y tutorial ============ */
let barkUlt={},barkT=0,TUTOQ=[],TUTOP={};
function bark(k,v={}){
 if(SIM()||window.DEMO)return;
 const L=BARKS[k];if(!L)return;const now=performance.now();
 const imp=['nombrar','nuevo','brillo','despertar','arte'].includes(k);
 const cd={eficaz:30000,resiste:40000,vida:60000,nombrable:45000,relevo:30000,inicio:0,guardian:0}[k]??8000;
 if(barkUlt[k]&&now-barkUlt[k]<cd)return;
 if($('#tuto.on')){if(imp)barkPend=[fmt(pick(L),v),k];return}
 if(!imp&&now-barkT<4000)return;
 if(k==='inicio'&&Math.random()<.45)return;
 barkUlt[k]=now;barkT=now;
 mostrarBark(fmt(pick(L),v),'mecha',k==='vida'||k==='resiste'?'s':k==='guardian'?'s':'f');
}
function mostrarBark(t,q='mecha',e='f'){
 if(SIM())return;
 let el=$('#bark');if(!el){el=document.createElement('div');el.id='bark';document.body.appendChild(el)}
 el.innerHTML=`<i class="${retClase(q,e)}"></i><span><b style="color:${COLQ[q]||'var(--gold)'}">${QUIEN[q]||''}</b>${esc(t)}</span>`;
 el.classList.remove('on');void el.offsetWidth;el.classList.add('on');
 clearTimeout(mostrarBark.t);mostrarBark.t=setTimeout(()=>el.classList.remove('on'),Math.min(6500,2200+t.length*45));
}
function tuto(id){
 if(SIM()||window.DEMO||!TUTO[id]||M.historia.vistas['t_'+id])return;
 M.historia.vistas['t_'+id]=1;guardarMeta();TUTOP[id]=G.pant;TUTOQ.push(id);if(TUTOQ.length===1)mostrarTuto();
}
let barkPend=null;
function mostrarTuto(){
 /* a tip that belongs to another screen (e.g. a combat tip after winning fast) waits for its own moment */
 while(TUTOQ.length&&TUTOP[TUTOQ[0]]&&TUTOP[TUTOQ[0]]!==G.pant){delete M.historia.vistas['t_'+TUTOQ.shift()];guardarMeta()}
 const id=TUTOQ[0];
 if(!id){if(barkPend){const[t,k]=barkPend;barkPend=null;mostrarBark(t,'mecha',k==='guardian'?'s':'f')}return}
 const b=$('#bark.on');if(b)b.classList.remove('on');
 let el=$('#tuto');if(!el){el=document.createElement('div');el.id='tuto';document.body.appendChild(el)}
 el.innerHTML=`<i class="ret-mecha-f"></i><div><b>Mecha</b><p>${esc(TUTO[id])}</p><button class="btn" id="tutoOk">Entendido</button></div>`;
 el.dataset.pant=G.pant;el.classList.add('on');
 $('#tutoOk').onclick=ev=>{ev.stopPropagation();el.classList.remove('on');TUTOQ.shift();setTimeout(mostrarTuto,220)};
}
function presentarCombate(){
 if(SIM())return;
 const t=G.tipoCombate,b=G.enemigos[0];
 if(esGuardian(t)||t==='rival'){banner(t==='rival'?'¡Dorian te reta!':`¡${b.n}!`);if(b.def.titulo)setTimeout(()=>flota(innerWidth/2,innerHeight*.34+44,b.def.titulo,'ftxt sub',2200),250);bark('guardian')}
 else if(t==='elite'){banner(`¡Aparece ${b.n}!`);SND.play('fase')}
 else bark('inicio');
 if(G.tuto){tuto('cartas');tuto('intencion')}
 const tipoDon={penumbra:'sombra',brasa:'brasa',bastion:'bastion',lazo:'lazo'}[G.don];if(tipoDon)tuto(tipoDon);
 if(G.eco&&G.eco2)tuto('relevo');
}

/* ============ encargos diarios y títulos ============ */
const hoyStr=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function revisarEncargos(){
 if(SIM()||window.DEMO||M.encargos.dia===hoyStr())return;
 const r=mulberry([...hoyStr()].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7));const ks=Object.keys(ENCARGOS);
 for(let i=ks.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[ks[i],ks[j]]=[ks[j],ks[i]]}
 M.encargos={dia:hoyStr(),lista:ks.slice(0,3).map(id=>({id,prog:0}))};guardarMeta();
}
function encargo(id,n=1){
 if(SIM()||window.DEMO||!M.encargos||!M.encargos.lista)return;
 const e=M.encargos.lista.find(x=>x.id===id&&!x.ok);if(!e)return;const d=ENCARGOS[id];
 e.prog=Math.min(d.meta,(e.prog||0)+n);
 if(e.prog>=d.meta){e.ok=1;M.frag+=d.r;guardarMeta();nota('Encargo cumplido',`${d.n} · +${d.r} ◈`,'#86c26f')}
}
function titulo(id){if(SIM()||window.DEMO||!TITULOS[id]||M.titulos[id])return;M.titulos[id]=1;guardarMeta();nota('Nuevo título',TITULOS[id].n,'#d9b45a')}

/* ============ el Faro ============ */
const PJS=[{k:'ofelia',x:16,si:()=>true},{k:'mecha',x:37,si:()=>true},{k:'dorian',x:60,si:()=>flag('lia')},{k:'nico',x:80,si:()=>flag('final1')}];
const charlaNueva=k=>(CHARLAS[k]||[]).find(c=>!M.historia.charla[c.id]&&c.si());
function hablar(k){
 const c=charlaNueva(k),volver=()=>{G.pant='faro';render()};
 if(c){M.historia.charla[c.id]=1;guardarMeta();return c.escena?escena(c.id,volver):escena([{bg:flag('alba')?'amanecer':'faro'},...c.l],volver)}
 const [e,t]=pick(OCIOSAS[k]||[['n','…']]);mostrarBark(fmt(t),k,e);
}
let ULTIMA=null;
function irFaro(){
 const U=ULTIMA;ULTIMA=null;
 estadoNuevo('faro');
 const llegar=()=>{G.pant='faro';transicion(render);
  if(U&&!U.v){const L=(U.jefe&&MUERTES[U.jefe])||MUERTES[U.z];if(L){const[q,e,t]=pick(L);setTimeout(()=>mostrarBark(fmt(t),q,e),900)}}};
 if(!M.historia.vistas.faro1&&flag('noche1'))return escena('faro1',llegar);
 llegar();
}
PANT.faro=a=>{
 revisarEncargos();
 const amanece=flag('alba');a.style.setProperty('--fondo',`url(${amanece?FONDOS_ESC.amanecer:FONDOS_ESC.faro})`);
 const cap=CAPITULOS[capitulo()],L=M.encargos.lista||[];
 const tit=TITULOS[M.titulo]?TITULOS[M.titulo].n:'Marcado';
 a.innerHTML=`<div class="hud faro-hud"><span class="rank">${esc(nombreJ())}</span><span class="tag tit">«${tit}»</span><span class="tag">${cap.n} · <b>${cap.t}</b></span><span class="grow"></span><span class="frag" title="Esquirlas: se gastan en el Santuario">◈ ${M.frag}</span><button class="chip" data-op="menu" title="Opciones (Esc)">⚙ Opciones</button></div>
 <div class="scr faro">
  <div class="faro-escena">${PJS.filter(p=>p.si()).map(p=>`<button class="pj" data-pj="${p.k}" style="left:${p.x}%" title="Hablar con ${QUIEN[p.k]}"><span class="spr s-${p.k}${p.k==='dorian'?' flip':''}"></span><span class="pj-n">${QUIEN[p.k]}</span>${charlaNueva(p.k)?'<b class="excl">!</b>':''}</button>`).join('')}
   <button class="mural-mini" id="mural" title="El mural del Faro">${LETRAS.map(x=>`<b class="${x.ok()?'on':''}">${x.ok()?x.l:'·'}</b>`).join('')}</button></div>
  <div class="faro-panel">
   <button class="btn partir" id="partir">Partir hacia el Umbral</button>
   <div class="faro-menu"><button class="btn ghost" id="sant">Santuario <span class="frag">◈</span></button><button class="btn ghost" id="cod">Códice</button><button class="btn ghost" id="est">Estado</button><button class="btn ghost" id="mur">Mural</button></div>
   <div class="encargos"><h4>Encargos de hoy</h4>${L.map(e=>{const d=ENCARGOS[e.id];if(!d)return '';return `<div class="enc ${e.ok?'ok':''}"><span>${d.n}</span><span class="pbar"><i style="width:${Math.min(100,(e.prog||0)/d.meta*100)}%"></i></span><em>${e.ok?'✓':`${e.prog||0}/${d.meta} · +${d.r} ◈`}</em></div>`}).join('')||'<p class="hint">Vuelve mañana.</p>'}<small class="hint">Se renuevan cada día.</small></div>
  </div>
 </div>`;
 a.querySelectorAll('[data-pj]').forEach(b=>b.onclick=()=>hablar(b.dataset.pj));
 $('#partir').onclick=()=>{G.pant='partir';transicion(render)};
 $('#sant').onclick=()=>{G.volver='faro';G.pant='santuario';transicion(render)};
 $('#cod').onclick=()=>{G.volver='faro';G.pant='codice';transicion(render)};
 $('#est').onclick=()=>{G.volver='faro';G.pant='estado';transicion(render)};
 $('#mur').onclick=$('#mural').onclick=()=>{G.pant='mural';transicion(render)};
};
PANT.mural=a=>{
 a.style.setProperty('--fondo',`url(${flag('alba')?FONDOS_ESC.amanecer:FONDOS_ESC.faro})`);
 const todo=letrasCompletas();
 a.innerHTML=`<div class="scr center mural-scr ${flag('alba')?'alba':''}"><p class="sub px" style="color:var(--gold)">El nombre perdido</p>
  <div class="mural ${todo?'lleno':''}">${LETRAS.map(x=>`<div class="letra ${x.ok()?'on':''}"><b>${x.ok()?x.l:'?'}</b><span>${x.ok()?'Encendida':x.d()}</span></div>`).join('')}</div>
  <p class="hint mural-q">${flag('alba')?'Ya ha amanecido. El nombre brilla solo.':todo?'Las cuatro letras arden. Ya sabes cómo se llama. Cuando la tengas delante, díselo.':'«Dicen que el día que se encienda, el Umbral podrá despertar.»'}</p>
  <div class="row"><button class="btn ghost" id="vol">Volver al Faro</button></div></div>`;
 $('#vol').onclick=()=>{G.pant='faro';transicion(render)};
};

/* ============ créditos ============ */
function creditos(fin,desfile){
 if(SIM())return fin&&fin();
 G.credFin=fin;G.credDesfile=!!desfile;G.pant='creditos';transicion(render);
}
PANT.creditos=a=>{
 const sp=G.credDesfile?ORDEN_CODICE.filter(k=>M.codice.nom[k]>0&&!CRIA[k].no):[];
 a.innerHTML=`<div class="scr creditos ${G.credDesfile?'amanece':''}"><div class="cred-rollo">${CREDITOS.map(([t,x])=>t==='t'?`<h1>${x}</h1>`:t==='s'?`<p class="cs">${x}</p>`:t==='h'?`<h4>${x}</h4>`:t==='g'?'<div class="cg"></div>':`<p>${x}</p>`).join('')}
  ${G.credDesfile?`<h4>Criaturas que recordaron su nombre</h4><p>${sp.map(k=>`${(M.codice.nombres[k]||[])[0]||ECOS[k]&&ECOS[k].n||''}`).filter(Boolean).join(' · ')}</p><div class="cg"></div><p class="cs">Buenos días, Alba.</p>`:''}</div>
  ${sp.length?`<div class="desfile">${sp.map((k,i)=>`<span class="spr s-${ECOS[k]&&M.ecos[k]!=null?sprEcoK(k):sprCria(k)}${flipEco(k)?' flip':''}" style="animation-delay:${i*.11}s,${-i*(18/Math.max(8,sp.length))}s"></span>`).join('')}</div>`:''}
  <button class="chip cred-saltar" id="credOk">Continuar ⏭</button></div>`;
 SND.ambiente(6);
 let hecho=false;const fin=()=>{if(hecho)return;hecho=true;const f=G.credFin;G.credFin=null;f?f():irFaro()};
 $('#credOk').onclick=fin;clearTimeout(PANT.creditos.t);PANT.creditos.t=setTimeout(()=>{if(G.pant==='creditos')fin()},window.DEMO?600000:34000);
};
