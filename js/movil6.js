"use strict";
/* ============ v6 · mobile combat: fanned hand, tap to inspect, second tap to play ============ */
const MOVIL6=matchMedia('(max-width:640px)');
const TACTIL6=matchMedia('(hover:none),(pointer:coarse)');
function abanico6(){
 const h=document.querySelector('.hand');if(!h)return;
 const cs=[...h.querySelectorAll('.card')],n=cs.length;if(!n)return;
 const W=Math.min(h.clientWidth||360,innerWidth-12),cw=96,esp=n>1?Math.min(58,(W-cw-64)/(n-1)):0;
 cs.forEach((c,i)=>{const o=i-(n-1)/2;c.style.setProperty('--x',(o*esp).toFixed(1)+'px');c.style.setProperty('--r',(o*(n>6?2.2:3)).toFixed(1)+'deg');c.style.setProperty('--y',(o*o*1.8).toFixed(1)+'px');c.style.zIndex=String(10+i)});
}
(()=>{const base=PANT.combate;PANT.combate=function(a){
 const r=base.apply(this,arguments);
 try{
  abanico6();
  if(MOVIL6.matches&&G.sel!=null&&P.mano[G.sel]){const hr=document.querySelector('.handrow');if(hr){const d=C[P.mano[G.sel].k];const t=document.createElement('div');t.className='toque6';t.textContent=necesitaObjetivo(d)&&alive().length>1?'Toca a un enemigo':'Toca otra vez para jugar';hr.appendChild(t)}}
  if(TACTIL6.matches){
   const root=a||document;
   root.querySelectorAll('.hand .card').forEach(b=>b.onclick=ev=>{
    ev.stopPropagation();const i=+b.dataset.i;if(G.ocupado||!P.mano[i])return;
    if(G.sel!==i){G.sel=i;G.modoNombrar=false;SND.play('carta');render();return}
    const d=C[P.mano[i].k];
    if(necesitaObjetivo(d)&&alive().length>1){aviso('Toca a un enemigo para jugarla');return}
    jugar(i);
   });
   const st=root.querySelector('.stage');
   if(st)st.addEventListener('click',ev=>{if(G.sel!=null&&!ev.target.closest('.foe')&&!ev.target.closest('button')){G.sel=null;render()}});
  }
 }catch(e){console.warn('movil6',e)}
 return r}})();
addEventListener('resize',()=>{if(G&&G.pant==='combate')abanico6()});

/* ============ v6 · mantener pulsada una carta (o clic derecho) la amplía para leerla ============ */
(()=>{
 let t=null,x0=0,y0=0,abierta=false,suprimir=0;
 const cerrar=()=>{const o=document.querySelector('.zoom6');if(o)o.remove();abierta=false};
 const abrir=card=>{
  const k=card.dataset.k;if(!k||!C[k]||abierta)return;
  const o=document.createElement('div');o.className='zoom6';
  const kw=kwHTML(k).replace('class="kw"','class="kw6"');
  o.innerHTML=`<div class="zoom6-c">${cartaHTML(k,{up:card.classList.contains('up'),tag:'div'})}</div>${kw}<small>Toca para cerrar</small>`;
  let dentro=false;
  o.addEventListener('pointerdown',()=>{dentro=true});
  o.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();if(dentro)cerrar()});
  o.addEventListener('contextmenu',e=>e.preventDefault());
  document.body.appendChild(o);abierta=true;suprimir=Date.now();
  if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){}
 };
 const cancelar=()=>{clearTimeout(t);t=null};
 document.addEventListener('pointerdown',e=>{
  if(abierta)return;
  const c=e.target.closest&&e.target.closest('.card[data-k]');if(!c||e.button>0)return;
  x0=e.clientX;y0=e.clientY;cancelar();t=setTimeout(()=>{t=null;abrir(c)},420);
 },true);
 document.addEventListener('pointermove',e=>{if(t&&Math.hypot(e.clientX-x0,e.clientY-y0)>14)cancelar()},true);
 document.addEventListener('pointerup',cancelar,true);
 document.addEventListener('pointercancel',cancelar,true);
 // el clic que sigue a una pulsación larga no debe jugar ni elegir la carta
 document.addEventListener('click',e=>{if(suprimir&&Date.now()-suprimir<1500&&!e.target.closest('.zoom6')){e.stopPropagation();e.preventDefault();suprimir=0}},true);
 document.addEventListener('contextmenu',e=>{
  const c=e.target.closest&&e.target.closest('.card[data-k]');if(!c)return;
  e.preventDefault();cancelar();abrir(c);
 },true);
 document.addEventListener('keydown',e=>{if(abierta&&e.key==='Escape')cerrar()},true);
})();

/* ============ v6 · sin parpadeo al redibujar la misma pantalla ============ */
(()=>{const base=render;render=function(){
 const a=document.getElementById('app'),mismo=render.prev===G.pant;
 if(a)a.classList.toggle('mismo',mismo);
 const r=base.apply(this,arguments);render.prev=G.pant;
 if(SIM()||!a)return r;
 try{
  // la luz del combate se pinta al momento, sin esperar al siguiente cuadro
  if(G.pant==='combate'&&typeof luces==='function')luces();
  // las animaciones de los sprites siguen en su fase, no vuelven al primer cuadro
  const t=performance.now()/1000;
  a.querySelectorAll('.spr').forEach(el=>{const d=parseFloat(getComputedStyle(el).getPropertyValue('--dur'))||.9;el.style.animationDelay=`-${(t%d).toFixed(3)}s,0s,0s`});
 }catch(e){}
 return r}})();
