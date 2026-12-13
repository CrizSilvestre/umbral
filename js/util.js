"use strict";
/* ============ utilidades ============ */
const $=s=>document.querySelector(s);
/* chance: Math.random, or a reproducible stream (mulberry32) while a seed is active */
let _semA=null,_stA=0;
const hashStr=s=>{let h=2166136261>>>0;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h>>>0};
function azar(){if(_semA===null)return Math.random();_stA=(_stA+0x6D2B79F5)|0;let t=Math.imul(_stA^(_stA>>>15),1|_stA);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}
/* runs fn with the run's seed (if there is one) + a label: the same map, rewards and shops for whoever plays that seed */
function conSemilla(etq,fn){const sem=typeof G!=='undefined'&&G&&G.semilla;if(!sem)return fn();const prev=[_semA,_stA];_semA=sem;_stA=hashStr(sem+'|'+etq);try{return fn()}finally{_semA=prev[0];_stA=prev[1]}}
const rnd=n=>Math.floor(azar()*n);
const pick=a=>a[rnd(a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const SIM=()=>window.SIM===true;
const sleep=ms=>SIM()?Promise.resolve():new Promise(r=>setTimeout(r,ms/((typeof M!=='undefined'&&M.opt&&M.opt.vel)||1)));
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let uid=0;

