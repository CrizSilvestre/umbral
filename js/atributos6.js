"use strict";
/* ============ v6 · Niveles y atributos: cada nivel da 1 punto automático (el del Don) y 2 para repartir ============ */
const ATRS={
 vigor:{n:'Vigor',i:'♥',c:'#e07a7a',d:'+2 PV máximos (y te curas 2) por punto.',ef:v=>`+${2*v} PV máx.`},
 fuerza:{n:'Fuerza',i:'⚔',c:'#e8a35a',d:'Tus golpes y tu Quemadura hacen +4 % de daño por punto.',ef:v=>`+${4*v} % daño`},
 guardia:{n:'Guardia',i:'⛨',c:'#8fb0d8',d:'Ganas +2 % de bloqueo por punto, y +1 de bloqueo al empezar cada combate por punto.',ef:v=>`+${2*v} % bloqueo · +${v} inicial`},
 mente:{n:'Mente',i:'☾',c:'#b48cf0',d:'Cada 2 puntos empiezas cada combate con +1 de Sombra. Cada 3, robas 1 carta más en el primer turno. Cada 6, +1 de energía en el primer turno.',ef:v=>`+${Math.floor(v/2)} Sombra · +${Math.floor(v/3)} carta${Math.floor(v/3)===1?'':'s'}${v>=6?' · +'+Math.floor(v/6)+' energía':''}`},
 velocidad:{n:'Velocidad',i:'➶',c:'#7fd6b5',d:'+2 % de probabilidad de esquivar un golpe enemigo por punto (máx. 20 %).',ef:v=>`${Math.min(20,2*v)} % esquiva`}
};
const ATR_DON={penumbra:'mente',brasa:'fuerza',bastion:'vigor',lazo:'velocidad'};
const ATR_LIBRES=2;
/* Esencia acumulada para cada nivel (el 1 es el inicial); después del último, cada 26 más */
const NIVELES6=[0,0,10,24,42,64,90,120];
const esNivel=n=>n<NIVELES6.length?NIVELES6[n]:NIVELES6[NIVELES6.length-1]+32*(n-NIVELES6.length+1);
function atrP(){if(!P)return {};if(!P.atr)P.atr={vigor:0,fuerza:0,guardia:0,mente:0,velocidad:0};if(!P.nivel)P.nivel=1;if(P.ptsAtr==null)P.ptsAtr=0;return P.atr}
const atr=k=>(P&&P.atr&&P.atr[k])||0;
function sumarAtr(k,n){atrP();P.atr[k]=(P.atr[k]||0)+n;if(k==='vigor'){P.max+=2*n;P.hp=Math.max(1,Math.min(P.max,P.hp+2*n))}}

(()=>{const base=estadoNuevo;estadoNuevo=function(){const r=base.apply(this,arguments);if(P){P.atr=null;P.nivel=1;P.ptsAtr=0;atrP()}return r}})();

/* subir de nivel después de comprobar el rango */
function subirNiveles(seguir){
 atrP();if(!G.don){return seguir()}
 let subidas=0;while(P.es>=esNivel(P.nivel+1)){P.nivel++;subidas++}
 if(!subidas&&!(P.ptsAtr>0))return seguir();
 const auto=ATR_DON[G.don]||'vigor';if(subidas){sumarAtr(auto,subidas);P.ptsAtr+=ATR_LIBRES*subidas}
 if(SIM()){repartirBot();return seguir()}
 G.atrSub={auto,n:subidas,seguir,ini:Object.assign({},P.atr),pend:P.ptsAtr,asig:{}};
 G.pant='atributos';SND.play('nivel');transicion(render);
}
function repartirBot(){const pref=G.atrBot||['vigor','fuerza','guardia','vigor','fuerza','velocidad'];let i=0;while(P.ptsAtr>0){sumarAtr(pref[(P.nivel+i)%pref.length],1);P.ptsAtr--;i++}}
(()=>{const base=chequearRango;chequearRango=function(seguir){return base.call(this,()=>subirNiveles(seguir))}})();

/* efectos en combate */
(()=>{const base=hit;hit=function(t,b,de=P,af){
 if(t&&t!==P&&de===P&&b>0&&atr('fuerza'))b=Math.round(b*(1+.04*atr('fuerza')));
 if(t===P&&de!==P&&de!==NEUTRO&&b>0&&atr('velocidad')&&P.hp>0&&Math.random()<Math.min(.2,.02*atr('velocidad'))){FX.push({k:'texto',id:'pl',t:'¡Esquivas!'});return 0}
 return base.call(this,t,b,de,af)}})();
(()=>{const base=directo;directo=function(t,n,col){if(t&&t!==P&&col==='var(--ember)'&&n>0&&atr('fuerza'))n=Math.round(n*(1+.04*atr('fuerza')));return base.call(this,t,n,col)}})();
(()=>{const base=block;block=function(n){if(n>0&&atr('guardia'))n=Math.round(n*(1+.02*atr('guardia')));return base.call(this,n)}})();
(()=>{const base=inicioTurno;inicioTurno=function(){
 const prim=G.turno===0,m=atr('mente');
 if(prim&&m>=6)P.energiaExtra=(P.energiaExtra||0)+Math.floor(m/6);
 const r=base.apply(this,arguments);
 if(prim&&alive().length&&G.pant==='combate'&&(m>=2||atr('guardia'))){if(atr('guardia'))P.block+=atr('guardia');if(m>=2)shade(Math.floor(m/2));if(m>=3)draw(Math.floor(m/3));render()}
 return r}})();

