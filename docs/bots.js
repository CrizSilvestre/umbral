/* Bots de simulación para medir la dificultad de Umbral v6 (no van en el juego publicado).
   Uso, en la consola de la página del juego:
     await fetch('docs/bots.js').then(r=>r.text()).then(t=>(0,eval)(t));
     await BOTS.lote('penumbra',{n:30})                                   // noche nueva, sin Ecos, rango E
     await BOTS.lote('lazo',{n:30,ecos:['rastrero','lobo'],v:2,rangoDon:2,fondo:true})
   El bot «listo» lee los números de cada carta (daño, bloqueo, Sombra, Quemadura…), nombra a las
   criaturas en cuanto puede, bloquea según las intenciones y elige el camino según su vida.
   Con fondo:true, tras la Campana baja al Fondo y se enfrenta a Alba. */
(function(){
const num=(re,t)=>{const m=t.match(re);return m?+m[1]:0};
const txt=c=>C[c.k].d.replace(/\{(\d+)\}/g,(_,x)=>c.up?Math.ceil(x*1.4):x);
const atkEntrante=()=>alive().reduce((s,e)=>{const m=e.int;if(!m||!m.a||e.st.aturdido)return s;let d=m.a+(e.st.str||0);if(e.st.weak)d=Math.floor(d*.75);if(P.st.vul)d=Math.floor(d*1.5);return s+d*(m.x||1)},0);
function valor(c,ctx){
 const d=C[c.k],t=txt(c);if(d.t==='cur')return -1;
 if(d.story)return 500;
 if(d.ult)return 300;
 if(d.t==='pow')return P.pow[c.k]?2:90;
 const vv=x=>c.up?Math.ceil(x*1.4):x,S=P.shade,falta=ctx.falta||0;
 const ESP={eclipse:()=>S>=5?vv(3)*S-S*1.2:0,hambre:()=>S>=4?vv(24)-4.8:vv(8)*.8,eclipsetotal:()=>S>=4?vv(4)*S*ctx.al.length-S*1.2:0,
  tajoreflejo:()=>vv(3)+S,filo:()=>S>=3?vv(11):vv(7),abrazo:()=>Math.min(vv(2)*S,falta)*1.3,doblefondo:()=>(S+vv(1))*2.2,
  conjunto:()=>vv(5)+(S?dmgSombra():0),sumergir:()=>Math.min(vv(6),falta)*1.3+(S>=3?S*.8:0),embestida:()=>P.block,ariete:()=>P.block+vv(6),atrincherar:()=>Math.min(P.block,falta)*1.3+P.block*.3};
 if(ESP[c.k])return Math.max(1,ESP[c.k]());
 const veces=/tres veces/.test(t)?3:/dos veces/.test(t)?2:1;
 const aoe=/a todos/i.test(t)?ctx.al.length:1;
 const dmg=num(/[Ii]nflige (\d+)/,t)*veces,blq=num(/(\d+) de bloqueo/,t);
 let s=dmg*aoe+Math.min(blq,ctx.falta)*1.3+(ctx.falta>0?0:blq*.15);
 s+=num(/(\d+) de Sombra/,t)*(G.don==='penumbra'?(BOTS.sombraV||4):1);
 s+=num(/(\d+) de Quemadura/,t)*(G.don==='brasa'?2.2:1.2)*aoe;
 s+=num(/(\d+) de Espinas/,t)*1.6;
 s+=num(/[Rr]oba (\d+)/,t)*4;
 s+=num(/(\d+) de Débil/,t)*3+num(/(\d+) de Vulnerable/,t)*3;
 if(/\bEco\b/.test(t)&&(G.eco||G.eco2))s+=8;
 if(/energía/.test(t))s+=6;
 if(/Relevo/.test(t))s+=G.eco2?6:-5;
 return s||6;
}
const peligro=e=>(e.int&&e.int.a||0)*(e.int&&e.int.x||1);
function objetivo(c){
 const d=C[c.k],al=alive();
 if(d.story)return al.find(e=>e.k===STORY_OBJ[c.k])||al[0];
 const dmg=num(/[Ii]nflige (\d+)/,txt(c));
 const mata=al.filter(e=>!puedeNombrar(e)).find(e=>dmg>=e.hp+e.block);
 if(mata)return mata;
 return al.slice().sort((a,b)=>peligro(b)-peligro(a)||a.hp-b.hp)[0];
}
async function turno(st){
 for(let g=0;g<30&&G.pant==='combate';g++){
  const al=alive();if(!al.length)break;
  const nb=al.find(e=>puedeNombrar(e));
  if(nb&&P.energy>=costeNombrar()){nombrar(nb);st.nombres++;continue}
  if(G.don==='lazo'&&G.eco2&&!P.relevoT&&Math.random()<.5){relevo();st.relevos++}
  const ctx={falta:Math.max(0,atkEntrante()-P.block),al};
  let mejor=-1,ms=0;
  P.mano.forEach((c,i)=>{const d=C[c.k];if(d.c>P.energy||(G.tara==='juramento'&&P.jugadas>=4))return;const s=valor(c,ctx);if(s>ms){ms=s;mejor=i}});
  if(mejor<0)break;
  const c=P.mano[mejor];if(C[c.k].ult)st.artes++;
  if(!jugar(mejor,objetivo(c)))break;
 }
}
function mapa(){
 const op=(typeof alcanzables==='function'?alcanzables():G.mapa[G.paso].map((_,k)=>k)).map(k=>G.mapa[G.paso][k]),pct=P.hp/P.max,has=t=>op.includes(t);
 for(const t of['guardian','jefe','alba','historia'])if(has(t))return t;
 if(has('cofre'))return 'cofre';
 if(has('errante')&&pct>=.4)return 'errante';
 if(has('ruina')&&pct>=.6)return 'ruina';
 if(has('descanso')&&pct<.6)return 'descanso';
 if(has('tienda')&&P.ceniza>=75&&pct>=.45)return 'tienda';
 if(has('elite')&&pct>=.7)return 'elite';
 if(has('evento')&&pct<.5)return 'evento';
 if(has('combate'))return 'combate';
 if(has('evento'))return 'evento';
 return op[0];
}
function puntCarta(k){const d=C[k];return valor({k,up:false},{falta:8,al:[1,2]})+(d.cls===G.don?10:0)+(d.av?8:0)+(d.rar||1)*3}
function recompensa(opt){
 const r=G.recompensa;
 if(r.reliquias&&r.reliquias.length&&!r.relTomada)recompensaReliquia(r.reliquias[0]);
 if(opt.fondo&&G.tipoCombate==='jefe'&&!G.bajado){G.bajado=1;plantillaZona(3,null).forEach(p=>{G.mapa.push(p);G.zmap.push(3)})}
 const tengo=k=>P.deck.some(c=>c.k===k);
 const ops=r.opciones.filter(k=>!(C[k].t==='pow'&&tengo(k))).sort((a,b)=>puntCarta(b)-puntCarta(a));
 const k=ops[0];
 recompensaCarta(k&&(P.deck.length<20||puntCarta(k)>28)?k:null);
}
function descanso(){
 if(P.hp<P.max*.65)return descansar();
 const c=P.deck.map((c,i)=>[c,i]).filter(([c])=>!c.up&&C[c.k].t!=='cur'&&C[c.k].cls).sort((a,b)=>(C[b[0].k].rar||1)-(C[a[0].k].rar||1))[0];
 if(c)return templar(c[1]);
 descansar();
}
function evento(){
 const o=G.ev.op.filter(x=>!x.dis),pct=P.hp/P.max;let el=o[0];
 if(G.ev.id==='sombra')el=o.find(x=>/Sacud/.test(x.t))||el;
 if(G.ev.id==='altar'&&pct<.5)el=o[o.length-1];
 if(G.ev.id==='estatua'&&P.max<60)el=o[o.length-1];
 if(G.ev.id==='vasos')el=o[o.length-1];
 if(pct<.5){const h=o.find(x=>/\+\d+ PV/.test(x.t));if(h)el=h}
 el.f();
}
function tienda(){
 const T=G.tienda;
 if(!T.quitado&&P.ceniza>=T.quitar){let i=P.deck.findIndex(c=>c.k==='lastre');if(i<0)i=P.deck.findIndex(c=>c.k==='golpe');if(i>=0){G.pant='olvidar';return olvidar(i)}}
 const j=T.rels.findIndex(o=>!o.v&&P.ceniza>=o.p);if(j>=0)return comprarRel(j);
 const ks=T.cartas.map((o,i)=>[o,i]).filter(([o])=>!o.v&&P.ceniza>=o.p&&C[o.k].cls===G.don);if(ks.length)return comprarCarta(ks[0][1]);
 if(!T.vialUsado&&P.ceniza>=T.vial&&P.hp<P.max*.7)return comprarVial();
 avanzar();
}
async function partida(don,opt={}){
 window.SIM=true;
 estadoNuevo('mapa');
 G.despBot=opt.desp||pick(DESPERTARES[don]).k;
 const ecos=opt.ecos||[];
 iniciarNoche(don,{eco:ecos[0],v:opt.v||0,eco2:ecos[1],v2:opt.v||0,rel:opt.rel,rangoDon:opt.rangoDon||0,grieta:opt.grieta||0,tara:opt.tara,modo:opt.modo,semilla:opt.semilla,corrientes:opt.corrientes});
 const st={nombres:0,relevos:0,artes:0,combates:0,turnos:0};
 for(let g=0;g<8000;g++){
  const p=G.pant;
  if(p==='mapa')elegirNodo(mapa());
  else if(p==='combate'){if(!G._cont){G._cont=1;st.combates++}await turno(st);st.turnos++;if(G.pant==='combate')await finTurno()}
  else{G._cont=0;
   if(p==='recompensa')recompensa(opt);
   else if(p==='descanso')descanso();
   else if(p==='evento')evento();
   else if(p==='tienda')tienda();
   else if(p==='olvidar'){let i=P.deck.findIndex(c=>c.k==='lastre');if(i<0)i=P.deck.findIndex(c=>c.k==='golpe');olvidar(i>=0?i:0)}
   else if(p==='votos'){if(G.votosOps){const o=G.votosOps.ops;elegirVoto(o.find(k=>!VOTOS[k].riesgo)||o[0])}else avanzar()}
   else if(p==='ruina'){avanzar()}
   else if(p==='templar')templar(Math.max(0,P.deck.findIndex(c=>!c.up&&C[c.k].t!=='cur')));
   else if(p==='victoria')return{win:1,nv:P.nivel,es:P.es,hp:P.hp,max:P.max,paso:G.paso,len:G.mapa.length,desp:G.despertar,st};
   else if(p==='derrota')return{win:0,nv:P.nivel,es:P.es,paso:G.paso,len:G.mapa.length,zona:G.zmap[G.paso],donde:G.tipoCombate,enem:G.enemigos.map(e=>e.k).join('+'),desp:G.despertar,st};
   else return{err:p,paso:G.paso};
  }
 }
 return{err:'bucle',pant:G.pant,paso:G.paso};
}
async function lote(don,opt={}){
 const n=opt.n||20,out=[];
 for(let i=0;i<n;i++){try{out.push(await partida(don,opt))}catch(e){out.push({err:String(e&&e.stack||e).slice(0,300)})}}
 window.SIM=false;
 const w=out.filter(r=>r.win),muertes={},zonas=[0,0,0,0];
 out.filter(r=>r.win===0).forEach(r=>{zonas[r.zona]++;const k=r.donde+':'+r.enem;muertes[k]=(muertes[k]||0)+1});
 const campana=out.filter(r=>r.win||(r.paso>=15)).length;
 const med=f=>out.length?(out.reduce((s,r)=>s+(r.st?f(r.st):0),0)/out.length).toFixed(1):'-';
 return{don,ecos:(opt.ecos||[]).join('+')||'—',rango:opt.rangoDon||0,fondo:!!opt.fondo,
  victorias:`${w.length}/${n}`,campana:`${campana}/${n}`,pvMedio:w.length?Math.round(w.reduce((s,r)=>s+100*r.hp/r.max,0)/w.length)+'%':'-',
  muertesPorZona:zonas.join('/'),nivel:(out.reduce((s,r)=>s+(r.nv||0),0)/Math.max(1,out.length)).toFixed(1),nivelWin:(w.reduce((s,r)=>s+(r.nv||0),0)/Math.max(1,w.length)).toFixed(1),nombres:med(s=>s.nombres),artes:med(s=>s.artes),turnosPorCombate:(out.reduce((s,r)=>s+(r.st?r.st.turnos/Math.max(1,r.st.combates):0),0)/Math.max(1,out.length)).toFixed(1),
  errores:out.filter(r=>r.err).map(r=>r.err).slice(0,3),muertes:Object.entries(muertes).sort((a,b)=>b[1]-a[1]).slice(0,6)};
}
window.BOTS={partida,lote,valor,turno};
})();
