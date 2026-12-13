"use strict";
/* ============ efectos ============ */
const cv=$('#fxc'),cx=cv.getContext('2d');let parts=[];
function ajustar(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;cx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
addEventListener('resize',ajustar);ajustar();
/* las partículas usan el mismo tamaño de píxel que los sprites (5 px en escritorio) y se alinean a esa rejilla: sin «mixels» */
const PXS=()=>innerWidth<641?3:5;
function chispas(x,y,col,n=18,vel=5){const q=PXS();for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=Math.random()*vel+1;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,l:1,c:col,s:q*(Math.random()<.18?2:1)})}}
function rayo(x1,y1,x2,y2,col){for(let i=0;i<30;i++){const t=i/30;parts.push({x:x1+(x2-x1)*t,y:y1+(y2-y1)*t-Math.sin(t*Math.PI)*60,vx:(Math.random()-.5)*1.5,vy:(Math.random()-.5)*1.5,l:1+t*.4,c:col,s:PXS(),g:.02})}}
/* ============ iluminación de escena (técnica de la oficina: capa de oscuridad perforada con sellos radiales + brillos aditivos) ============ */
const SELLOS=new Map();
function sello(col){let c=SELLOS.get(col);if(c)return c;c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,col.replace('A',1));g.addColorStop(.55,col.replace('A',.45));g.addColorStop(1,col.replace('A',0));x.fillStyle=g;x.fillRect(0,0,32,32);SELLOS.set(col,c);return c}
const OJOS={polilla:'249,194,43',devoto:'168,132,243',relojero:'251,185,84',campana:'255,90,58',campana2:'255,90,58',campana3:'255,120,40',centinela:'255,64,64',larva:'249,194,43',ojo:'48,225,185',cantor:'143,248,226',tejedora:'195,36,84',badajo:'234,79,54',perro:'251,107,29',rastrero:'232,59,59',ahogado:'14,175,155',hilo:'232,59,59',hilandera:'195,36,84',capullo:'232,226,207',reina:'255,214,120',reina2:'255,130,50',tejedoraG:'195,36,84',tejedoraG2:'240,79,120',alba:'143,211,255',alba2:'255,64,64',alba3:'232,226,207',naufrago:'14,175,155',gaviota:'232,59,59',muneca:'240,79,120',farero:'255,214,120',perroC:'251,107,29',dorian:'159,180,200'};
const OSCURO=[.34,.46,.55,.6];
const FIJAS=[[[188,22,'210,220,230',60]],[],[[128,22,'168,132,243',90],[46,72,'249,150,23',34],[190,72,'249,150,23',34]],[]];
function luces(){
 const st=document.querySelector('.stage');if(!st||SIM())return;
 const L=st.querySelector('.luz'),B=st.querySelector('.brillo');if(!L||!B)return;
 const W=st.clientWidth,H=st.clientHeight,k=4,w=Math.ceil(W/k),h=Math.ceil(H/k);
 if(L.width!==w||L.height!==h){L.width=B.width=w;L.height=B.height=h}
 const sr=st.getBoundingClientRect(),t=performance.now()/1000,z=Math.min(3,zonaDe(G.paso));
 const src=[];const en=(el,col,r,a)=>{if(!el)return;const q=el.getBoundingClientRect();if(!q.width)return;src.push([(q.left+q.width/2-sr.left)/k,(q.top+q.height*.45-sr.top)/k,r/k,col,a])};
 const s=Math.max(W/240,H/100),ox=(W-240*s)/2,oy=H-100*s;
 for(const[bx,by,col,r]of FIJAS[z])src.push([(ox+bx*s)/k,(oy+by*s)/k,r*s/k*(1+Math.sin(t*7+bx)*.04),col,.9]);
 en(document.querySelector('#pl>.spr'),'255,214,170',150,.55);
 const sh=document.getElementById('sh');if(sh&&P.shade)en(sh.querySelector('.spr'),'168,132,243',90+P.shade*10,Math.min(1,.35+P.shade*.08));
 for(const[e,id]of[[G.eco,'eco'],[G.eco2,'eco2']])if(e&&ECOS[e.k])en(document.querySelector(`#${id} .spr`),e.k==='farol'?'249,194,43':ECOS[e.k].r===4?'251,185,84':e.br?'143,211,255':'168,132,243',(e.k==='farol'?150:90)*(id==='eco2'?.6:1),id==='eco2'?.45:.8);
 for(const e of G.enemigos){if(e.hp<=0)continue;const el=document.querySelector(`#en-${e.uid} .spr`);en(el,OJOS[e.spr]||'200,200,220',e.def.boss?170:90,.55);if(e.st.burn)en(el,'251,107,29',120,.5+Math.sin(t*13+e.uid)*.15)}
 const lx=L.getContext('2d');lx.globalCompositeOperation='source-over';lx.clearRect(0,0,w,h);lx.fillStyle=`rgba(8,5,16,${OSCURO[z]})`;lx.fillRect(0,0,w,h);
 lx.globalCompositeOperation='destination-out';for(const[x,y,r]of src){lx.globalAlpha=.85;lx.drawImage(sello('rgba(0,0,0,A)'),x-r,y-r,r*2,r*2)}lx.globalAlpha=1;
 const bx=B.getContext('2d');bx.clearRect(0,0,w,h);bx.globalCompositeOperation='lighter';
 for(const[x,y,r,col,a]of src){bx.globalAlpha=Math.min(1,a*.42*(1+Math.sin(t*3+x)*.06));bx.drawImage(sello(`rgba(${col},A)`),x-r*.7,y-r*.7,r*1.4,r*1.4)}bx.globalAlpha=1;
}
(function bucle(){cx.clearRect(0,0,innerWidth,innerHeight);parts=parts.filter(p=>(p.l-=p.d||.028)>0);for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=(p.g??.12);cx.globalAlpha=Math.max(0,Math.min(1,p.l));cx.fillStyle=p.c;const q=p.s>=5?5:p.s;cx.fillRect(Math.round(p.x/q)*q,Math.round(p.y/q)*q,p.s,p.s)}cx.globalAlpha=1;luces();requestAnimationFrame(bucle)})();
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v.replace(/var\((.*)\)/,'$1')).trim()||v;
function centro(id){const el=document.getElementById(id);if(!el)return null;const img=el.querySelector('.spr')||el;const r=img.getBoundingClientRect();return{el,x:r.left+r.width/2,y:r.top+r.height/2}}
function numero(x,y,txt,col,big){const d=document.createElement('div');d.className='pop'+(big?' big':'');d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';d.style.color=col;$('#pops').appendChild(d);setTimeout(()=>d.remove(),950)}
function anim(el,cls){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
function banner(t){const b=$('#banner');b.textContent=t;anim(b,'on')}
function reproducir(){
 const lista=FX.splice(0);if(SIM())return;
 lista.forEach((f,i)=>setTimeout(()=>{
  const c=f.id?centro(f.id):null;
  if(f.k==='hit'){if(f.n>0)SND.play(f.id==='pl'?'herido':'golpe',f.n);else if(f.ab)SND.play('bloqueado')}
  if(f.k==='blk')SND.play('bloqueo');if(f.k==='cura'&&f.n>0)SND.play('cura');if(f.k==='sombra')SND.play('sombra');if(f.k==='tajoSombra'||f.k==='ecoAtk')SND.play('tajoSombra');if(f.k==='fuego')SND.play('fuego');if(f.k==='muere')SND.play('muere');if(f.k==='fase')SND.play('fase');if(f.k==='embiste')SND.play('enemigo');if(f.k==='eco')SND.play('eco');if(f.k==='turno')SND.play('turno');
  if(f.k==='hit'&&c){
   if(f.n>0){numero(c.x+rnd(30)-15,c.y-20,'-'+f.n,f.col?css(f.col):(f.id==='pl'?'#ff6b61':'#fff1d6'),f.n>=20);chispas(c.x,c.y,f.col?css(f.col):(f.id==='pl'?'#c8463f':'#ece5d3'),10+Math.min(30,f.n*2),3+Math.min(6,f.n/3))}
   else if(f.ab)numero(c.x,c.y-20,'bloqueado','#8fb6cf');
   anim(c.el,'shake');anim(c.el,'flash');
   if(f.id==='pl'&&f.n>0){anim($('#app'),'quake');anim(document.body,'hurt')}else if(f.n>=14)anim($('#app'),'quake');
  }
  if(f.k==='blk'&&c){numero(c.x,c.y-30,'+'+f.n+' ⛨','#8fb6cf');chispas(c.x,c.y,'#8fb6cf',10,2)}
  if(f.k==='cura'&&c&&f.n>0){numero(c.x,c.y-30,'+'+f.n,'#86c26f');chispas(c.x,c.y,'#86c26f',14,2)}
  if(f.k==='sombra'){const s=centro('sh')||centro('pl');if(s){chispas(s.x,s.y,'#8a7bff',16,2.5);numero(s.x,s.y-50,'+'+f.n+' sombra','#a99bff')}}
  if(f.k==='reserva'){const s=centro('sh')||centro('pl');if(s)for(let k=0;k<24;k++)parts.push({x:s.x+rnd(60)-30,y:s.y-20,vx:0,vy:1+Math.random()*2,l:1,c:'#5643b8',s:3,g:.05})}
  if(f.k==='sombraCubre'){const p=centro('pl');if(p){chispas(p.x,p.y,'#8a7bff',26,3)}}
  if(f.k==='fuego'&&c)chispas(c.x,c.y+20,'#f08a3a',16,2.5);
  if(f.k==='tajoSombra'&&c){const s=centro('sh')||centro('pl');if(s)rayo(s.x,s.y,c.x,c.y,'#8a7bff')}
  if(f.k==='ecoAtk'&&c){const s=centro(f.de||'eco')||centro('pl');const e=f.de==='eco2'?G.eco2:G.eco;if(s)rayo(s.x,s.y,c.x,c.y,e&&ECOS[e.k]?AFI[ECOS[e.k].af].c:'#b07bff')}
  if(f.k==='eco'){const s=centro(f.de||'eco');if(s)chispas(s.x,s.y,'#b07bff',14,2)}
  if(f.k==='efic'&&c){SND.play(f.m>1?'eficaz':'resiste');flota(c.x,c.y-74,f.m>1?'¡EFICAZ!':'resiste','efic '+(f.m>1?'up':'down'),1000);if(f.m>1)chispas(c.x,c.y,'#fbff86',22,5);if(f.m>1&&typeof bark==='function')bark('eficaz');}
  if(f.k==='nombra'&&c){SND.play('nombrar');flota(c.x,c.y-40,'«'+f.t+'»','nombre-fx'+(f.br?' br':''),2200);for(let k=0;k<46;k++)parts.push({x:c.x+rnd(90)-45,y:c.y+rnd(70)-35,vx:(Math.random()-.5)*1.4,vy:-1-Math.random()*2.6,l:1.4,c:f.br?pick(['#8fd3ff','#fbff86','#ffffff']):pick(['#ffe48a','#fbff86','#ffd25a']),s:PXS(),g:-.01,d:.014});anim($('#app'),'nombrando')}
  if(f.k==='brilla'&&c){SND.play('destello');chispas(c.x,c.y-20,'#fbff86',20,3);chispas(c.x,c.y-20,'#8fd3ff',14,3)}
  if(f.k==='relevo'){SND.play('relevo');anim(document.getElementById('eco'),'relevoIn');const s=centro('eco');if(s)chispas(s.x,s.y,'#f68181',18,3)}
  if(f.k==='texto'&&c)flota(c.x,c.y-64,f.t,'ftxt',1700);
  if(f.k==='quiebre'&&c){SND.play('quiebre');flota(c.x,c.y-86,'¡QUIEBRE!','fqb',1500);chispas(c.x,c.y,'#e8f4ff',46,7);chispas(c.x,c.y,'#9fd0ff',26,4);anim(c.el,'shake');anim($('#app'),'quake');const sp=c.el.querySelector('.spr');if(sp){sp.classList.remove('grieta');void sp.offsetWidth;sp.classList.add('grieta')}}
  if(f.k==='recompone'&&c)flota(c.x,c.y-64,'se recompone','ftxt',1400);
  if(f.k==='embiste'&&c)anim(c.el,'lunge');
  if(f.k==='drena'&&c){SND.play('sombra');const s=centro('sh')||centro('pl');if(s)rayo(s.x,s.y,c.x,c.y,'#5643b8')}
  if(f.k==='nace'&&c)chispas(c.x,c.y,'#86d0ae',24,3);
  if(f.k==='muere'&&c){chispas(c.x,c.y,'#ece5d3',40,6);chispas(c.x,c.y,'#8a7bff',20,4)}
  if(f.k==='fase'){banner(f.t);anim($('#app'),'quake')}
 },i*70));
}
function aviso(t){if(SIM())return;SND.play('error');const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(aviso.t);aviso.t=setTimeout(()=>el.classList.remove('on'),1400)}
function transicion(fn){if(SIM())return fn();const w=$('#wipe');w.className='in';setTimeout(()=>{fn();w.className='out'},290)}
function volarCarta(i){if(SIM())return;SND.play('carta');const el=document.querySelector(`.hand .card[data-i="${i}"]`);if(!el)return;const r=el.getBoundingClientRect();const cl=el.cloneNode(true);cl.classList.remove('nuevo','sel');cl.classList.add('fly');Object.assign(cl.style,{position:'fixed',left:r.left+'px',top:r.top+'px',margin:'0',zIndex:65});document.body.appendChild(cl);requestAnimationFrame(()=>requestAnimationFrame(()=>{cl.style.transform=`translate(${innerWidth/2-r.left-r.width/2}px,${innerHeight*.36-r.top-r.height/2}px) scale(1.12)`;cl.style.opacity='0'}));setTimeout(()=>cl.remove(),480)}


/* texto flotante sobre una unidad */
function flota(x,y,txt,cls,ms){const d=document.createElement('div');d.className=cls;d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';$('#pops').appendChild(d);setTimeout(()=>d.remove(),ms)}
/* aviso positivo arriba a la derecha (nuevo Eco, encargo, título, mural…) */
function nota(tit,txt,col){if(SIM()||window.DEMO)return;const el=document.createElement('div');el.className='logro nota';if(col)el.style.setProperty('--nc',col);el.innerHTML=`<small>${tit}</small><b>${txt}</b>`;$('#logros').appendChild(el);setTimeout(()=>el.remove(),4200)}
/* ============ cut-in de las Artes finales, al estilo manga ============ */
function cutin(k,fin,quieto){
 if(SIM()){fin&&fin();return}
 SND.play('arte');const d=C[k],don=G.don||'penumbra';
 const ov=document.createElement('div');ov.id='cutin';ov.style.setProperty('--c',DONES[don].c);
 ov.innerHTML=`<div class="ci-lineas"></div><div class="ci-banda">${typeof tieneArte==='function'&&tieneArte(DONES[don].spr)?`<div class="ci-ret ci-spr"><span class="spr s-${G.despertar&&tieneArte(DONES[don].spr+'_d')?DONES[don].spr+'_d':DONES[don].spr}"></span></div>`:`<div class="ci-ret ret-tu-${don}-e"></div>`}<div class="ci-txt"><small>ARTE FINAL</small><b>${d.n}</b><span>${nombreJ()} · ${DONES[don].n}</span></div></div><div class="ci-flash"></div>`;
 document.body.appendChild(ov);
 if(quieto)return;
 setTimeout(()=>ov.classList.add('sale'),1300);
 setTimeout(()=>{ov.remove();anim($('#app'),'quake');fin&&fin()},1620);
}
/* ============ evolución de un Eco ============ */
function evolucionFX(k,fin){
 if(SIM()||!ECOS[k]){fin&&fin();return}
 const br=!!M.brillo[k],a=k+(br?'_b':''),b=k+(br?'_be':'_e'),fl=flipEco(k)?' flip':'';
 const ov=document.createElement('div');ov.id='evo';
 ov.innerHTML=`<div class="ev-luz"></div><div class="ev-spr"><div class="spr s-${a}${fl} viejo"></div><div class="spr s-${b}${fl} nuevo"></div></div><div class="ev-txt">¿Eh? ¡<b>${ECOS[k].n}</b> está cambiando!</div><div class="row"><button class="btn" id="evok" hidden>Continuar</button></div>`;
 document.body.appendChild(ov);SND.play('evolucion');requestAnimationFrame(()=>ov.classList.add('cambia'));
 setTimeout(()=>{ov.classList.add('hecho');ov.querySelector('.ev-txt').innerHTML=`¡<b>${ECOS[k].n}</b> se ha convertido en <b style="color:var(--r4)">${ECOS[k].evo}</b>!`;
  const r=ov.querySelector('.ev-spr').getBoundingClientRect();chispas(r.left+r.width/2,r.top+r.height/2,'#fbff86',60,7);
  const bt=ov.querySelector('#evok');bt.hidden=false;bt.focus();bt.onclick=()=>{ov.remove();fin&&fin()}},2350);
 logro('evo');
}
function evolucionesPend(fin){const L=(G.evoluciones||[]).splice(0);const sig=()=>{const k=L.shift();if(!k)return fin&&fin();evolucionFX(k,sig)};sig()}
