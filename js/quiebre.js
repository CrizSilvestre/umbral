"use strict";
/* ============ v6 · Quiebre ============
 Every enemy wears a Coraza made of pips. Each hit you land breaks one (effective hits break two;
 your shadow and your Espinas count too, your Ecos do not). When the Coraza reaches 0 the enemy is
 QUEBRADO: it loses its next action and takes +50 % damage until your next turn ends.
 Then it pulls itself together with a slightly thicker Coraza. */
const QB_TIP='Coraza: cada golpe rompe una pieza (los eficaces, dos; tu sombra y tus Espinas también cuentan). A cero, queda Quebrado: pierde su próxima acción y recibe un 50 % más de daño hasta el final de tu siguiente turno.';
function corazaBase(e){
 const d=e.def,z=Math.min(3,zonaDe(G.paso));
 if(d.mini)return 2;
 if(d.boss)return 7+z+(G.grieta>=4?1:0);
 if(d.elite)return 5+Math.floor(z/2)+(G.grieta>=4?1:0);
 return 3+Math.floor((z+1)/2);
}
(()=>{const base=nuevoEnemigo;nuevoEnemigo=function(){const e=base.apply(this,arguments);if(e&&e.def){e.qbMax=corazaBase(e);e.qb=e.qbMax;e.quebrado=0}return e}})();
function romperCoraza(t){
 t.qb=0;t.quebrado=1;t.qbHasta=G.turno+1;t.st.aturdido=1;G.stats.quiebres=(G.stats.quiebres||0)+1;
 FX.push({k:'quiebre',id:idDe(t)});
 if(!SIM()){M.total.quiebres=(M.total.quiebres||0)+1;if(!M.historia.f.tutoQuiebre){M.historia.f.tutoQuiebre=1;guardarMeta();setTimeout(()=>nota('Quiebre','Rompiste su Coraza: pierde su próxima acción y recibe un 50 % más de daño hasta el final de tu siguiente turno.','#9fd0ff'),900)}}
}
function picarCoraza(t,n){
 if(window.SIN_QUIEBRE||!t||t===P||t.hp<=0||!t.qbMax||t.quebrado||n<=0)return;
 t.qb=Math.max(0,t.qb-n);if(t.qb===0)romperCoraza(t);
}
// hits: the shot itself is +50 % on a broken enemy, and every hit from your side chips the Coraza
(()=>{const base=hit;hit=function(t,b,de,af){
 const deP=de===undefined||de===P,lado=deP||de===NEUTRO;
 if(t&&t!==P&&t.quebrado&&lado&&b>0)b=Math.ceil(b*1.5);
 const vivo=t&&t!==P&&t.hp>0;
 const r=base.call(this,t,b,de,af);
 if(vivo&&lado&&b>0&&t.hp>0&&!G._ecoGolpe){const a=af===undefined?(deP?afJugador():null):af;picarCoraza(t,efic(a,t.af)>1?2:1)}
 return r}})();
// Ecos hit hard but do not crack the Coraza (otherwise Lazo breaks everything)
(()=>{const base=ecoGolpe;ecoGolpe=function(){G._ecoGolpe=1;try{return base.apply(this,arguments)}finally{G._ecoGolpe=0}}})();
// Espinas: when an enemy hits you and gets pricked, that counts as a hit as well
(()=>{const base=directo;directo=function(t,n,col){const vivo=t&&t!==P&&t.hp>0;base.apply(this,arguments);if(vivo&&col==='var(--iron)'&&t.hp>0)picarCoraza(t,1)}})();
// recovery at the start of the player's turn once the broken window is over
(()=>{const base=inicioTurno;inicioTurno=function(){
 base.apply(this,arguments);
 if(G.pant!=='combate')return;
 let c=false;for(const e of alive())if(e.quebrado&&G.turno>e.qbHasta){e.quebrado=0;e.qbMax+=e.def.boss?2:1;e.qb=e.qbMax;FX.push({k:'recompone',id:idDe(e)});c=true}
 if(c&&!SIM()){render();reproducir()}
}})();
// UI: Coraza pips in the enemy's status row and "Quebrado" as its intent
(()=>{const base=estados;estados=function(u,esJ){const h=base.apply(this,arguments);if(esJ||!u||!u.qbMax||u.hp<=0)return h;
 const pips=u.quebrado?`<span class="qb rota" title="${QB_TIP}">QUEBRADO</span>`:`<span class="qb" title="${QB_TIP}">${u.qbMax<=9?Array.from({length:u.qbMax},(_,i)=>`<i class="${i<u.qb?'on':''}"></i>`).join(''):`<i class="on"></i><b>${u.qb}</b>`}</span>`;
 return h.replace(/<span class="st aturdido"[^>]*>[^<]*<\/span>/,u.quebrado?'':'$&').replace('<div class="sts">','<div class="sts">'+pips)}})();
(()=>{const base=intencion;intencion=function(e){if(e&&e.quebrado&&e.st.aturdido)return '<div class="intent"><span class="it deb qbi">✶ Quebrado</span></div>';return base.apply(this,arguments)}})();
// sprite cracks while broken
(()=>{const base=PANT.combate;PANT.combate=function(){const r=base.apply(this,arguments);try{for(const e of G.enemigos){const el=document.getElementById('en-'+e.uid);if(el)el.classList.toggle('quebrado',!!(e.quebrado&&e.hp>0))}}catch(x){}return r}})();