/* pantalla de reparto */
PANT.atributos=a=>{const S=G.atrSub;if(!S){G.pant='mapa';return render()}
 const A=atrP(),don=DONES[G.don];
 a.innerHTML=`<div class="scr center despertar atr6" style="--c:${don.c}"><div class="sistema"><b>[ ${S.n>1?'SUBES '+S.n+' NIVELES':S.n?'SUBES DE NIVEL':'PUNTOS SIN REPARTIR'} · NIVEL ${P.nivel} ]</b><span>${S.n?`Tu Don <b style="color:${don.c}">${don.n}</b> te da <b>+${S.n} ${ATRS[S.auto].n}</b> por sí solo. `:''} Reparte tus puntos libres: duran el resto de la noche.</span></div>
 <div class="atr-pts">Puntos libres: <b>${P.ptsAtr}</b></div>
 <div class="atr-lista">${Object.entries(ATRS).map(([k,d])=>{const v=A[k]||0,asg=S.asig[k]||0;return `<div class="atr-f${k===S.auto?' auto':''}" style="--ac:${d.c}"><span class="atr-i">${d.i}</span><span class="atr-n">${d.n}${k===S.auto?' <small>de tu Don</small>':''}</span><span class="atr-d">${d.d}</span><span class="atr-e">${d.ef(v)}</span><span class="atr-ctl"><button class="atr-b" data-menos="${k}" ${asg?'':'disabled'} aria-label="Quitar punto de ${d.n}">−</button><b class="atr-v">${v}${asg?`<i>+${asg}</i>`:''}</b><button class="atr-b" data-mas="${k}" ${P.ptsAtr?'':'disabled'} aria-label="Añadir punto a ${d.n}">+</button></span></div>`}).join('')}</div>
 <div class="atr-acc"><button class="btn" id="atr-ok" ${P.ptsAtr?'disabled':''}>${P.ptsAtr?'Reparte todos los puntos':'Confirmar'}</button></div></div>`;
 a.querySelectorAll('[data-mas]').forEach(b=>b.onclick=()=>{const k=b.dataset.mas;if(P.ptsAtr<=0)return;sumarAtr(k,1);P.ptsAtr--;S.asig[k]=(S.asig[k]||0)+1;SND.play('carta');render()});
 a.querySelectorAll('[data-menos]').forEach(b=>b.onclick=()=>{const k=b.dataset.menos;if(!S.asig[k])return;sumarAtr(k,-1);P.ptsAtr++;S.asig[k]--;SND.play('carta');render()});
 const ok=a.querySelector('#atr-ok');if(ok)ok.onclick=()=>{if(P.ptsAtr)return aviso('Te quedan puntos por repartir');const sg=S.seguir;G.atrSub=null;const L=Object.entries(S.asig).filter(([,n])=>n).map(([k,n])=>`<b style="color:${ATRS[k].c}">+${n} ${ATRS[k].n}</b>`);runas([`<b>[ Nivel ${P.nivel}. ]</b>`,`${S.n?ATRS[S.auto].n+' +'+S.n+' (Don)':''}${L.length?(S.n?' · ':'')+L.join(' · '):''}.`],sg)};
};

/* insignia de nivel en el HUD y ficha de atributos */
(()=>{const base=hud;hud=function(){const h=base.apply(this,arguments);if(!P||!G.don)return h;atrP();const sig=esNivel(P.nivel+1);return h.replace('<span class="rank">',`<button class="nv6" data-atr title="Atributos · siguiente nivel con ${sig} de Esencia">Nv ${P.nivel}</button><span class="rank">`)}})();
function fichaAtr(){
 const o=document.createElement('div');o.className='copiar-ov atr-ficha';const A=atrP();
 o.innerHTML=`<div class="atr-box"><b class="atr-tit">NIVEL ${P.nivel} · ATRIBUTOS</b><small>Siguiente nivel: ${P.es} / ${esNivel(P.nivel+1)} de Esencia</small>${Object.entries(ATRS).map(([k,d])=>`<div class="atr-fila" style="--ac:${d.c}"><span class="atr-i">${d.i}</span><span class="atr-n">${d.n}</span><b>${A[k]||0}</b><span class="atr-e">${d.ef(A[k]||0)}</span></div>`).join('')}<button class="btn" data-cerrar>Cerrar</button></div>`;
 o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-cerrar]'))o.remove()});document.body.appendChild(o);
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-atr]');if(b){e.stopPropagation();fichaAtr()}},true);

/* el Umbral crece contigo: +3 % de vida enemiga por nivel por encima del 1 */
(()=>{const base=nuevoEnemigo;nuevoEnemigo=function(k,mult){const e=base.apply(this,arguments);const nv=(P&&P.nivel)||1;if(e&&nv>1){const f=1+.03*(nv-1);e.max=Math.round(e.max*f);e.hp=Math.round(e.hp*f)}return e}})();

/* partidas guardadas de antes de los niveles: al volver al mapa se reparten los niveles pendientes */
(()=>{const base=PANT.mapa;PANT.mapa=function(a){const r=base.apply(this,arguments);try{if(!SIM()&&!window.DEMO&&P&&G.don&&!G.atrSub){atrP();if(P.es>=esNivel(P.nivel+1)||P.ptsAtr>0)setTimeout(()=>{if(G.pant==='mapa'&&!G.atrSub)subirNiveles(()=>{G.pant='mapa';render()})},400)}}catch(e){}return r}})();
